import { status } from "@grpc/grpc-js";
import {
  Action,
  ActionType,
  CloseSessionRequest,
  CloseSessionResult,
  CloseSessionResult_Status,
  FlightData,
  FlightDescriptor,
  FlightDescriptor_DescriptorType,
  FlightInfo,
  PollInfo,
  PutResult,
  Result,
  SchemaResult,
  Ticket,
} from "../../generated/Flight_pb.js";
import * as sql from "../../generated/FlightSql_pb.js";
import { decodeAny, encodeAny, anyTypeName } from "../../protocol/any.js";
import { awaitWithSignal, closeIterator, iterateWithSignal, nextWithSignal } from "../../flight/async.js";
import type { FlightProducer, FlightStream, FlightCallContext } from "../../server/index.js";

type Codec<T> = {
  encode(value: T): Uint8Array;
  decode(bytes: Uint8Array): T;
};

export type FlightSqlCommand =
  | { readonly type: "CommandGetSqlInfo"; readonly request: sql.CommandGetSqlInfo }
  | { readonly type: "CommandGetXdbcTypeInfo"; readonly request: sql.CommandGetXdbcTypeInfo }
  | { readonly type: "CommandGetCatalogs"; readonly request: sql.CommandGetCatalogs }
  | { readonly type: "CommandGetDbSchemas"; readonly request: sql.CommandGetDbSchemas }
  | { readonly type: "CommandGetTables"; readonly request: sql.CommandGetTables }
  | { readonly type: "CommandGetTableTypes"; readonly request: sql.CommandGetTableTypes }
  | { readonly type: "CommandGetPrimaryKeys"; readonly request: sql.CommandGetPrimaryKeys }
  | { readonly type: "CommandGetExportedKeys"; readonly request: sql.CommandGetExportedKeys }
  | { readonly type: "CommandGetImportedKeys"; readonly request: sql.CommandGetImportedKeys }
  | { readonly type: "CommandGetCrossReference"; readonly request: sql.CommandGetCrossReference }
  | { readonly type: "CommandStatementQuery"; readonly request: sql.CommandStatementQuery }
  | { readonly type: "CommandStatementSubstraitPlan"; readonly request: sql.CommandStatementSubstraitPlan }
  | { readonly type: "CommandPreparedStatementQuery"; readonly request: sql.CommandPreparedStatementQuery }
  | { readonly type: "CommandStatementUpdate"; readonly request: sql.CommandStatementUpdate }
  | { readonly type: "CommandPreparedStatementUpdate"; readonly request: sql.CommandPreparedStatementUpdate }
  | { readonly type: "CommandStatementIngest"; readonly request: sql.CommandStatementIngest };

export type FlightSqlPutCommand = Extract<
  FlightSqlCommand,
  { readonly type: "CommandStatementSubstraitPlan" | "CommandPreparedStatementQuery" | "CommandStatementUpdate" | "CommandPreparedStatementUpdate" | "CommandStatementIngest" }
>;

export type FlightSqlAction =
  | { readonly type: "CreatePreparedStatement"; readonly request: sql.ActionCreatePreparedStatementRequest }
  | { readonly type: "CreatePreparedSubstraitPlan"; readonly request: sql.ActionCreatePreparedSubstraitPlanRequest }
  | { readonly type: "ClosePreparedStatement"; readonly request: sql.ActionClosePreparedStatementRequest }
  | { readonly type: "BeginTransaction"; readonly request: sql.ActionBeginTransactionRequest }
  | { readonly type: "EndTransaction"; readonly request: sql.ActionEndTransactionRequest }
  | { readonly type: "BeginSavepoint"; readonly request: sql.ActionBeginSavepointRequest }
  | { readonly type: "EndSavepoint"; readonly request: sql.ActionEndSavepointRequest }
  | { readonly type: "CancelQuery"; readonly request: sql.ActionCancelQueryRequest };

export interface FlightSqlServiceHandlers {
  getFlightInfo?(context: FlightCallContext, command: FlightSqlCommand): FlightInfo | Promise<FlightInfo>;
  pollFlightInfo?(context: FlightCallContext, descriptor: FlightDescriptor): PollInfo | Promise<PollInfo>;
  getSchema?(context: FlightCallContext, command: FlightSqlCommand): SchemaResult | Promise<SchemaResult>;
  doGet?(context: FlightCallContext, ticket: Ticket): FlightStream<FlightData> | Promise<FlightStream<FlightData>>;
  doPut?(
    context: FlightCallContext,
    command: FlightSqlPutCommand,
    messages: AsyncIterable<FlightData>,
  ): FlightStream<PutResult> | Promise<FlightStream<PutResult>>;
  doAction?(context: FlightCallContext, action: FlightSqlAction): FlightStream<Result> | Promise<FlightStream<Result>>;
  listActions?(context: FlightCallContext): FlightStream<ActionType> | Promise<FlightStream<ActionType>>;
}

