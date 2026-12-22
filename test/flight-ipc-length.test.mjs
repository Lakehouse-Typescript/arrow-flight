import assert from "node:assert/strict";
import test from "node:test";
import { decodeFlightBatches, encodeFlightBatches } from "../dist/flight/ipc.js";
import { FlightData } from "../dist/protocol/index.js";
import { collect, sampleBatches } from "../support/helpers.mjs";

test("validates Flight message body lengths before decoding", async () => {
  const messages = await collect(encodeFlightBatches(sampleBatches));
  const index = messages.findIndex((message) => message.dataBody.byteLength > 0);
  assert.ok(index >= 0);
  const message = messages[index];
  const shortened = FlightData.create({
    dataHeader: message.dataHeader,
    dataBody: message.dataBody.subarray(0, -1),
  });
  await assert.rejects(
    collect(decodeFlightBatches([...messages.slice(0, index), shortened])),
    /body length/,
  );
  await assert.rejects(
    collect(decodeFlightBatches([FlightData.create({ dataBody: Uint8Array.of(1) })])),
    /requires a message header/,
  );
  assert.equal((await collect(decodeFlightBatches(messages))).length, sampleBatches.length);
});
