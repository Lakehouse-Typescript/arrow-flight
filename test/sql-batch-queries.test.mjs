import assert from "node:assert/strict";
import { it } from "node:test";
import { status } from "@grpc/grpc-js";
import { field, schema, tableFromArrays } from "arrow-typescript";
import { FlightClient, FlightServer, FlightSqlClient, flightSqlQueryService } from "../dist/index.js";
import { collect, sampleSchema, sampleTable } from "../support/helpers.mjs";

const sql = "SELECT id FROM orders";
const command = { type: "CommandStatementQuery", request: { query: sql } };
const context = { signal: new AbortController().signal };
const table = tableFromArrays({ id: [-(1n << 63n), null, (1n << 63n) - 1n] },
  schema([field("id", "int64", true, { unit: "order" })], { report: "orders" }));

async function connect(t, report) {
  const service = flightSqlQueryService(new Map([[sql, report]]), { maxPendingTickets: 1 });
  const server = new FlightServer(service);
  const port = await server.start("127.0.0.1:0");
  const flight = new FlightClient(`127.0.0.1:${port}`);
  t.after(async () => { flight.close(); await server.close(); });
  return new FlightSqlClient(flight);
}

it("describes batches independently of the pending ticket and fetches rows once", async (t) => {
  const events = [];
  const client = await connect(t, {
    schema({ signal }) {
      assert.ok(signal instanceof AbortSignal);
      events.push("describe");
      return table.schema;
    },
    async queryStream({ signal }) {
      assert.ok(signal instanceof AbortSignal);
      events.push("open");
      return {
        schema: table.schema,
        async *[Symbol.asyncIterator]() { events.push("pull"); yield* table.batches; },
        close() { events.push("close"); },
      };
    },
  });
  const info = await client.execute(sql);
  assert.deepEqual(await client.getQuerySchema(sql), table.schema);
  assert.deepEqual(events, ["describe", "describe"]);
  const [batch] = await collect(client.queryBatches(info));
  assert.deepEqual(batch.toArray(), table.toArray());
  assert.deepEqual(batch.schema, table.schema);
  assert.deepEqual(events, ["describe", "describe", "open", "pull", "close"]);
  await assert.rejects(collect(client.queryBatches(info)), { code: status.NOT_FOUND });
});

it("releases an unused ticket by close, return, disposal, or caller abort before DoGet", async (t) => {
  let opens = 0;
  const client = await connect(t, {
    schema: () => table.schema,
    queryStream() {
      opens++;
      return { schema: table.schema, async *[Symbol.asyncIterator]() {}, close() {} };
    },
  });
  for (const method of ["close", "return", Symbol.asyncDispose, "abort"]) {
    const controller = new AbortController();
    const stream = await client.queryStream(sql, undefined, { signal: controller.signal });
    assert.deepEqual(stream.schema, table.schema);
    await assert.rejects(client.execute(sql), { code: status.RESOURCE_EXHAUSTED });
    if (method === "abort") {
      const reason = new Error("caller stopped");
      controller.abort(reason);
      await assert.rejects(stream.next(), error => error === reason);
    } else {
      await stream[method]();
      assert.ok((await stream.next()).done);
    }
    await Promise.all([stream.close(), stream.close()]);
    assert.equal(opens, 0);
  }
  const empty = await client.queryStream(sql);
  assert.deepEqual(await collect(empty), []);
  assert.deepEqual(empty.schema, table.schema);
  assert.equal(opens, 1);
});

it("rejects a changed reader schema before touching any rows and closes the new cursor", async (t) => {
  let closes = 0, pulls = 0;
  const client = await connect(t, {
    schema: () => table.schema,
    queryStream: () => ({
      schema: sampleSchema,
      async *[Symbol.asyncIterator]() { pulls++; yield* sampleTable.batches; },
      close() { closes++; },
    }),
  });
  const stream = await client.queryStream(sql);
  await assert.rejects(stream.next(), { code: status.FAILED_PRECONDITION });
  assert.equal(closes, 1);
  assert.equal(pulls, 0);
});

it("caps report metadata and batch sizes and pulls rows only on demand", async () => {
  let pulls = 0, closes = 0;
  const reports = new Map([[sql, {
    schema: () => sampleSchema,
    queryStream: () => ({
      schema: sampleSchema,
      async *[Symbol.asyncIterator]() {
        for (let i = 0; i < 3; i++) { pulls++; yield* sampleTable.batches; }
      },
      close() { closes++; },
    }),
  }]]);
  const small = flightSqlQueryService(reports, { limits: { maxFields: 1 } }).handlers;
  await assert.rejects(small.getSchema(context, command), /vector length/);
  await assert.rejects(small.getFlightInfo(context, command), /vector length/);
  for (const maxRows of [1, 2]) {
    const service = flightSqlQueryService(reports, { limits: { maxRows } }).handlers;
    const info = await service.getFlightInfo(context, command);
    const output = service.doGet(context, info.endpoint[0].ticket);
    assert.equal((await output.next()).done, false);
    assert.equal(pulls, maxRows - 1);
    if (maxRows === 1) {
      await assert.rejects(output.next(), /row/i);
    } else {
      assert.equal((await output.next()).done, false);
      await output.return();
    }
    assert.equal(pulls, maxRows);
    assert.equal(closes, maxRows);
  }
});

it("closes a cursor that finishes opening after DoGet cancellation", { timeout: 3000 }, async () => {
  const opening = Promise.withResolvers(), closed = Promise.withResolvers();
  const controller = new AbortController();
  const service = flightSqlQueryService(new Map([[sql, {
    schema: () => sampleSchema,
    queryStream: () => opening.promise,
  }]])).handlers;
  const info = await service.getFlightInfo(context, command);
  const first = service.doGet({ signal: controller.signal }, info.endpoint[0].ticket).next();
  const reason = new Error("disconnected");
  controller.abort(reason);
  await assert.rejects(first, error => error === reason);
  opening.resolve({ close() {
    closed.resolve();
    throw new Error("cleanup failed after cancellation");
  } });
  await closed.promise;
});
