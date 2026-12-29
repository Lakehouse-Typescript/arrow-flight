import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import {
  decodeFlightBatches, decodeIpcBatches, flightDataToIpcStream, flightSchemaFromIpc, ipcStreamToFlightData,
} from "../dist/index.js";
import { validateFlightMessage, validateIpcStream } from "../dist/flight/ipc-validation.js";
import { asAsync, collect } from "../support/helpers.mjs";

// PyArrow 26.0.1, one three-row IPC batch. Exercise the wire validator
// independently of which column layouts the installed Arrow reader decodes.
const stream = readFileSync(new URL("./fixtures/arrow/views-runs.stream", import.meta.url));
const schemaEnd = 8 + stream.readUInt32LE(4);
const batchEnd = schemaEnd + 8 + stream.readUInt32LE(schemaEnd + 4);
const schema = stream.subarray(8, schemaEnd);
const batch = stream.subarray(schemaEnd + 8, batchEnd);
const body = stream.subarray(batchEnd, -8);
const empty = new Uint8Array();

// Resolve FlatBuffer slots so mutations target the intended field even
// when a new fixture changes the ordering of tables or alignment padding.
function slots(bytes) {
  const ref = (pos) => pos + bytes.readUInt32LE(pos);
  const slot = (table, index) => {
    const vtable = table - bytes.readInt32LE(table);
    const offset = bytes.readUInt16LE(vtable + 4 + 2 * index);
    assert.ok(offset);
    return table + offset;
  };
  const child = (table, index) => ref(slot(table, index));
  const element = (vector, index) => ref(vector + 4 + 4 * index);
  return { header: child(ref(0), 2), slot, child, element };
}

test("accepts interval, run-end, byte view and both list view layouts in Flight frames and split streams", async () => {
  validateFlightMessage(schema, empty);
  validateFlightMessage(batch, body);
  const pieces = Array.from(stream, (byte) => Uint8Array.of(byte));
  assert.deepEqual(Buffer.concat(await collect(validateIpcStream(asAsync(pieces)))), stream);
  assert.throws(() => validateFlightMessage(schema, empty, { maxDepth: 1 }), /schema size/);
  assert.throws(() => validateFlightMessage(batch, body, { maxBuffers: 8 }), /vector length/);
  assert.throws(() => validateFlightMessage(batch, body, { maxRows: 3 }), /field node/);
});

test("rejects invalid interval units, run-end children and list view arity", () => {
  const { header, slot, child, element } = slots(schema);
  const fields = child(header, 1);
  const interval = child(element(fields, 0), 3);
  const runs = child(element(fields, 1), 5);
  const ends = element(runs, 0);
  const intType = child(ends, 3);
  for (const [offset, value, error] of [
    [slot(interval, 0), 3, /interval unit/],
    [runs, 1, /run-end children/],
    [child(ends, 0) + 4, 0x78, /run-end child name/],
    [slot(intType, 0), 8, /run-end index type/],
    [slot(intType, 1), 0, /run-end index type/],
    [child(element(fields, 4), 5), 0, /list children/],
    [child(element(fields, 5), 5), 0, /list children/],
    [slot(element(fields, 4), 2), 24, /primitive children/],
    [slot(element(fields, 5), 2), 27, /field type/],
  ]) {
    const copy = Buffer.from(schema);
    copy[offset] = value;
    assert.throws(() => validateFlightMessage(copy, empty), error);
  }
});

test("variadic views share the buffer budget with each other and their fixed buffers", () => {
  const { header, child } = slots(batch);
  const counts = child(header, 4);
  const regions = batch.readUInt32LE(child(header, 2));
  assert.equal(batch.readUInt32LE(counts), 2);
  for (const count of [-1n, BigInt(regions - 4), BigInt(regions)]) {
    const copy = Buffer.from(batch);
    copy.writeBigInt64LE(count, counts + 4);
    assert.throws(() => validateFlightMessage(copy, body), /variadic buffer count/);
  }
});

// PyArrow 27.0.0 omits the default 32-bit width on both time32 columns
// and the default unit on the millisecond columns, including the list child.
const times = readFileSync(new URL("./fixtures/arrow/time.stream", import.meta.url));

test("reads native time units, nulls and nested clocks from split IPC and Flight batches", async () => {
  const schema = await flightSchemaFromIpc(times);
  assert.deepEqual(schema.fields.slice(0, 4).map((field) => field.type.unit), ["s", "ms", "us", "ns"]);
  assert.deepEqual(schema.fields[4].type.child.type, { kind: "time", unit: "ms" });

  const chunks = [times.subarray(0, 5), times.subarray(5, -9), times.subarray(-9)];
  const frames = await collect(ipcStreamToFlightData(chunks));
  for (const input of [decodeIpcBatches(chunks), decodeFlightBatches(frames)]) {
    const batches = await collect(input);
    assert.deepEqual(batches.map((batch) => batch.numRows), [2, 2]);
    assert.deepEqual(batches.flatMap((batch) => batch.toArray()), [
      { seconds: 0, millis: 1, micros: 0n, nanos: 0n, sessions: [0, 500] },
      { seconds: null, millis: 86_399_999, micros: 86_399_999_999n, nanos: 86_399_999_999_999n, sessions: [] },
      { seconds: 86_399, millis: null, micros: 1n, nanos: 1n, sessions: null },
      { seconds: 5, millis: 0, micros: null, nanos: null, sessions: [86_399_999] },
    ]);
  }
  assert.deepEqual(Buffer.concat(await collect(flightDataToIpcStream(frames))), times);
});

test("pairs time units with their required physical width, including an omitted width", () => {
  const headerBytes = times.subarray(8, 8 + times.readUInt32LE(4));
  const { header, slot, child, element } = slots(headerBytes);
  const fields = child(header, 1);
  const seconds = child(element(fields, 0), 3);
  const micros = child(element(fields, 2), 3);
  for (const [offset, value, error] of [
    [slot(seconds, 0), 2, /time width/],
    [slot(micros, 1), 32, /time width/],
    [slot(seconds, 0), 4, /time unit/],
  ]) {
    const copy = Buffer.from(headerBytes);
    copy[offset] = value;
    assert.throws(() => validateFlightMessage(copy, empty), error);
  }
});