const commandDecoders: Readonly<Record<string, (bytes: Uint8Array) => FlightSqlCommand>> = {
  CommandGetSqlInfo: (bytes) => ({ type: "CommandGetSqlInfo", request: sql.CommandGetSqlInfo.decode(bytes) }),
  CommandGetXdbcTypeInfo: (bytes) => ({ type: "CommandGetXdbcTypeInfo", request: sql.CommandGetXdbcTypeInfo.decode(bytes) }),
  CommandGetCatalogs: (bytes) => ({ type: "CommandGetCatalogs", request: sql.CommandGetCatalogs.decode(bytes) }),
  CommandGetDbSchemas: (bytes) => ({ type: "CommandGetDbSchemas", request: sql.CommandGetDbSchemas.decode(bytes) }),
  CommandGetTables: (bytes) => ({ type: "CommandGetTables", request: sql.CommandGetTables.decode(bytes) }),
  CommandGetTableTypes: (bytes) => ({ type: "CommandGetTableTypes", request: sql.CommandGetTableTypes.decode(bytes) }),
  CommandGetPrimaryKeys: (bytes) => ({ type: "CommandGetPrimaryKeys", request: sql.CommandGetPrimaryKeys.decode(bytes) }),
  CommandGetExportedKeys: (bytes) => ({ type: "CommandGetExportedKeys", request: sql.CommandGetExportedKeys.decode(bytes) }),
  CommandGetImportedKeys: (bytes) => ({ type: "CommandGetImportedKeys", request: sql.CommandGetImportedKeys.decode(bytes) }),
  CommandGetCrossReference: (bytes) => ({ type: "CommandGetCrossReference", request: sql.CommandGetCrossReference.decode(bytes) }),
  CommandStatementQuery: (bytes) => ({ type: "CommandStatementQuery", request: sql.CommandStatementQuery.decode(bytes) }),
  CommandStatementSubstraitPlan: (bytes) => ({ type: "CommandStatementSubstraitPlan", request: sql.CommandStatementSubstraitPlan.decode(bytes) }),
  CommandPreparedStatementQuery: (bytes) => ({ type: "CommandPreparedStatementQuery", request: sql.CommandPreparedStatementQuery.decode(bytes) }),
  CommandStatementUpdate: (bytes) => ({ type: "CommandStatementUpdate", request: sql.CommandStatementUpdate.decode(bytes) }),
  CommandPreparedStatementUpdate: (bytes) => ({ type: "CommandPreparedStatementUpdate", request: sql.CommandPreparedStatementUpdate.decode(bytes) }),
  CommandStatementIngest: (bytes) => ({ type: "CommandStatementIngest", request: sql.CommandStatementIngest.decode(bytes) }),
};

const actionDecoders: Readonly<Record<string, (bytes: Uint8Array) => FlightSqlAction>> = {
  CreatePreparedStatement: (bytes) => ({ type: "CreatePreparedStatement", request: sql.ActionCreatePreparedStatementRequest.decode(bytes) }),
  CreatePreparedSubstraitPlan: (bytes) => ({ type: "CreatePreparedSubstraitPlan", request: sql.ActionCreatePreparedSubstraitPlanRequest.decode(bytes) }),
  ClosePreparedStatement: (bytes) => ({ type: "ClosePreparedStatement", request: sql.ActionClosePreparedStatementRequest.decode(bytes) }),
  BeginTransaction: (bytes) => ({ type: "BeginTransaction", request: sql.ActionBeginTransactionRequest.decode(bytes) }),
  EndTransaction: (bytes) => ({ type: "EndTransaction", request: sql.ActionEndTransactionRequest.decode(bytes) }),
  BeginSavepoint: (bytes) => ({ type: "BeginSavepoint", request: sql.ActionBeginSavepointRequest.decode(bytes) }),
  EndSavepoint: (bytes) => ({ type: "EndSavepoint", request: sql.ActionEndSavepointRequest.decode(bytes) }),
  CancelQuery: (bytes) => ({ type: "CancelQuery", request: sql.ActionCancelQueryRequest.decode(bytes) }),
};

function decodeCommand(descriptor: FlightDescriptor | undefined): FlightSqlCommand | undefined {
  if (descriptor?.type !== FlightDescriptor_DescriptorType.CMD || descriptor.cmd === undefined) return undefined;
  let any;
  try {
    any = decodeAny(descriptor.cmd);
  } catch {
    return undefined;
  }
  const fullName = anyTypeName(any.typeUrl);
  const name = fullName.split(".").at(-1)!;
  if (fullName !== `arrow.flight.protocol.sql.${name}`) return undefined;
  const decoder = Object.hasOwn(commandDecoders, name) ? commandDecoders[name] : undefined;
  if (decoder === undefined) return undefined;
  try {
    return decoder(any.value);
  } catch (error) {
    throw invalidArgument(`Invalid Flight SQL command ${name}: ${errorMessage(error)}`);
  }
}

