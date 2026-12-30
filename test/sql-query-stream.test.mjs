import assert from "node:assert/strict";
import { it } from "node:test";
import { Table, tableFromArrays, tableToIPC } from "arrow-typescript";
import {
  FlightClient, FlightEndpoint, FlightInfo, FlightServer, FlightSqlClient, FlightSqlService,
  SchemaResult, decodeIpcBatches, encodeFlightBatches, flightSchemaToIpc, flightSqlQueryService, ticket,
} from "../dist/index.js";
import { collect, sampleSchema, sampleTable } from "../support/helpers.mjs";

async function connect(t, service) {
  const server = new FlightServer(service);
  const port = await server.start("127.0.0.1:0");
  const flight = new FlightClient(`127.0.0.1:${port}`);
  t.after(async () => { flight.close(); await server.close(); });
  return new FlightSqlClient(flight);
}

it("uses GetSchema for missing FlightInfo schemas and checks each empty endpoint", async (t) => {
  let probes = 0, reads = 0;
  const changed = tableFromArrays({ changed: [1n] }).schema;
  const client = await connect(t, new FlightSqlService({
    getFlightInfo(_context, command) {
      const schema = command.request.query === "advertised" ? flightSchemaToIpc(sampleSchema) : new Uint8Array();
      return FlightInfo.create({ schema, endpoint: ["rows", "empty"].map(key => FlightEndpoint.create({ ticket: ticket(key) })) });
    },
    getSchema() { probes++; return SchemaResult.create({ schema: flightSchemaToIpc(sampleSchema) }); },
    doGet(_context, key) {
      reads++;
      return Buffer.from(key.ticket).toString() === "rows"
        ? encodeFlightBatches(sampleTable.batches)
        : encodeFlightBatches([], { schema: changed });
    },
  }));
  const result = await client.queryStream("test");
  assert.deepEqual(result.schema, sampleSchema);
  assert.equal(probes, 1);
  assert.equal(reads, 0);
  const first = await result.next();
  assert.deepEqual(first.value.toArray(), sampleTable.toArray());
  await assert.rejects(result.next(), /differs from the advertised schema/);
  assert.equal(reads, 2);
  await result.close();
  await assert.rejects(client.queryTable("advertised"), /differs from the advertised schema/);
});

it("rejects drift in schema-only IPC files and streams before accepting zero rows", async () => {
  const changed = tableFromArrays({ changed: [1n] }).schema;
  for (const format of ["stream", "file"]) {
    const bytes = tableToIPC(new Table(sampleSchema, []), format);
    const read = expectedSchema => collect(decodeIpcBatches([bytes], undefined, { expectedSchema }));
    assert.deepEqual(await read(sampleSchema), []);
    await assert.rejects(read(changed), /differs from the advertised schema/);
  }
});

it("drops a ticket if the advertised schema exceeds the caller's limit", async (t) => {
  const source = {
    schema: () => sampleSchema,
    queryStream() { assert.fail("a schema error must precede DoGet"); },
  };
  const client = await connect(t, flightSqlQueryService(new Map([["query", source]]), { maxPendingTickets: 1 }));
  await assert.rejects(client.queryStream("query", undefined, { ipcLimits: { maxFields: 1 } }), /vector length/);
  await (await client.queryStream("query")).close();
});

it("closes an active DoGet even while the next batch is blocked", { timeout: 5000 }, async (t) => {
  const waiting = Promise.withResolvers(), closed = Promise.withResolvers();
  const report = {
    schema: () => sampleSchema,
    queryStream: ({ signal }) => ({
      schema: sampleSchema,
      async *[Symbol.asyncIterator]() {
        yield* sampleTable.batches;
        waiting.resolve();
        await new Promise(resolve => signal.addEventListener("abort", resolve, { once: true }));
      },
      close() { closed.resolve(); },
    }),
  };
  const client = await connect(t, flightSqlQueryService(new Map([["query", report]])));
  const stream = await client.queryStream("query");
  assert.deepEqual((await stream.next()).value.toArray(), sampleTable.toArray());
  await waiting.promise;
  const pending = assert.rejects(stream.next(), { name: "AbortError" });
  await stream.close();
  await pending;
  await closed.promise;
});
