import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  Action,
  ActionType,
  Criteria,
  Empty,
  FlightInfo,
  FlightDescriptor,
  FlightData,
  HandshakeRequest,
  HandshakeResponse,
  PollInfo,
  PutResult,
  Result,
  SchemaResult,
  Ticket,
} from "../dist/protocol/index.js";
import { anyTypeName, decodeAny, encodeAny } from "../dist/protocol/index.js";
import { deserializeMessage, flightServiceDefinition, serializeMessage } from "../dist/flight/codec.js";
import { FlightError } from "../dist/errors.js";
import { bytes } from "../support/helpers.mjs";

describe("google.protobuf.Any helpers", () => {
  it("round trips type URLs, values, empty payloads, and custom prefixes", () => {
    const payload = bytes(1, 2, 255);
    const decoded = decodeAny(encodeAny(".example.Message", payload));
    assert.equal(decoded.typeUrl, "type.googleapis.com/example.Message");
    assert.deepEqual(decoded.value, payload);
    assert.deepEqual(decodeAny(encodeAny("Empty", new Uint8Array(), "https://types.example/")), {
      typeUrl: "https://types.example/Empty",
      value: new Uint8Array(),
    });
    assert.equal(anyTypeName("type.googleapis.com/.example.Message"), "example.Message");
    assert.equal(anyTypeName("Message"), "Message");
  });

  it("owns the decoded payload even for a pooled Buffer slice", () => {
    const prefix = "\uFEFFtypes";
    const input = Buffer.from(encodeAny("demo.Payload", bytes(7, 9), prefix));
    const decoded = decodeAny(input);
    input.fill(0);
    assert.deepEqual([...decoded.value], [7, 9]);
    assert.equal(decoded.typeUrl, prefix + "/demo.Payload");
  });

  it("rejects tags and lengths that wrap at 32 bits", () => {
    const url = encodeAny("demo.Payload", bytes());
    for (const extra of [
      [0, 1],
      [0x92, 0x80, 0x80, 0x80, 0x10, 0],
      [0x12, 0x80, 0x80, 0x80, 0x80, 0x10],
      [0x18, ...Array(9).fill(0x80), 2],
      [0x33, 0, 0, 0x34],
    ]) assert.throws(() => decodeAny(bytes(...url, ...extra)));
  });

  it("skips protobuf unknown fields of every supported wire type", () => {
    const nestedGroup = bytes(
      0x33,
      0x3b,
      0x11, 1, 2, 3, 4, 5, 6, 7, 8,
      0x1a, 1, 0x7f,
      0x25, 1, 2, 3, 4,
      0x08, 0x01,
      0x3c,
      0x34,
    );
    const unknowns = bytes(
      0x18, 0x96, 0x01,
      0x21, 1, 2, 3, 4, 5, 6, 7, 8,
      0x2a, 2, 0x80, 0x00,
      ...nestedGroup,
      0x2d, 1, 2, 3, 4,
    );
    const encoded = encodeAny("demo.Payload", bytes(4));
    const decoded = decodeAny(bytes(...unknowns, ...encoded));
    assert.equal(decoded.typeUrl, "type.googleapis.com/demo.Payload");
    assert.deepEqual(decoded.value, bytes(4));
  });

  it("rejects malformed tags, lengths, values, and groups", () => {
    const malformed = [
      bytes(),
      bytes(0x80, 0x80, 0x80, 0x80, 0x80),
      bytes(0x0a, 0x80, 0x80, 0x80, 0x80, 0x80),
      bytes(0x0a, 0x01, 0xff),
      bytes(0x0e),
      bytes(0x21, 1),
      bytes(0x2d, 1),
      bytes(0x33, 0x3c),
      bytes(0x33, 0x08, 0x01),
    ];
    for (const value of malformed) assert.throws(() => decodeAny(value));
    assert.throws(() => decodeAny(bytes(0x18, ...Array(10).fill(0x80))));
    assert.throws(() => decodeAny(bytes(0x33, 0x0e)), /Unsupported protobuf wire type/);
    assert.throws(() => decodeAny(bytes(0x33, 0x1a, 0x05, 0x01)), /Invalid protobuf field/);
    assert.throws(() => decodeAny(bytes(...Array(65).fill(0x0b), ...Array(65).fill(0x0c))), /too deep/);
  });
});

