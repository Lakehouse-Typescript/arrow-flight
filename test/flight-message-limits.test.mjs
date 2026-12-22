import assert from "node:assert/strict";
import { test } from "node:test";
import {
  createFlightServiceDefinition,
  DEFAULT_MAX_GRPC_MESSAGE_LENGTH,
  flightDecoder,
} from "../dist/flight/codec.js";

test("Flight decoders honor the configured receive limit", () => {
  // Field 1000 is the FlightData body.
  const size = DEFAULT_MAX_GRPC_MESSAGE_LENGTH + 1;
  const bytes = Buffer.alloc(size + 6);
  bytes.set([0xc2, 0x3e, 0x81, 0x80, 0x80, 0x20]);
  const message = bytes;
  assert.throws(() => flightDecoder("FlightData")(message), /byte limit/);
  assert.equal(flightDecoder("FlightData", size + 6)(message).dataBody.length, size);
  assert.equal(createFlightServiceDefinition(-1).doPut.requestDeserialize(message).dataBody.length, size);
});
