import {
  Client,
  type CallOptions,
  type ChannelCredentials,
  type ClientDuplexStream,
  type ClientReadableStream,
  type ClientUnaryCall,
  type ClientOptions,
  Metadata,
} from "@grpc/grpc-js";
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
import { flightServiceDefinition } from "./codec.js";

const method = {
  handshake: "/arrow.flight.protocol.FlightService/Handshake",
  listFlights: "/arrow.flight.protocol.FlightService/ListFlights",
  getFlightInfo: "/arrow.flight.protocol.FlightService/GetFlightInfo",
  pollFlightInfo: "/arrow.flight.protocol.FlightService/PollFlightInfo",
  getSchema: "/arrow.flight.protocol.FlightService/GetSchema",
  doGet: "/arrow.flight.protocol.FlightService/DoGet",
  doPut: "/arrow.flight.protocol.FlightService/DoPut",
  doExchange: "/arrow.flight.protocol.FlightService/DoExchange",
  doAction: "/arrow.flight.protocol.FlightService/DoAction",
  listActions: "/arrow.flight.protocol.FlightService/ListActions",
} as const;

function emptyMetadata(): Metadata {
  return new Metadata();
}

export class FlightGrpcClient extends Client {
  constructor(address: string, credentials: ChannelCredentials, options?: ClientOptions) {
    super(address, credentials, options);
  }

  handshake(metadata = emptyMetadata(), options?: CallOptions): ClientDuplexStream<HandshakeRequest, HandshakeResponse> {
    return this.makeBidiStreamRequest(
      method.handshake,
      (value) => Buffer.from(HandshakeRequest.encode(value)),
      HandshakeResponse.decode,
      metadata,
      options,
    );
  }

  listFlights(criteria: Criteria, metadata = emptyMetadata(), options?: CallOptions): ClientReadableStream<FlightInfo> {
    return this.makeServerStreamRequest(
      method.listFlights,
      (value) => Buffer.from(Criteria.encode(value)),
      FlightInfo.decode,
      criteria,
      metadata,
      options,
    );
  }

  getFlightInfo(
    descriptor: FlightDescriptor,
    metadata: Metadata,
    options: CallOptions | undefined,
    callback: (error: Error | null, response?: FlightInfo) => void,
  ): ClientUnaryCall {
    return this.makeUnaryRequest(
      method.getFlightInfo,
      (value) => Buffer.from(FlightDescriptor.encode(value)),
      FlightInfo.decode,
      descriptor,
      metadata,
      options ?? {},
      callback,
    );
  }

  pollFlightInfo(
    descriptor: FlightDescriptor,
    metadata: Metadata,
    options: CallOptions | undefined,
    callback: (error: Error | null, response?: PollInfo) => void,
  ): ClientUnaryCall {
    return this.makeUnaryRequest(
      method.pollFlightInfo,
      (value) => Buffer.from(FlightDescriptor.encode(value)),
      PollInfo.decode,
      descriptor,
      metadata,
      options ?? {},
      callback,
    );
  }

  getSchema(
    descriptor: FlightDescriptor,
    metadata: Metadata,
    options: CallOptions | undefined,
    callback: (error: Error | null, response?: SchemaResult) => void,
  ): ClientUnaryCall {
    return this.makeUnaryRequest(
      method.getSchema,
      (value) => Buffer.from(FlightDescriptor.encode(value)),
      SchemaResult.decode,
      descriptor,
      metadata,
      options ?? {},
      callback,
    );
  }

  doGet(ticket: Ticket, metadata = emptyMetadata(), options?: CallOptions): ClientReadableStream<FlightData> {
    return this.makeServerStreamRequest(
      method.doGet,
      (value) => Buffer.from(Ticket.encode(value)),
      FlightData.decode,
      ticket,
      metadata,
      options,
    );
  }

  doPut(metadata = emptyMetadata(), options?: CallOptions): ClientDuplexStream<FlightData, PutResult> {
    return this.makeBidiStreamRequest(
      method.doPut,
      (value) => Buffer.from(FlightData.encode(value)),
      PutResult.decode,
      metadata,
      options,
    );
  }

  doExchange(metadata = emptyMetadata(), options?: CallOptions): ClientDuplexStream<FlightData, FlightData> {
    return this.makeBidiStreamRequest(
      method.doExchange,
      (value) => Buffer.from(FlightData.encode(value)),
      FlightData.decode,
      metadata,
      options,
    );
  }

  doAction(action: Action, metadata = emptyMetadata(), options?: CallOptions): ClientReadableStream<Result> {
    return this.makeServerStreamRequest(
      method.doAction,
      (value) => Buffer.from(Action.encode(value)),
      Result.decode,
      action,
      metadata,
      options,
    );
  }

  listActions(request = Empty.create(), metadata = emptyMetadata(), options?: CallOptions): ClientReadableStream<ActionType> {
    return this.makeServerStreamRequest(
      method.listActions,
      (value) => Buffer.from(Empty.encode(value)),
      ActionType.decode,
      request,
      metadata,
      options,
    );
  }
}

export const flightGrpcService = flightServiceDefinition;
