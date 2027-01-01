import type { MethodDefinition, ServiceDefinition } from "@grpc/grpc-js";
import { decodeMessage, defaultRegistry } from "buffers-protocol/runtime";
import {
  Action,
  ActionType,
  Criteria,
  Empty,
  FlightData,
  FlightDescriptor,
  FlightInfo,
  HandshakeRequest,
  HandshakeResponse,
  PollInfo,
  PutResult,
  Result,
  SchemaResult,
  Ticket,
} from "../generated/Flight_pb.js";

export interface MessageCodec<T> {
  encode(value: T): Uint8Array;
  decode(bytes: Uint8Array): T;
}

export const DEFAULT_MAX_GRPC_MESSAGE_LENGTH = 64 * 1024 * 1024;

type Protocol = typeof import("../generated/Flight_pb.js");
/** Top-level message names accepted by the Flight protobuf registry. */
export type FlightMessages = {
  [Name in keyof Protocol as Name extends `${string}_${string}` ? never
    : Protocol[Name] extends MessageCodec<unknown> ? Name : never]:
      Protocol[Name] extends MessageCodec<infer T> ? T : never;
};

export function flightDecoder<Name extends keyof FlightMessages>(
  name: Name, maxLength?: number,
): (bytes: Uint8Array) => FlightMessages[Name];
export function flightDecoder<T>(name: string, maxLength?: number): (bytes: Uint8Array) => T;
export function flightDecoder<T>(name: string, maxLength = DEFAULT_MAX_GRPC_MESSAGE_LENGTH) {
  const maxBytes = maxLength < 0 ? Number.MAX_SAFE_INTEGER : maxLength;
  return (bytes: Uint8Array): T =>
    decodeMessage(defaultRegistry, `arrow.flight.protocol.${name}`, bytes, { maxBytes }) as T;
}

function method<Request, Response>(
  name: string,
  request: MessageCodec<Request>,
  response: MessageCodec<Response>,
  requestName: string,
  responseName: string,
  maxLength: number,
  requestStream = false,
  responseStream = false,
): MethodDefinition<Request, Response> {
  return {
    path: `/arrow.flight.protocol.FlightService/${name}`,
    requestStream,
    responseStream,
    requestSerialize: (value) => Buffer.from(request.encode(value)),
    requestDeserialize: flightDecoder<Request>(requestName, maxLength),
    responseSerialize: (value) => Buffer.from(response.encode(value)),
    responseDeserialize: flightDecoder<Response>(responseName, maxLength),
  };
}

export function createFlightServiceDefinition(maxLength = DEFAULT_MAX_GRPC_MESSAGE_LENGTH): ServiceDefinition {
  return {
    handshake: method("Handshake", HandshakeRequest, HandshakeResponse, "HandshakeRequest", "HandshakeResponse", maxLength, true, true),
    listFlights: method("ListFlights", Criteria, FlightInfo, "Criteria", "FlightInfo", maxLength, false, true),
    getFlightInfo: method("GetFlightInfo", FlightDescriptor, FlightInfo, "FlightDescriptor", "FlightInfo", maxLength),
    pollFlightInfo: method("PollFlightInfo", FlightDescriptor, PollInfo, "FlightDescriptor", "PollInfo", maxLength),
    getSchema: method("GetSchema", FlightDescriptor, SchemaResult, "FlightDescriptor", "SchemaResult", maxLength),
    doGet: method("DoGet", Ticket, FlightData, "Ticket", "FlightData", maxLength, false, true),
    doPut: method("DoPut", FlightData, PutResult, "FlightData", "PutResult", maxLength, true, true),
    doExchange: method("DoExchange", FlightData, FlightData, "FlightData", "FlightData", maxLength, true, true),
    doAction: method("DoAction", Action, Result, "Action", "Result", maxLength, false, true),
    listActions: method("ListActions", Empty, ActionType, "Empty", "ActionType", maxLength, false, true),
  };
}

export const flightServiceDefinition = createFlightServiceDefinition();

export function serializeMessage<T>(codec: MessageCodec<T>, value: T): Buffer {
  return Buffer.from(codec.encode(value));
}

export function deserializeMessage<T>(codec: MessageCodec<T>, bytes: Uint8Array): T {
  return codec.decode(bytes);
}
