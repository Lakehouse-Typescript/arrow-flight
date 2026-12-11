import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { tableFromArrays } from "apache-arrow";
import {
  decodeFlightBatches,
  decodeIpcBatches,
  encodeFlightBatches,
  flightSchemaFromIpc,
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
    assert.deepEqual((await collect(decodeFlightBatches(empty))).map((batch) => batch.numRows), [0]);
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
    const empty = await collect(decodeFlightBatches([FlightData.create({})]));
    assert.deepEqual(empty, []);
  });
});