describe("Flight gRPC wire codecs", () => {
  it("defines each Flight RPC with the expected streaming shape", () => {
    const shape = Object.fromEntries(Object.entries(flightServiceDefinition).map(([name, value]) => [
      name,
      [value.requestStream, value.responseStream, value.path],
    ]));
    assert.deepEqual(shape, {
      handshake: [true, true, "/arrow.flight.protocol.FlightService/Handshake"],
      listFlights: [false, true, "/arrow.flight.protocol.FlightService/ListFlights"],
      getFlightInfo: [false, false, "/arrow.flight.protocol.FlightService/GetFlightInfo"],
      pollFlightInfo: [false, false, "/arrow.flight.protocol.FlightService/PollFlightInfo"],
      getSchema: [false, false, "/arrow.flight.protocol.FlightService/GetSchema"],
      doGet: [false, true, "/arrow.flight.protocol.FlightService/DoGet"],
      doPut: [true, true, "/arrow.flight.protocol.FlightService/DoPut"],
      doExchange: [true, true, "/arrow.flight.protocol.FlightService/DoExchange"],
      doAction: [false, true, "/arrow.flight.protocol.FlightService/DoAction"],
      listActions: [false, true, "/arrow.flight.protocol.FlightService/ListActions"],
    });
  });

  it("serializes and deserializes generated Flight messages", () => {
    const descriptor = FlightDescriptor.create({ path: ["database", "table"] });
    const encoded = serializeMessage(FlightDescriptor, descriptor);
    assert.ok(Buffer.isBuffer(encoded));
    assert.deepEqual(deserializeMessage(FlightDescriptor, encoded), descriptor);
    const info = FlightInfo.create({ endpoint: [] });
    assert.deepEqual(deserializeMessage(FlightInfo, serializeMessage(FlightInfo, info)), info);
    assert.deepEqual(deserializeMessage(Empty, serializeMessage(Empty, Empty.create())), Empty.create());
    assert.deepEqual(Action.decode(Action.encode({ type: "custom", body: bytes(1) })), Action.create({ type: "custom", body: bytes(1) }));
  });

  it("runs each request and response codec in the Flight service definition", () => {
    const codecs = {
      handshake: [HandshakeRequest, HandshakeResponse],
      listFlights: [Criteria, FlightInfo],
      getFlightInfo: [FlightDescriptor, FlightInfo],
      pollFlightInfo: [FlightDescriptor, PollInfo],
      getSchema: [FlightDescriptor, SchemaResult],
      doGet: [Ticket, FlightData],
      doPut: [FlightData, PutResult],
      doExchange: [FlightData, FlightData],
      doAction: [Action, Result],
      listActions: [Empty, ActionType],
    };
    for (const [name, [requestCodec, responseCodec]] of Object.entries(codecs)) {
      const method = flightServiceDefinition[name];
      const request = requestCodec.create();
      const response = responseCodec.create();
      assert.ok(method.requestDeserialize(method.requestSerialize(request)));
      assert.ok(method.responseDeserialize(method.responseSerialize(response)));
    }
  });
});

describe("FlightError", () => {
  it("preserves gRPC status details, metadata, and the original error", () => {
    const original = Object.assign(new Error("message"), {
      code: 7,
      details: "permission denied",
      metadata: { marker: true },
    });
    const error = new FlightError(original);
    assert.equal(error.name, "FlightError");
    assert.equal(error.message, "permission denied");
    assert.equal(error.details, "permission denied");
    assert.equal(error.code, 7);
    assert.equal(error.metadata, original.metadata);
    assert.equal(error.cause, original);
    const fallback = new FlightError({ code: 3, details: "", message: "invalid argument", metadata: original.metadata });
    assert.equal(fallback.message, "invalid argument");
  });
});

