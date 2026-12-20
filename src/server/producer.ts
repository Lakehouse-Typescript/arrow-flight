import type { Metadata } from "@grpc/grpc-js";
import type {
  Action,
  ActionType,
  Criteria,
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

export interface FlightCallContext {
  readonly metadata: Metadata;
  /** Send initial response metadata before returning or yielding a response. */
  readonly sendMetadata?: (metadata: Metadata) => void;
  readonly peer: string;
  readonly deadline: Date | number;
  readonly signal: AbortSignal;
}

export type FlightStream<T> = AsyncIterable<T> | Iterable<T>;

export interface FlightProducer {
  handshake?(context: FlightCallContext, requests: AsyncIterable<HandshakeRequest>): FlightStream<HandshakeResponse> | Promise<FlightStream<HandshakeResponse>>;
  listFlights?(context: FlightCallContext, criteria: Criteria): FlightStream<FlightInfo> | Promise<FlightStream<FlightInfo>>;
  getFlightInfo?(context: FlightCallContext, descriptor: FlightDescriptor): FlightInfo | Promise<FlightInfo>;
  pollFlightInfo?(context: FlightCallContext, descriptor: FlightDescriptor): PollInfo | Promise<PollInfo>;
  getSchema?(context: FlightCallContext, descriptor: FlightDescriptor): SchemaResult | Promise<SchemaResult>;
  doGet?(context: FlightCallContext, ticket: Ticket): FlightStream<FlightData> | Promise<FlightStream<FlightData>>;
  doPut?(context: FlightCallContext, messages: AsyncIterable<FlightData>): FlightStream<PutResult> | Promise<FlightStream<PutResult>>;
  doExchange?(context: FlightCallContext, messages: AsyncIterable<FlightData>): FlightStream<FlightData> | Promise<FlightStream<FlightData>>;
  doAction?(context: FlightCallContext, action: Action): FlightStream<Result> | Promise<FlightStream<Result>>;
  listActions?(context: FlightCallContext): FlightStream<ActionType> | Promise<FlightStream<ActionType>>;
}
