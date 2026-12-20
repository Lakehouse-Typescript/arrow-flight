import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { Decimal, Dictionary, Field, Int32, List, RecordBatch, Schema, Struct, tableFromArrays, vectorFromArray } from "apache-arrow";
import {
  decodeFlightBatches,
  decodeIpcBatches,
  encodeFlightBatches,
  flightSchemaFromIpc,
  flightSchemaToIpc,
} from "../dist/flight/ipc.js";
import { FlightData, FlightDescriptor } from "../dist/protocol/index.js";
import { asAsync, collect, sampleBatches, sampleIpc, sampleSchema } from "../support/helpers.mjs";

describe("Arrow IPC and FlightData streams", () => {
  it("encodes a schema and record batches as FlightData and restores the batches", async () => {
    const descriptor = FlightDescriptor.create({ path: ["sample"] });
    const messages = await collect(encodeFlightBatches(sampleBatches, {
      descriptor,
      appMetadata: Uint8Array.of(9),
    }));
    assert.ok(messages.length > sampleBatches.length);
    assert.deepEqual(messages[0].flightDescriptor, descriptor);
    assert.deepEqual(messages[0].appMetadata, Uint8Array.of(9));
    assert.equal(messages[1].flightDescriptor, undefined);
    assert.deepEqual(messages[1].appMetadata, new Uint8Array());
    const restored = await collect(decodeFlightBatches(asAsync(messages)));
    assert.deepEqual(restored.map((batch) => batch.numRows), sampleBatches.map((batch) => batch.numRows));
  });

  it("supports supplied schemas, empty streams, sync and async sources", async () => {
    const sync = await collect(encodeFlightBatches(sampleBatches, { schema: sampleSchema }));
    assert.equal((await collect(decodeFlightBatches(sync))).length, sampleBatches.length);
    const asyncMessages = await collect(encodeFlightBatches(asAsync(sampleBatches)));
    assert.equal((await collect(decodeFlightBatches(asyncMessages))).length, sampleBatches.length);
    const empty = await collect(encodeFlightBatches([], { schema: sampleSchema }));
    assert.equal(empty.length, 1);
    assert.deepEqual(await collect(decodeFlightBatches(empty)), []);
    await assert.rejects(collect(encodeFlightBatches([])), /schema is required/);
  });

  it("rejects schema changes and observes abort signals while writing and reading", async () => {
    const mismatch = tableFromArrays({ other: new Int32Array([3]) }).batches[0];
    await assert.rejects(collect(encodeFlightBatches([mismatch], { schema: sampleSchema })), /stream schema/);

    const controller = new AbortController();
    const encoding = encodeFlightBatches(sampleBatches, { signal: controller.signal });
    await encoding.next();
    controller.abort(new Error("stop writing"));
    await assert.rejects(encoding.next(), /stop writing/);

    const alreadyAborted = new AbortController();
    alreadyAborted.abort(new Error("stop reading"));
    await assert.rejects(collect(decodeIpcBatches([sampleIpc], alreadyAborted.signal)), /stop reading/);
    const messages = await collect(encodeFlightBatches(sampleBatches));
    await assert.rejects(collect(decodeFlightBatches(messages, alreadyAborted.signal)), /stop reading/);
  });

  it("decodes standalone Arrow IPC and reads its schema", async () => {
    const batches = await collect(decodeIpcBatches([sampleIpc]));
    assert.equal(batches.length, sampleBatches.length);
    const schema = await flightSchemaFromIpc(sampleIpc);
    assert.equal(schema.fields.length, sampleSchema.fields.length);
    assert.equal(schema.fields[0].name, "id");
    const schemaOnly = await flightSchemaFromIpc(flightSchemaToIpc(sampleSchema));
    assert.deepEqual(schemaOnly.fields.map((field) => field.name), ["id", "label"]);
    const empty = await collect(decodeFlightBatches([FlightData.create({})]));
    assert.deepEqual(empty, []);
  });

  it("preserves source failures before and during IPC decoding", async () => {
    const failure = new Error("source failed");
    const before = async function* () { throw failure; };
    const during = async function* () {
      yield sampleIpc.subarray(0, sampleIpc.byteLength - 8);
      throw failure;
    };
    await assert.rejects(collect(decodeIpcBatches(before())), (error) => error === failure);
    await assert.rejects(collect(decodeIpcBatches(during())), (error) => error === failure);
  });

  it("preserves actual empty record batches", async () => {
    const emptyBatch = sampleBatches[0].slice(0, 0);
    const messages = await collect(encodeFlightBatches([emptyBatch]));
    const batches = await collect(decodeFlightBatches(messages));
    assert.deepEqual(batches.map((batch) => batch.numRows), [0]);
  });

  it("writes batches with equivalent decoded schemas in either direction", async () => {
    const decodedSchema = await flightSchemaFromIpc(flightSchemaToIpc(sampleSchema));
    const frames = await collect(encodeFlightBatches(sampleBatches, { schema: decodedSchema }));
    const decodedBatches = await collect(decodeFlightBatches(frames));
    const rewritten = await collect(encodeFlightBatches(decodedBatches, { schema: sampleSchema }));
    const restored = await collect(decodeFlightBatches(rewritten));
    assert.deepEqual(restored.flatMap((batch) => Array.from(batch.getChild("label"))), ["first", "second"]);
    assert.equal(rewritten.length, frames.length);
  });

  it("checks decimal parameters in nested and dictionary types", async () => {
    const value = new Uint32Array([1234, 0, 0, 0]);
    const variants = [
      { type: (decimal) => decimal, values: [value] },
      { type: (decimal) => new Struct([new Field("amount", decimal, true)]), values: [{ amount: value }] },
      { type: (decimal) => new List(new Field("item", decimal, true)), values: [[value]] },
      { type: (decimal) => new Dictionary(decimal, new Int32(), 7), values: [value] },
    ];
    for (const { type, values } of variants) {
      const vector = vectorFromArray(values, type(new Decimal(4, 10)));
      const batch = new RecordBatch({ value: vector.data[0] });
      for (const decimal of [new Decimal(2, 10), new Decimal(4, 11), new Decimal(4, 10, 256)]) {
        const schema = new Schema([new Field("value", type(decimal), true)]);
        await assert.rejects(collect(encodeFlightBatches([batch], { schema })), /stream schema/);
      }
      const schema = new Schema(
        [new Field("value", type(new Decimal(4, 10)), true, new Map([["field", "metadata"]]))],
        new Map([["schema", "metadata"]]),
      );
      const frames = await collect(encodeFlightBatches([batch], { schema }));
      assert.equal((await collect(decodeFlightBatches(frames)))[0].numRows, 1);
    }
  });

  it("aborts stalled sources without waiting for their cleanup", { timeout: 2000 }, async () => {
    for (const decode of [
      (source, signal) => encodeFlightBatches(source, { signal }),
      (source, signal) => decodeIpcBatches(source, signal),
      (source, signal) => decodeFlightBatches(source, signal),
    ]) {
      let returned = false;
      const source = {
        [Symbol.asyncIterator]() {
          return {
            next: () => new Promise(() => {}),
            return: () => { returned = true; return new Promise(() => {}); },
          };
        },
      };
      const controller = new AbortController();
      const pending = decode(source, controller.signal).next();
      await new Promise((resolve) => setImmediate(resolve));
      const reason = new Error("stop stalled source");
      controller.abort(reason);
      await assert.rejects(pending, (error) => error === reason);
      assert.equal(returned, true);
    }
  });

  it("handles failed cleanup after an abort", async () => {
    for (const fail of [
      () => Promise.reject(new Error("cleanup failed")),
      () => { throw new Error("cleanup failed"); },
    ]) {
      const controller = new AbortController();
      const source = {
        [Symbol.asyncIterator]() {
          return { next: () => new Promise(() => {}), return: fail };
        },
      };
      const pending = encodeFlightBatches(source, { signal: controller.signal }).next();
      await new Promise((resolve) => setImmediate(resolve));
      controller.abort(new Error("cancelled"));
      await assert.rejects(pending, /cancelled/);
    }
  });

  it("preserves source errors when cleanup stalls", { timeout: 2000 }, async () => {
    const failure = new Error("source failed");
    for (const decode of [
      (source) => encodeFlightBatches(source),
      (source) => decodeIpcBatches(source),
      (source) => decodeFlightBatches(source),
    ]) {
      let returned = false;
      const source = {
        [Symbol.asyncIterator]() {
          return {
            next: () => Promise.reject(failure),
            return: () => { returned = true; return new Promise(() => {}); },
          };
        },
      };
      await assert.rejects(collect(decode(source)), (error) => error === failure);
      assert.equal(returned, true);
    }
  });
});

