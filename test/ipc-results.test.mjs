import assert from "node:assert/strict";
import test from "node:test";
import {
  dictionaryFromArray, field, fixedSizeList, mapType, recordBatchFromArrays, schema,
  Table, tableFromArrays, tableToIPC, timestamp, union,
} from "arrow-typescript";
import {
  decodeFlightBatches, decodeIpcBatches, encodeFlightBatches, FlightData,
  flightSchemaFromIpc, flightSchemaToIpc,
} from "../dist/index.js";
import { collect, sampleSchema } from "../support/helpers.mjs";

test("strict results require a schema and allow metadata before it", async () => {
  const meta = FlightData.create({ appMetadata: Uint8Array.of(42) });
  const strict = { requireSchema: true };
  for (const [decode, source, valid] of [
    [decodeIpcBatches, [new Uint8Array()], [flightSchemaToIpc(sampleSchema)]],
    [decodeFlightBatches, [meta], [meta, ...await collect(encodeFlightBatches([], { schema: sampleSchema }))]],
  ]) {
    assert.deepEqual(await collect(decode(source)), []);
    await assert.rejects(collect(decode(source, undefined, strict)), /without a schema/);
    assert.deepEqual(await collect(decode(valid, undefined, strict)), []);
  }
  await assert.rejects(flightSchemaFromIpc(new Uint8Array()), /Invalid Arrow IPC schema/);
});

test("schema-only responses retain temporal units, nested layouts, unions and metadata", async () => {
  const expected = schema([
    field("rate", "float64"),
    field("day", "date32"),
    field("clock", { kind: "time", unit: "us" }),
    field("stamp", timestamp("ns", "UTC"), false, { source: "exchange" }),
    field("local", timestamp("ms")),
    field("token", { kind: "fixedSizeBinary", byteWidth: 8 }),
    field("point", fixedSizeList("float32", 2)),
    field("annotations", mapType("utf8", "int32")),
    field("value", union("denseUnion", [field("text", "utf8"), field("count", "int64")])),
  ], { origin: "quotes" });
  const bytes = flightSchemaToIpc(expected);
  assert.deepEqual(await flightSchemaFromIpc(bytes), expected);
  await assert.rejects(flightSchemaFromIpc(bytes, { maxBodyBytes: 7 }), /fixed binary width/);
  await assert.rejects(flightSchemaFromIpc(bytes, { maxRows: 1 }), /fixed list size/);
  await assert.rejects(flightSchemaFromIpc(bytes, { allowCompressed: 1 }), /must be a boolean/);
});

test("Flight batches preserve dictionary changes, repeats and nulls", async () => {
  const inputs = [["LON", null, "LON"], ["OSL", "LON", "OSL"]];
  const batches = inputs.map((values) => recordBatchFromArrays({ venue: dictionaryFromArray(values) }));
  const frames = await collect(encodeFlightBatches(batches));
  assert.ok(frames.length > batches.length + 1);
  const result = await collect(decodeFlightBatches(frames, undefined, { requireSchema: true }));
  assert.deepEqual(result.map((batch) => Array.from(batch.getChild("venue"))), inputs);
});

test("compressed IPC files and streams check expanded sizes across dictionary and record batches", async () => {
  const count = 4096;
  const rows = tableFromArrays({ price: new Int32Array(count).fill(123), venue: Array(count).fill("OSL") });
  const table = new Table(rows.schema, [...rows.batches, ...rows.batches]);
  for (const format of ["file", "stream"]) {
    const bytes = tableToIPC(table, format, { compression: "lz4", dictionaryColumns: ["venue"] });
    const read = (options) => collect(decodeIpcBatches([bytes.subarray(0, 5), bytes.subarray(5)], undefined, options));
    await assert.rejects(read({}), /compression is disabled/);
    await assert.rejects(read({ allowCompressed: true, maxBodyBytes: 4096 }), /expanded body size/);
    const batches = await read({ allowCompressed: true, requireSchema: true });
    assert.deepEqual(batches.map((batch) => batch.numRows), [count, count]);
    for (const batch of batches) {
      assert.equal(batch.getChild("venue").get(count - 1), "OSL");
      assert.equal(batch.getChild("price").get(0), 123);
    }
  }
});

test("gRPC Buffer slices expose Arrow binary values with Uint8Array copy semantics", async () => {
  const input = tableFromArrays({ blob: [Uint8Array.of(0, 255), null] });
  const frames = await collect(encodeFlightBatches(input.batches));
  const body = frames.at(-1).dataBody;
  const wire = Buffer.alloc(body.byteLength + 16, 42);
  wire.set(body, 8);
  frames.at(-1).dataBody = wire.subarray(8, -8);
  const [batch] = await collect(decodeFlightBatches(frames));
  const value = batch.getChild("blob").get(0);
  const copy = value.slice();
  copy[0] = 55;
  assert.deepEqual(value, Uint8Array.of(0, 255));
  assert.equal(value.buffer, wire.buffer);
  assert.equal(batch.getChild("blob").get(1), null);
});
