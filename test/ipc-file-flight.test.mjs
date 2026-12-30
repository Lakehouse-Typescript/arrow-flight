import assert from "node:assert/strict";
import { it } from "node:test";
import { status } from "@grpc/grpc-js";
import {
  Table, field, recordBatchFromArrays, schema, tableFromArrays, tableFromIPC, tableToIPC, timestamp, vectorFromArray,
} from "arrow-typescript";
import {
  FlightClient, FlightServer, FlightSqlClient, decodeFlightBatches, flightDataToIpcStream, flightSchemaFromIpc,
  flightSqlQueryService, ipcToFlightData, pathDescriptor,
} from "../dist/index.js";
import { collect, sampleIpc, sampleSchema, sampleTable } from "../support/helpers.mjs";

const statement = "SELECT id, label FROM quotes";
const command = { type: "CommandStatementQuery", request: { query: statement } };
const context = { signal: new AbortController().signal };

it("forwards owned Arrow file frames with dictionaries, exact keys, compression and metadata", async () => {
  const ids = [-(1n << 63n), 9007199254740993n, (1n << 63n) - 1n];
  const batch = recordBatchFromArrays({
    id: vectorFromArray(ids, "int64"), city: ["Mühle", "東京", null],
  });
  const table = new Table(batch.schema, [batch, batch]);
  const opts = { compression: "lz4", dictionaryColumns: ["city"] };
  const file = tableToIPC(table, "file", opts);
  const descriptor = pathDescriptor("exports", "test");
  function* refill() {
    const buffer = Buffer.alloc(17);
    for (let i = 0; i < file.length; i += buffer.length) {
      const next = file.subarray(i, i + buffer.length);
      buffer.set(next);
      yield buffer.subarray(0, next.length);
      buffer.fill(255);
    }
  }
  const limits = { allowCompressed: true, maxFileBytes: file.length };
  const messages = await collect(ipcToFlightData(refill(), { descriptor, appMetadata: Uint8Array.of(9), limits }));
  assert.deepEqual(messages[0].flightDescriptor, descriptor);
  assert.deepEqual([...messages[0].appMetadata], [9]);
  for (const rest of messages.slice(1)) {
    assert.equal(rest.flightDescriptor, undefined);
    assert.equal(rest.appMetadata.byteLength, 0);
  }
  const ipc = Buffer.concat(await collect(flightDataToIpcStream(messages, { limits })));
  assert.deepEqual(ipc, Buffer.from(tableToIPC(table, "stream", opts)));
  assert.deepEqual(tableFromIPC(ipc).toArray(), table.toArray());
  assert.deepEqual((await collect(decodeFlightBatches(messages, undefined, limits)))[0].toArray(), batch.toArray());
  await assert.rejects(ipcToFlightData(file).next(), /compression/);
  await assert.rejects(ipcToFlightData(file, { limits: { ...limits, maxFileBytes: file.length - 1 } }).next(), /file size/);
  await assert.rejects(ipcToFlightData(file, { limits: { ...limits, maxRows: 2 } }).next(), /row count|field node/);
});

it("describes a typed empty file over Flight SQL and preserves the IPC schema", async () => {
  const layout = schema([field("at", timestamp("ns", "UTC"), false, { source: "fares" })], { unit: "ns" });
  const empty = tableToIPC(new Table(layout, []), "file");
  const registry = new Map([
    ["empty", { async arrowStream() { return empty; } }],
    ["stream", { arrowStream: () => sampleIpc }],
    ["file", { arrowStream: () => tableToIPC(sampleTable, "file") }],
  ]);
  const server = new FlightServer(flightSqlQueryService(registry));
  const port = await server.start("127.0.0.1:0");
  const flight = new FlightClient("127.0.0.1:" + port);
  try {
    const sql = new FlightSqlClient(flight);
    const info = await sql.execute("empty");
    assert.deepEqual(await flightSchemaFromIpc(info.schema), layout);
    assert.deepEqual(await collect(sql.queryBatches(info)), []);
    const emptyTable = await sql.queryTable("empty");
    assert.equal(emptyTable.numRows, 0);
    assert.deepEqual(emptyTable.schema, layout);
    for (const name of ["file", "stream"]) {
      const result = await collect(sql.query(name));
      assert.deepEqual(result[0].toArray(), sampleTable.toArray());
    }
  } finally {
    flight.close();
    await server.close();
  }
});

it("validates complete file blocks before advertising any schema and checks the embedded prefix", async () => {
  const source = Buffer.from(tableToIPC(sampleTable, "file"));
  const corrupt = (offset, value) => {
    const copy = Buffer.from(source);
    copy.writeInt32LE(value, offset);
    return copy;
  };
  await assert.rejects(ipcToFlightData(source.subarray(0, -1)).next(), /file magic/);
  await assert.rejects(ipcToFlightData(corrupt(12, -1)).next(), /schema length/);
  await assert.rejects(ipcToFlightData(corrupt(12, source.length)).next(), /schema length/);
  await assert.rejects(ipcToFlightData(corrupt(16, 0)).next(), /metadata reference/);
  const legacy = Buffer.from(source);
  legacy.writeInt32LE(source.readInt32LE(12), 8);
  legacy.copy(legacy, 12, 16, 16 + source.readInt32LE(12));
  const messages = await collect(ipcToFlightData(legacy));
  const [batch] = await collect(decodeFlightBatches(messages));
  assert.deepEqual(batch.toArray(), sampleTable.toArray());
});