function decodeAction(action: Action): FlightSqlAction | undefined {
  const decoder = Object.hasOwn(actionDecoders, action.type) ? actionDecoders[action.type] : undefined;
  if (decoder === undefined) return undefined;
  let any;
  try {
    any = decodeAny(action.body);
  } catch (error) {
    throw invalidArgument(`Invalid Flight SQL action ${action.type}: ${errorMessage(error)}`);
  }
  const actual = anyTypeName(any.typeUrl);
  const expected = `arrow.flight.protocol.sql.Action${action.type}Request`;
  if (actual !== expected) {
    throw invalidArgument(`Action ${action.type} expected ${expected}, received ${actual}.`);
  }
  try {
    return decoder(any.value);
  } catch (error) {
    throw invalidArgument(`Invalid Flight SQL action ${action.type}: ${errorMessage(error)}`);
  }
}

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

function invalidArgument(message: string): Error & { code: number; details: string } {
  return Object.assign(new Error(message), { code: status.INVALID_ARGUMENT, details: message });
}

function unimplemented(name: string): Error & { code: number; details: string } {
  const message = `${name} is not implemented.`;
  return Object.assign(new Error(message), { code: status.UNIMPLEMENTED, details: message });
}

function isUnimplemented(error: unknown): boolean {
  return typeof error === "object" && error !== null && "code" in error && error.code === status.UNIMPLEMENTED;
}

function closeSessionFallback(
  invoke: () => FlightStream<Result> | Promise<FlightStream<Result>>,
  fallback: Result,
): AsyncGenerator<Result, void, unknown> {
  return (async function* () {
    let emitted = false;
    try {
      const stream = await invoke();
      for await (const result of stream) {
        emitted = true;
        yield result;
      }
      if (!emitted) yield fallback;
    } catch (error) {
      if (emitted || !isUnimplemented(error)) throw error;
      yield fallback;
    }
  })();
}

function closeSessionNotCloseable(action: Action): Result {
  try {
    CloseSessionRequest.decode(action.body);
  } catch (error) {
    throw invalidArgument(`Invalid CloseSession action: ${errorMessage(error)}`);
  }
  return Result.create({
    body: CloseSessionResult.encode({ status: CloseSessionResult_Status.NOT_CLOSEABLE }),
  });
}

function putCommand(command: FlightSqlCommand | undefined): command is FlightSqlPutCommand {
  return command !== undefined && command.type !== "CommandGetSqlInfo" && command.type !== "CommandGetXdbcTypeInfo" &&
    command.type !== "CommandGetCatalogs" && command.type !== "CommandGetDbSchemas" && command.type !== "CommandGetTables" &&
    command.type !== "CommandGetTableTypes" && command.type !== "CommandGetPrimaryKeys" && command.type !== "CommandGetExportedKeys" &&
    command.type !== "CommandGetImportedKeys" && command.type !== "CommandGetCrossReference" && command.type !== "CommandStatementQuery";
}

async function* replay<T>(
  first: T,
  remaining: AsyncIterator<T>,
  release: () => Promise<void>,
): AsyncGenerator<T, void, unknown> {
  try {
    yield first;
    for (;;) {
      const next = await remaining.next();
      if (next.done) return;
      yield next.value;
    }
  } finally {
    await release();
  }
}

export class FlightSqlService implements FlightProducer {
  constructor(
    readonly handlers: FlightSqlServiceHandlers,
    readonly core: FlightProducer = {},
  ) {}

  handshake(context: FlightCallContext, requests: AsyncIterable<import("../../generated/Flight_pb.js").HandshakeRequest>) {
    if (this.core.handshake === undefined) throw unimplemented("Handshake");
    return this.core.handshake(context, requests);
  }

  listFlights(context: FlightCallContext, criteria: import("../../generated/Flight_pb.js").Criteria) {
    if (this.core.listFlights === undefined) throw unimplemented("ListFlights");
    return this.core.listFlights(context, criteria);
  }

  async getFlightInfo(context: FlightCallContext, descriptor: FlightDescriptor): Promise<FlightInfo> {
    const command = decodeCommand(descriptor);
    if (command !== undefined && this.handlers.getFlightInfo !== undefined) {
      const info = await this.handlers.getFlightInfo(context, command);
      // PyArrow decodes FlightInfo's descriptor before exposing the first ticket.
      return info.flightDescriptor === undefined ? { ...info, flightDescriptor: descriptor } : info;
    }
    if (this.core.getFlightInfo !== undefined) return this.core.getFlightInfo(context, descriptor);
    throw unimplemented("GetFlightInfo");
  }

