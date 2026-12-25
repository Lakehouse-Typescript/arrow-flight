import assert from "node:assert/strict";
import test from "node:test";
import { tableToIPC, tableFromArrays, vectorFromArray, List, Field, Int32 } from "apache-arrow";
import { decodeFlightBatches, decodeIpcBatches, encodeFlightBatches, flightSchemaFromIpc } from "../dist/flight/ipc.js";
import { collect, sampleBatches, sampleIpc, sampleTable } from "../support/helpers.mjs";

test("validates IPC limits for Flight, streams and schemas", async () => {
  const messages = await collect(encodeFlightBatches(sampleBatches));
  await assert.rejects(collect(decodeFlightBatches(messages, undefined, { maxRows: 1 })), /row count/);
  await assert.rejects(collect(decodeIpcBatches([sampleIpc], undefined, { maxBodyBytes: 1 })), /body length/);
  await assert.rejects(flightSchemaFromIpc(sampleIpc, { maxFields: 1 }), /schema size|vector length/);
  await assert.rejects(flightSchemaFromIpc(sampleIpc, { maxMetadataBytes: 8 }), /metadata size/);
  await assert.rejects(flightSchemaFromIpc(sampleIpc, { maxDepth: 0 }), /positive safe integer/);
  assert.equal((await collect(decodeFlightBatches(messages)))[0].numRows, 2);
});

test("validates split streams and IPC files", async () => {
  const chunks = Array.from(sampleIpc, (byte) => Uint8Array.of(byte));
  assert.equal((await collect(decodeIpcBatches(chunks)))[0].numRows, 2);
  const file = tableToIPC(sampleTable, "file");
  assert.equal((await collect(decodeIpcBatches([file])))[0].numRows, 2);
  assert.deepEqual((await flightSchemaFromIpc(file)).fields.map((field) => field.name), ["id", "label"]);
  await assert.rejects(collect(decodeIpcBatches([file], undefined, { maxFileBytes: 32 })), /file size/);
  await assert.rejects(collect(decodeIpcBatches([sampleIpc.subarray(0, -20)])), /truncated/);
});

test("rejects malformed metadata before Arrow reads it", async () => {
  const messages = await collect(encodeFlightBatches(sampleBatches));
  const schema = messages[0];
  const truncated = { ...schema, dataHeader: schema.dataHeader.subarray(0, 8) };
  await assert.rejects(collect(decodeFlightBatches([truncated])), /Invalid Arrow IPC/);
  const invalidSchema = sampleIpc.slice();
  invalidSchema[8] = 0;
  invalidSchema[9] = 0;
  invalidSchema[10] = 0;
  invalidSchema[11] = 0;
  await assert.rejects(flightSchemaFromIpc(invalidSchema), /Invalid Arrow IPC/);
});

test("preserves nested schemas within the configured depth", async () => {
  const nested = vectorFromArray([[[1, 2], [3]], null], new List(new Field("item",
    new List(new Field("item", new Int32(), true)), true)));
  const table = tableFromArrays({ nested });
  const bytes = tableToIPC(table, "stream");
  assert.equal((await collect(decodeIpcBatches([bytes])))[0].numRows, 2);
  await assert.rejects(flightSchemaFromIpc(bytes, { maxDepth: 2 }), /schema size/);
});

test("applies the IPC metadata budget inside a valid Flight frame", async () => {
  const messages = await collect(encodeFlightBatches(sampleBatches));
  const maxMetadataBytes = Math.max(...messages.map(({ dataHeader }) => dataHeader.byteLength));
  const read = (limit) => collect(decodeFlightBatches(messages, undefined, { maxMetadataBytes: limit }));
  assert.equal((await read(maxMetadataBytes))[0].numRows, 2);
  await assert.rejects(read(maxMetadataBytes - 1), /metadata size/);
});