it("checks a file source again on retrieval and promptly cancels pending byte results", async () => {
  const reason = new Error("cancelled");
  let next = tableToIPC(sampleTable, "file");
  const service = flightSqlQueryService(new Map([[statement, { arrowStream() { return next; } }]])).handlers;
  const info = await service.getFlightInfo(context, command);
  next = tableToIPC(tableFromArrays({ other: ["value"] }), "file");
  await assert.rejects(collect(service.doGet(context, info.endpoint[0].ticket)), e => e.code === status.FAILED_PRECONDITION);
  const cancel = new AbortController();
  next = new Promise(() => {});
  const pending = service.getFlightInfo({ signal: cancel.signal }, command);
  queueMicrotask(() => cancel.abort(reason));
  await assert.rejects(pending, e => e === reason);
  const receive = new AbortController();
  const frames = ipcToFlightData(tableToIPC(sampleTable, "file"), { signal: receive.signal });
  assert.equal((await frames.next()).value.dataBody.length, 0);
  receive.abort(reason);
  await assert.rejects(frames.next(), e => e === reason);
  const schemaOnly = await collect(ipcToFlightData(tableToIPC(new Table(sampleSchema, []), "file")));
  assert.equal(schemaOnly.length, 1);
});

it("respects per-call IPC limits on compressed reports, gRPC batches and SQL schema discovery", async () => {
  const file = tableToIPC(sampleTable, "file", { compression: "lz4" });
  const query = { arrowStream: () => Promise.resolve(file) };
  const ipcLimits = { allowCompressed: true };
  const server = new FlightServer(flightSqlQueryService(new Map([[statement, query]]), { limits: ipcLimits }));
  const port = await server.start("127.0.0.1:0");
  const flight = new FlightClient("127.0.0.1:" + port);
  try {
    const sql = new FlightSqlClient(flight);
    await assert.rejects(collect(sql.query(statement)), /compression is disabled/);
    await assert.rejects(sql.getQuerySchema(statement, undefined, { ipcLimits: { maxFields: 1 } }), /vector length|schema size/);
    await assert.rejects(collect(sql.query(statement, undefined, { ipcLimits: { ...ipcLimits, maxRows: 1 } })), /row count/);
    const table = await sql.queryTable(statement, undefined, { ipcLimits });
    assert.deepEqual(table.toArray(), sampleTable.toArray());
    const rows = await collect(sql.query(statement, undefined, { ipcLimits }));
    assert.deepEqual(rows[0].toArray(), sampleTable.toArray());
    await assert.rejects(collect(sql.query(statement)), /compression is disabled/);
  } finally {
    flight.close();
    await server.close();
  }
});

it("combines all endpoints and resolves omitted discovery schemas only when needed", async () => {
  let lookups = 0;
  const client = new FlightSqlClient({
    getFlightInfo: async () => ({ schema: new Uint8Array(), endpoint: [{ index: 0 }, { index: 1 }] }),
    *doGetEndpointBatches({ index }) {
      yield sampleTable.batches[0].slice(index, index + 1);
    },
  });
  assert.deepEqual((await client.queryTable(statement)).toArray(), sampleTable.toArray());
  const empty = new FlightSqlClient({
    getFlightInfo: async () => ({ schema: new Uint8Array(), endpoint: [] }),
    getSchema() { lookups++; return { schema: sampleIpc }; },
  });
  const table = await empty.queryTable(statement);
  assert.deepEqual(table.schema, sampleSchema);
  assert.equal(table.numRows, 0);
  assert.equal(lookups, 1);
  const reason = new Error("aborted");
  await assert.rejects(empty.queryTable(statement, undefined, { signal: AbortSignal.abort(reason) }), error => error === reason);
  assert.equal(lookups, 1);
});

it("uses dictionary and record indexes when records physically precede dictionaries", async () => {
  const table = tableFromArrays({ city: ["São Paulo", "東京", null, "東京"] });
  const file = Buffer.from(tableToIPC(table, "file", { dictionaryColumns: ["city"] }));
  const footer = file.length - 10 - file.readUInt32LE(file.length - 10);
  const root = footer + file.readUInt32LE(footer);
  const vtable = root - file.readInt32LE(root);
  function block(index) {
    const slot = root + file.readUInt16LE(vtable + 4 + index * 2);
    const entry = slot + file.readUInt32LE(slot) + 4;
    const start = Number(file.readBigInt64LE(entry));
    const length = file.readUInt32LE(entry + 8) + Number(file.readBigInt64LE(entry + 16));
    return { entry, start, bytes: Buffer.from(file.subarray(start, start + length)) };
  }
  const dictionary = block(2), record = block(3);
  assert.equal(dictionary.start + dictionary.bytes.length, record.start);
  const after = dictionary.start + record.bytes.length;
  record.bytes.copy(file, dictionary.start);
  dictionary.bytes.copy(file, after);
  file.writeBigInt64LE(BigInt(dictionary.start), record.entry);
  file.writeBigInt64LE(BigInt(after), dictionary.entry);
  const [batch] = await collect(decodeFlightBatches(ipcToFlightData(file)));
  assert.deepEqual(batch.toArray(), table.toArray());
});
