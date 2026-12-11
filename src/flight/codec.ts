import type { MethodDefinition, ServiceDefinition } from "@grpc/grpc-js";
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

interface MessageCodec<T> {
  encode(value: T): Uint8Array;
  decode(bytes: Uint8Array): T;
}

function method<Request, Response>(
  name: string,
  request: MessageCodec<Request>,
  response: MessageCodec<Response>,
  requestStream = false,
  responseStream = false,
): MethodDefinition<Request, Response> {
  return {
    path: `/arrow.flight.protocol.FlightService/${name}`,
    requestStream,
    responseStream,
    requestSerialize: (value) => Buffer.from(request.encode(value)),
    requestDeserialize: (bytes) => request.decode(bytes),
    responseSerialize: (value) => Buffer.from(response.encode(value)),
    responseDeserialize: (bytes) => response.decode(bytes),
  };
}

export const flightServiceDefinition: ServiceDefinition = {
  handshake: method("Handshake", HandshakeRequest, HandshakeResponse, true, true),
  listFlights: method("ListFlights", Criteria, FlightInfo, false, true),
  getFlightInfo: method("GetFlightInfo", FlightDescriptor, FlightInfo),
  pollFlightInfo: method("PollFlightInfo", FlightDescriptor, PollInfo),
  getSchema: method("GetSchema", FlightDescriptor, SchemaResult),
  doGet: method("DoGet", Ticket, FlightData, false, true),
  doPut: method("DoPut", FlightData, PutResult, true, true),
  doExchange: method("DoExchange", FlightData, FlightData, true, true),
  doAction: method("DoAction", Action, Result, false, true),
  listActions: method("ListActions", Empty, ActionType, false, true),
};

export function serializeMessage<T>(codec: MessageCodec<T>, value: T): Buffer {
  return Buffer.from(codec.encode(value));
}

export function deserializeMessage<T>(codec: MessageCodec<T>, bytes: Uint8Array): T {
  return codec.decode(bytes);
}
