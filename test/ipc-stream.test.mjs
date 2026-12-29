import assert from "node:assert/strict";
import { it } from "node:test";
import { DictionaryVector, tableFromArrays, tableFromIPC, tableToIPC, vectorFromArray } from "arrow-typescript";
import {
  FlightData, decodeFlightBatches, flightDataToIpcStream, flightSchemaToIpc,
  ipcStreamToFlightData, pathDescriptor,
} from "../dist/index.js";
import { collect, sampleIpc, sampleSchema, sampleTable } from "../support/helpers.mjs";

it("accepts arbitrary IPC chunk boundaries and retains encoded dictionaries and metadata", async () => {
  const codes = vectorFromArray([0, null, 1, 0], "int8");
  const table = tableFromArrays({ city: new DictionaryVector(codes, vectorFromArray(["Zürich", "東京"], "utf8")) });
  const ipc = tableToIPC(table, "stream");
  const descriptor = pathDescriptor("cities");
  async function* fragments() {
    for (const byte of ipc) { yield new Uint8Array(); yield Uint8Array.of(byte); }
  }
  const messages = await collect(ipcStreamToFlightData(fragments(), { descriptor, appMetadata: Uint8Array.of(17) }));
  assert.equal(messages.length, 3);
  assert.deepEqual(messages[0].flightDescriptor, descriptor);
  assert.deepEqual([...messages[0].appMetadata], [17]);
  for (const rest of messages.slice(1)) {
    assert.equal(rest.flightDescriptor, undefined);
    assert.equal(rest.appMetadata.length, 0);
  }
  const metadata = FlightData.create({ appMetadata: Uint8Array.of(7) });
  const back = await collect(flightDataToIpcStream([metadata, ...messages, metadata]));
  assert.ok(back.includes(messages.at(-1).dataBody));
  assert.deepEqual(tableFromIPC(Buffer.concat(back)).toArray(), table.toArray());
  assert.deepEqual((await collect(decodeFlightBatches(messages)))[0].toArray(), table.toArray());
});

it("forwards the schema without waiting for a row and closes the source on return", async () => {
  let reads = 0, closed = 0;
  async function* source() {
    try { yield flightSchemaToIpc(sampleSchema); reads++; throw new Error("extra read"); }
    finally { closed++; }
  }
  for await (const message of ipcStreamToFlightData(source())) {
    assert.ok(message.dataHeader.length);
    assert.equal(message.dataBody.length, 0);
    break;
  }
  assert.equal(reads, 0);
  assert.equal(closed, 1);
  const legacy = flightSchemaToIpc(sampleSchema).subarray(4);
  const messages = await collect(ipcStreamToFlightData([legacy, new Uint8Array(4)]));
  const bytes = Buffer.concat(await collect(flightDataToIpcStream(messages)));
  assert.equal(tableFromIPC(bytes).numRows, 0);
  assert.equal(tableFromIPC(bytes).schema.fields.length, 2);
});

it("validates limits, complete frames and a single leading schema in both directions", async () => {
  const [schema, batch] = await collect(ipcStreamToFlightData(sampleIpc));
  const send = (chunks, limits) => collect(ipcStreamToFlightData(chunks, { limits }));
  const receive = (messages, limits) => collect(flightDataToIpcStream(messages, { limits }));
  const header = flightSchemaToIpc(sampleSchema);
  await assert.rejects(send(tableToIPC(sampleTable, "file")), /Arrow file/);
  await assert.rejects(send(sampleIpc.subarray(0, header.length + 10)), /truncated/);
  await assert.rejects(send([header, header]), /only one schema/);
  await assert.rejects(send(sampleIpc.subarray(header.length)), /start with a schema/);
  await assert.rejects(send([]), /without a schema/);
  await assert.rejects(send(sampleIpc, { maxRows: 1 }), /row count/);
  await assert.rejects(receive([schema, batch], { maxBodyBytes: 1 }), /body length/);
  await assert.rejects(receive([schema, schema]), /only one schema/);
  await assert.rejects(receive([FlightData.create({})]), /without a schema/);
  await assert.rejects(receive([batch]), /start with a schema/);
  await assert.rejects(receive([{ ...batch, dataBody: new Uint8Array() }]), /body length/);
  await assert.rejects(receive([FlightData.create({ dataBody: Uint8Array.of(1) })]), /requires a message header/);
});

it("cancels a pending IPC read and stops between a Flight header and its body", { timeout: 3000 }, async () => {
  let closed = 0;
  const blocked = new AbortController(), reason = new Error("done");
  const source = {
    [Symbol.asyncIterator]() { return this; },
    next() { queueMicrotask(() => blocked.abort(reason)); return new Promise(() => {}); },
    return() { closed++; return Promise.resolve({ done: true }); },
  };
  await assert.rejects(collect(ipcStreamToFlightData(source, { signal: blocked.signal })), e => e === reason);
  assert.equal(closed, 1);
  const c = new AbortController();
  const it = flightDataToIpcStream(ipcStreamToFlightData(sampleIpc), { signal: c.signal });
  await it.next();
  await it.next();
  c.abort(reason);
  await assert.rejects(it.next(), e => e === reason);
});

it("leaves producers unopened when the signal has already fired", async () => {
  const reason = new Error("stop"), signal = AbortSignal.abort(reason);
  const source = { [Symbol.iterator]() { throw new Error("opened"); } };
  for (const bridge of [ipcStreamToFlightData, flightDataToIpcStream]) {
    await assert.rejects(bridge(source, { signal }).next(), e => e === reason);
  }
});
