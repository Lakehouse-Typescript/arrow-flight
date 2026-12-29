import assert from "node:assert/strict";
import { it } from "node:test";
import { status } from "@grpc/grpc-js";
import { tableFromArrays } from "arrow-typescript";
import {
  FlightClient, FlightServer, FlightSqlClient, FlightSqlProtocol, flightDataToIpcStream,
  flightSchemaToIpc, flightSqlQueryService,
} from "../dist/index.js";
import { collect, sampleIpc, sampleSchema, sampleTable } from "../support/helpers.mjs";

const statement = "SELECT id, label FROM orders";
const command = { type: "CommandStatementQuery", request: { query: statement } };
const context = { signal: new AbortController().signal };

it("publishes only registered statements and opens the row source on DoGet", { timeout: 10000 }, async () => {
  let scans = 0, closes = 0;
  const query = {
    async *arrowStream({ signal }) {
      try {
        assert.ok(signal instanceof AbortSignal);
        const header = flightSchemaToIpc(sampleSchema);
        yield header;
        scans++;
        yield sampleIpc.subarray(header.length);
      } finally { closes++; }
    },
  };
  const registry = new Map([[statement, query]]);
  const server = new FlightServer(flightSqlQueryService(registry, { maxPendingTickets: 1 }));
  registry.clear();
  const port = await server.start("127.0.0.1:0");
  const flight = new FlightClient(`127.0.0.1:${port}`), sql = new FlightSqlClient(flight);
  try {
    await assert.rejects(sql.execute("SELECT * FROM other"), e => e.code === status.NOT_FOUND);
    await assert.rejects(sql.execute(statement, Uint8Array.of(1)), e => e.code === status.UNIMPLEMENTED);
    const schema = await sql.getMetadataSchema("CommandStatementQuery", FlightSqlProtocol.CommandStatementQuery, { query: statement });
    assert.deepEqual(schema.fields.map(f => f.name), ["id", "label"]);
    const info = await sql.execute(statement);
    assert.equal(scans, 0);
    assert.equal(closes, 2);
    assert.equal(info.totalRecords, -1n);
    await assert.rejects(sql.execute(statement), e => e.code === status.RESOURCE_EXHAUSTED);
    const ticket = info.endpoint[0].ticket;
    const chunks = await collect(flightDataToIpcStream(flight.doGet(ticket)));
    assert.deepEqual(Buffer.concat(chunks), Buffer.from(sampleIpc));
    assert.equal(scans, 1);
    await assert.rejects(collect(flight.doGet(ticket)), e => e.code === status.NOT_FOUND);
    const [batch] = await collect(sql.query(statement));
    assert.deepEqual(batch.toArray(), sampleTable.toArray());
    assert.equal(scans, 2);
  } finally {
    flight.close();
    await server.close();
  }
});

it("rejects changed schemas before delivery and reclaims expired tickets", async () => {
  let schema = sampleSchema;
  const query = { *arrowStream() { yield flightSchemaToIpc(schema); } };
  const entries = new Map([[statement, query]]);
  assert.throws(() => flightSqlQueryService(entries, { ticketTtlMs: 0 }), /ticketTtlMs/);
  assert.throws(() => flightSqlQueryService(entries, { maxPendingTickets: -1 }), /maxPendingTickets/);
  const service = flightSqlQueryService(entries, { maxPendingTickets: 1, ticketTtlMs: 10 }).handlers;
  const first = await service.getFlightInfo(context, command);
  await new Promise(resolve => setTimeout(resolve, 20));
  await service.getFlightInfo(context, command);
  await assert.rejects(collect(service.doGet(context, first.endpoint[0].ticket)), e => e.code === status.NOT_FOUND);
  const stable = flightSqlQueryService(entries).handlers;
  const second = await stable.getFlightInfo(context, command);
  schema = tableFromArrays({ different: new Int32Array([1]) }).schema;
  await assert.rejects(collect(stable.doGet(context, second.endpoint[0].ticket)), e => e.code === status.FAILED_PRECONDITION);
});

it("cancels discovery even while the producer is closing", { timeout: 3000 }, async () => {
  const c = new AbortController(), reason = new Error("stop");
  let returns = 0;
  const query = { arrowStream() {
    return {
      [Symbol.asyncIterator]() { return this; },
      async next() { return { value: flightSchemaToIpc(sampleSchema), done: false }; },
      return() { returns++; queueMicrotask(() => c.abort(reason)); return new Promise(() => {}); },
    };
  } };
  const service = flightSqlQueryService(new Map([[statement, query]])).handlers;
  await assert.rejects(service.getFlightInfo({ signal: c.signal }, command), error => error === reason);
  assert.equal(returns, 1);
});

it("reserves a slot before discovery and keeps a ticket for a pre-cancelled read", async () => {
  let opens = 0;
  const query = { *arrowStream() { opens++; yield sampleIpc; } };
  const service = flightSqlQueryService(new Map([[statement, query]]), { maxPendingTickets: 1 }).handlers;
  const first = service.getFlightInfo(context, command);
  await assert.rejects(service.getFlightInfo(context, command), e => e.code === status.RESOURCE_EXHAUSTED);
  const info = await first;
  await assert.rejects(service.getFlightInfo(context, command), e => e.code === status.RESOURCE_EXHAUSTED);
  const ticket = info.endpoint[0].ticket, reason = new Error("stop");
  await assert.rejects(collect(service.doGet({ signal: AbortSignal.abort(reason) }, ticket)), e => e === reason);
  assert.equal(opens, 1);
  assert.equal((await collect(service.doGet(context, ticket))).length, 2);
  assert.equal(opens, 2);
});