  async pollFlightInfo(context: FlightCallContext, descriptor: FlightDescriptor): Promise<PollInfo> {
    if (this.handlers.pollFlightInfo !== undefined) return this.handlers.pollFlightInfo(context, descriptor);
    if (this.core.pollFlightInfo !== undefined) return this.core.pollFlightInfo(context, descriptor);
    throw unimplemented("PollFlightInfo");
  }

  async getSchema(context: FlightCallContext, descriptor: FlightDescriptor): Promise<SchemaResult> {
    const command = decodeCommand(descriptor);
    if (command !== undefined && this.handlers.getSchema !== undefined) return this.handlers.getSchema(context, command);
    if (this.core.getSchema !== undefined) return this.core.getSchema(context, descriptor);
    throw unimplemented("GetSchema");
  }

  doGet(context: FlightCallContext, ticket: Ticket) {
    if (this.handlers.doGet !== undefined) return this.handlers.doGet(context, ticket);
    if (this.core.doGet !== undefined) return this.core.doGet(context, ticket);
    throw unimplemented("DoGet");
  }

  async doPut(context: FlightCallContext, messages: AsyncIterable<FlightData>) {
    const iterator = messages[Symbol.asyncIterator]();
    let complete = false;
    let released = false;
    const release = async () => {
      if (!complete && !released) {
        released = true;
        await closeIterator(iterator, context.signal, true);
      }
    };
    const remaining: AsyncIterator<FlightData> = {
      async next() {
        const next = await nextWithSignal(iterator, context.signal);
        if (next.done) complete = true;
        return next;
      },
    };
    try {
      const first = await nextWithSignal(iterator, context.signal);
      if (first.done) {
        complete = true;
        if (this.core.doPut !== undefined) return this.core.doPut(context, messages);
        throw invalidArgument("DoPut requires a FlightData message with a command descriptor.");
      }
      const input = replay(first.value, remaining, release);
      const command = decodeCommand(first.value.flightDescriptor);
      let response: FlightStream<PutResult> | Promise<FlightStream<PutResult>>;
      if (putCommand(command) && this.handlers.doPut !== undefined) response = this.handlers.doPut(context, command, input);
      else if (this.core.doPut !== undefined) response = this.core.doPut(context, input);
      else throw unimplemented("DoPut");
      const stream = await awaitWithSignal(response, context.signal);
      return (async function* () {
        try {
          yield* iterateWithSignal(stream, context.signal);
        } finally {
          await release();
        }
      })();
    } catch (error) {
      await release();
      throw error;
    }
  }

  doExchange(context: FlightCallContext, messages: AsyncIterable<FlightData>) {
    if (this.core.doExchange === undefined) throw unimplemented("DoExchange");
    return this.core.doExchange(context, messages);
  }

  doAction(context: FlightCallContext, action: Action) {
    const sqlAction = decodeAction(action);
    if (sqlAction !== undefined && this.handlers.doAction !== undefined) return this.handlers.doAction(context, sqlAction);
    if (action.type === "CloseSession") {
      const fallback = closeSessionNotCloseable(action);
      if (this.core.doAction === undefined) return [fallback];
      return closeSessionFallback(() => this.core.doAction!(context, action), fallback);
    }
    if (this.core.doAction !== undefined) return this.core.doAction(context, action);
    throw unimplemented("DoAction");
  }

  listActions(context: FlightCallContext) {
    if (this.handlers.listActions !== undefined) return this.handlers.listActions(context);
    if (this.core.listActions !== undefined) return this.core.listActions(context);
    throw unimplemented("ListActions");
  }
}

export function flightSqlActionResult<T>(messageName: string, codec: Codec<T>, value: T): Result {
  const fullName = messageName.startsWith("arrow.flight.protocol.sql.")
    ? messageName
    : `arrow.flight.protocol.sql.${messageName}`;
  return Result.create({ body: encodeAny(fullName, codec.encode(value)) });
}

export function flightSqlUpdateResult(recordCount: bigint): PutResult {
  return PutResult.create({ appMetadata: sql.DoPutUpdateResult.encode({ recordCount }) });
}

export function flightSqlPreparedStatementBindResult(preparedStatementHandle?: Uint8Array): PutResult {
  return PutResult.create({
    appMetadata: sql.DoPutPreparedStatementResult.encode(
      preparedStatementHandle === undefined ? {} : { preparedStatementHandle },
    ),
  });
}
export * from "./queries.js";
