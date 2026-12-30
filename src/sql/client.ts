import { Table, type RecordBatch, type Schema } from "arrow-typescript";
import type { FlightBatchOptions, FlightBatchReadOptions, FlightCallOptions } from "../flight/client.js";
import { FlightClient, commandDescriptor } from "../flight/client.js";
import { decodeAny, encodeAny, anyTypeName } from "../protocol/any.js";
import {
  Action,
  ActionType,
  CancelFlightInfoRequest,
  CancelFlightInfoResult,
  CloseSessionRequest,
  CloseSessionResult,
  FlightData,
  FlightDescriptor,
  FlightEndpoint,
  FlightInfo,
  GetSessionOptionsRequest,
  GetSessionOptionsResult,
  PutResult,
  RenewFlightEndpointRequest,
  Result,
  SessionOptionValue,
  SetSessionOptionsRequest,
  SetSessionOptionsResult,
  type SessionOptionValueOptionValueChoice,
} from "../generated/Flight_pb.js";
import * as sql from "../generated/FlightSql_pb.js";
import { flightSchemaFromIpc } from "../flight/ipc.js";
import { openQueryStream, type FlightSqlQueryStream } from "./query-stream.js";

export type { FlightSqlQueryStream } from "./query-stream.js";

type MessageCodec<T> = {
  encode(value: T): Uint8Array;
  decode(bytes: Uint8Array): T;
};

function command<T>(name: string, codec: MessageCodec<T>, request: T): FlightDescriptor {
  return commandDescriptor(encodeAny(`arrow.flight.protocol.sql.${name}`, codec.encode(request)));
}

function sqlAction<T>(actionType: string, name: string, codec: MessageCodec<T>, request: T): Action {
  return Action.create({
    type: actionType,
    body: encodeAny(`arrow.flight.protocol.sql.${name}`, codec.encode(request)),
  });
}

function rawAction<T>(actionType: string, codec: MessageCodec<T>, request: T): Action {
  return Action.create({ type: actionType, body: codec.encode(request) });
}

async function firstResult<T>(
  results: AsyncIterable<Result>,
  codec: MessageCodec<T>,
  expectedName: string,
): Promise<T> {
  let result: Result | undefined;
  for await (const value of results) result ??= value;
  if (result === undefined) throw new Error(`Flight SQL did not return ${expectedName}.`);
  const any = decodeAny(result.body);
  const actualName = anyTypeName(any.typeUrl);
  if (actualName !== expectedName) {
    throw new Error(`Expected ${expectedName} from Flight SQL, received ${actualName}.`);
  }
  return codec.decode(any.value);
}

async function firstRawResult<T>(results: AsyncIterable<Result>, codec: MessageCodec<T>, expectedName: string): Promise<T> {
  let result: Result | undefined;
  for await (const value of results) result ??= value;
  if (result === undefined) throw new Error(`Flight did not return ${expectedName}.`);
  return codec.decode(result.body);
}

async function* putCommand(
  client: FlightClient,
  descriptor: FlightDescriptor,
  options: FlightCallOptions,
): AsyncGenerator<PutResult, void, unknown> {
  const stream = client.doPut(options);
  const first = FlightData.create({
    flightDescriptor: descriptor,
    dataHeader: new Uint8Array(0),
    appMetadata: new Uint8Array(0),
    dataBody: new Uint8Array(0),
  });
  stream.end(first);
  yield* stream;
}

async function firstOptionalPutResult(results: AsyncIterable<PutResult>): Promise<PutResult | undefined> {
  let first: PutResult | undefined;
  for await (const result of results) first ??= result;
  return first;
}

async function firstPutResult(results: AsyncIterable<PutResult>): Promise<PutResult> {
  const result = await firstOptionalPutResult(results);
  if (result === undefined) throw new Error("Flight SQL closed DoPut without returning a result.");
  return result;
}

export interface GetDbSchemasOptions {
  readonly catalog?: string;
  readonly dbSchemaFilterPattern?: string;
}

export interface GetTablesOptions {
  readonly catalog?: string;
  readonly dbSchemaFilterPattern?: string;
  readonly tableNameFilterPattern?: string;
  readonly tableTypes?: readonly string[];
  readonly includeSchema?: boolean;
}

export interface GetXdbcTypeInfoOptions {
  readonly dataType?: number;
}

export interface GetTableKeysOptions {
  readonly catalog?: string;
  readonly dbSchema?: string;
  readonly table: string;
}

export interface GetCrossReferenceOptions {
  readonly pkCatalog?: string;
  readonly pkDbSchema?: string;
  readonly pkTable: string;
  readonly fkCatalog?: string;
  readonly fkDbSchema?: string;
  readonly fkTable: string;
}

export type FlightSessionOption = string | boolean | bigint | number | readonly string[] | undefined;

function sessionOption(value: FlightSessionOption): SessionOptionValue {
  let optionValue: SessionOptionValueOptionValueChoice | undefined;
  if (typeof value === "string") optionValue = { case: "stringValue", value };
  else if (typeof value === "boolean") optionValue = { case: "boolValue", value };
  else if (typeof value === "bigint") optionValue = { case: "int64Value", value };
  else if (typeof value === "number") optionValue = { case: "doubleValue", value };
  else if (Array.isArray(value)) {
    optionValue = { case: "stringListValue", value: { values: [...value] } };
  }
  return SessionOptionValue.create(optionValue === undefined ? {} : { optionValue });
}

export class FlightSqlClient {
  readonly flight: FlightClient;

  constructor(client: FlightClient) {
    this.flight = client;
  }

  private flightInfo<T>(name: string, codec: MessageCodec<T>, request: T, options: FlightCallOptions): Promise<FlightInfo> {
    return this.flight.getFlightInfo(command(name, codec, request), options);
  }

  private schema<T>(name: string, codec: MessageCodec<T>, request: T, options: FlightCallOptions) {
    return this.flight.getSchema(command(name, codec, request), options);
  }

  async getMetadataSchema<T>(name: string, codec: MessageCodec<T>, request: T, options: FlightCallOptions = {}): Promise<Schema> {
    const result = await this.schema(name, codec, request, options);
    return flightSchemaFromIpc(result.schema, options.ipcLimits);
  }

  async *queryBatches(info: FlightInfo, options: FlightBatchReadOptions = {}): AsyncGenerator<RecordBatch, void, unknown> {
    for (const endpoint of info.endpoint) {
      for await (const batch of this.flight.doGetEndpointBatches(endpoint, options)) yield batch;
    }
  }

  async *metadataBatches<T>(
    name: string,
    codec: MessageCodec<T>,
    request: T,
    options: FlightCallOptions = {},
  ): AsyncGenerator<RecordBatch, void, unknown> {
    const info = await this.flightInfo(name, codec, request, options);
    yield* this.queryBatches(info, options);
  }

  execute(query: string, transactionId?: Uint8Array, options: FlightCallOptions = {}): Promise<FlightInfo> {
    const request = sql.CommandStatementQuery.create({
      query,
      ...(transactionId === undefined ? {} : { transactionId }),
    });
    return this.flightInfo("CommandStatementQuery", sql.CommandStatementQuery, request, options);
  }

  async *query(query: string, transactionId?: Uint8Array, options: FlightCallOptions = {}): AsyncGenerator<RecordBatch, void, unknown> {
    const info = await this.execute(query, transactionId, options);
    yield* this.queryBatches(info, options);
  }

  /** Discover a typed result immediately and fetch its batches on demand. */
  queryStream(query: string, transactionId?: Uint8Array, options: FlightCallOptions = {}): Promise<FlightSqlQueryStream> {
    return openQueryStream(this, query, transactionId, options);
  }

  /** Collect every endpoint into one typed table, including schema-only results. */
  async queryTable(query: string, transactionId?: Uint8Array, options: FlightCallOptions = {}): Promise<Table> {
    const info = await this.execute(query, transactionId, options);
    const schema = info.schema.byteLength ? await flightSchemaFromIpc(info.schema, options.ipcLimits) : undefined;
    const batches: RecordBatch[] = [];
    const read = schema ? { ...options, expectedSchema: schema } : options;
    for await (const batch of this.queryBatches(info, read)) { batches.push(batch); }
    options.signal?.throwIfAborted();
    const layout = schema ?? batches[0]?.schema ?? await this.getQuerySchema(query, transactionId, options);
    return new Table(layout, batches);
  }

  async *querySubstrait(
    plan: Uint8Array,
    version: string,
    transactionId?: Uint8Array,
    options: FlightCallOptions = {},
  ): AsyncGenerator<RecordBatch, void, unknown> {
    const info = await this.executeSubstrait(plan, version, transactionId, options);
    yield* this.queryBatches(info, options);
  }

  executeSubstrait(plan: Uint8Array, version: string, transactionId?: Uint8Array, options: FlightCallOptions = {}): Promise<FlightInfo> {
    const request = sql.CommandStatementSubstraitPlan.create({
      plan: sql.SubstraitPlan.create({ plan, version }),
      ...(transactionId === undefined ? {} : { transactionId }),
    });
    return this.flightInfo("CommandStatementSubstraitPlan", sql.CommandStatementSubstraitPlan, request, options);
  }

  getQuerySchema(query: string, transactionId?: Uint8Array, options: FlightCallOptions = {}): Promise<Schema> {
    const request = sql.CommandStatementQuery.create({
      query,
      ...(transactionId === undefined ? {} : { transactionId }),
    });
    return this.getMetadataSchema("CommandStatementQuery", sql.CommandStatementQuery, request, options);
  }

  getSubstraitSchema(
    plan: Uint8Array,
    version: string,
    transactionId?: Uint8Array,
    options: FlightCallOptions = {},
  ): Promise<Schema> {
    const request = sql.CommandStatementSubstraitPlan.create({
      plan: sql.SubstraitPlan.create({ plan, version }),
      ...(transactionId === undefined ? {} : { transactionId }),
    });
    return this.getMetadataSchema("CommandStatementSubstraitPlan", sql.CommandStatementSubstraitPlan, request, options);
  }

  getCatalogs(options: FlightCallOptions = {}): Promise<FlightInfo> {
    return this.flightInfo("CommandGetCatalogs", sql.CommandGetCatalogs, sql.CommandGetCatalogs.create(), options);
  }

  getCatalogsBatches(options: FlightCallOptions = {}): AsyncIterable<RecordBatch> {
    return this.metadataBatches("CommandGetCatalogs", sql.CommandGetCatalogs, sql.CommandGetCatalogs.create(), options);
  }

  getDbSchemas(request: GetDbSchemasOptions = {}, options: FlightCallOptions = {}): Promise<FlightInfo> {
    const commandValue = sql.CommandGetDbSchemas.create({ ...request });
    return this.flightInfo("CommandGetDbSchemas", sql.CommandGetDbSchemas, commandValue, options);
  }

  getDbSchemasBatches(request: GetDbSchemasOptions = {}, options: FlightCallOptions = {}): AsyncIterable<RecordBatch> {
    const commandValue = sql.CommandGetDbSchemas.create({ ...request });
    return this.metadataBatches("CommandGetDbSchemas", sql.CommandGetDbSchemas, commandValue, options);
  }

  getTables(request: GetTablesOptions = {}, options: FlightCallOptions = {}): Promise<FlightInfo> {
    const commandValue = sql.CommandGetTables.create({
      ...(request.catalog === undefined ? {} : { catalog: request.catalog }),
      ...(request.dbSchemaFilterPattern === undefined ? {} : { dbSchemaFilterPattern: request.dbSchemaFilterPattern }),
      ...(request.tableNameFilterPattern === undefined ? {} : { tableNameFilterPattern: request.tableNameFilterPattern }),
      tableTypes: [...(request.tableTypes ?? [])],
      includeSchema: request.includeSchema ?? false,
    });
    return this.flightInfo("CommandGetTables", sql.CommandGetTables, commandValue, options);
  }

  getTablesBatches(request: GetTablesOptions = {}, options: FlightCallOptions = {}): AsyncIterable<RecordBatch> {
    const commandValue = sql.CommandGetTables.create({
      ...(request.catalog === undefined ? {} : { catalog: request.catalog }),
      ...(request.dbSchemaFilterPattern === undefined ? {} : { dbSchemaFilterPattern: request.dbSchemaFilterPattern }),
      ...(request.tableNameFilterPattern === undefined ? {} : { tableNameFilterPattern: request.tableNameFilterPattern }),
      tableTypes: [...(request.tableTypes ?? [])],
      includeSchema: request.includeSchema ?? false,
    });
    return this.metadataBatches("CommandGetTables", sql.CommandGetTables, commandValue, options);
  }

  getTableTypes(options: FlightCallOptions = {}): Promise<FlightInfo> {
    return this.flightInfo("CommandGetTableTypes", sql.CommandGetTableTypes, sql.CommandGetTableTypes.create(), options);
  }

  getTableTypesBatches(options: FlightCallOptions = {}): AsyncIterable<RecordBatch> {
    return this.metadataBatches("CommandGetTableTypes", sql.CommandGetTableTypes, sql.CommandGetTableTypes.create(), options);
  }

  getSqlInfo(info: readonly number[] = [], options: FlightCallOptions = {}): Promise<FlightInfo> {
    const request = sql.CommandGetSqlInfo.create({ info: [...info] });
    return this.flightInfo("CommandGetSqlInfo", sql.CommandGetSqlInfo, request, options);
  }

  getSqlInfoBatches(info: readonly number[] = [], options: FlightCallOptions = {}): AsyncIterable<RecordBatch> {
    const request = sql.CommandGetSqlInfo.create({ info: [...info] });
    return this.metadataBatches("CommandGetSqlInfo", sql.CommandGetSqlInfo, request, options);
  }

  getXdbcTypeInfo(request: GetXdbcTypeInfoOptions = {}, options: FlightCallOptions = {}): Promise<FlightInfo> {
    const commandValue = sql.CommandGetXdbcTypeInfo.create({
      ...(request.dataType === undefined ? {} : { dataType: request.dataType }),
    });
    return this.flightInfo("CommandGetXdbcTypeInfo", sql.CommandGetXdbcTypeInfo, commandValue, options);
  }

  getXdbcTypeInfoBatches(request: GetXdbcTypeInfoOptions = {}, options: FlightCallOptions = {}): AsyncIterable<RecordBatch> {
    const commandValue = sql.CommandGetXdbcTypeInfo.create({
      ...(request.dataType === undefined ? {} : { dataType: request.dataType }),
    });
    return this.metadataBatches("CommandGetXdbcTypeInfo", sql.CommandGetXdbcTypeInfo, commandValue, options);
  }

  getPrimaryKeys(request: GetTableKeysOptions, options: FlightCallOptions = {}): Promise<FlightInfo> {
    const commandValue = sql.CommandGetPrimaryKeys.create({
      ...(request.catalog === undefined ? {} : { catalog: request.catalog }),
      ...(request.dbSchema === undefined ? {} : { dbSchema: request.dbSchema }),
      table: request.table,
    });
    return this.flightInfo("CommandGetPrimaryKeys", sql.CommandGetPrimaryKeys, commandValue, options);
  }

  getPrimaryKeysBatches(request: GetTableKeysOptions, options: FlightCallOptions = {}): AsyncIterable<RecordBatch> {
    const commandValue = sql.CommandGetPrimaryKeys.create({
      ...(request.catalog === undefined ? {} : { catalog: request.catalog }),
      ...(request.dbSchema === undefined ? {} : { dbSchema: request.dbSchema }),
      table: request.table,
    });
    return this.metadataBatches("CommandGetPrimaryKeys", sql.CommandGetPrimaryKeys, commandValue, options);
  }

  getExportedKeys(request: GetTableKeysOptions, options: FlightCallOptions = {}): Promise<FlightInfo> {
    const commandValue = sql.CommandGetExportedKeys.create({
      ...(request.catalog === undefined ? {} : { catalog: request.catalog }),
      ...(request.dbSchema === undefined ? {} : { dbSchema: request.dbSchema }),
      table: request.table,
    });
    return this.flightInfo("CommandGetExportedKeys", sql.CommandGetExportedKeys, commandValue, options);
  }

  getExportedKeysBatches(request: GetTableKeysOptions, options: FlightCallOptions = {}): AsyncIterable<RecordBatch> {
    const commandValue = sql.CommandGetExportedKeys.create({
      ...(request.catalog === undefined ? {} : { catalog: request.catalog }),
      ...(request.dbSchema === undefined ? {} : { dbSchema: request.dbSchema }),
      table: request.table,
    });
    return this.metadataBatches("CommandGetExportedKeys", sql.CommandGetExportedKeys, commandValue, options);
  }

  getImportedKeys(request: GetTableKeysOptions, options: FlightCallOptions = {}): Promise<FlightInfo> {
    const commandValue = sql.CommandGetImportedKeys.create({
      ...(request.catalog === undefined ? {} : { catalog: request.catalog }),
      ...(request.dbSchema === undefined ? {} : { dbSchema: request.dbSchema }),
      table: request.table,
    });
    return this.flightInfo("CommandGetImportedKeys", sql.CommandGetImportedKeys, commandValue, options);
  }

  getImportedKeysBatches(request: GetTableKeysOptions, options: FlightCallOptions = {}): AsyncIterable<RecordBatch> {
    const commandValue = sql.CommandGetImportedKeys.create({
      ...(request.catalog === undefined ? {} : { catalog: request.catalog }),
      ...(request.dbSchema === undefined ? {} : { dbSchema: request.dbSchema }),
      table: request.table,
    });
    return this.metadataBatches("CommandGetImportedKeys", sql.CommandGetImportedKeys, commandValue, options);
  }

  getCrossReference(request: GetCrossReferenceOptions, options: FlightCallOptions = {}): Promise<FlightInfo> {
    const commandValue = sql.CommandGetCrossReference.create({ ...request });
    return this.flightInfo("CommandGetCrossReference", sql.CommandGetCrossReference, commandValue, options);
  }

  getCrossReferenceBatches(request: GetCrossReferenceOptions, options: FlightCallOptions = {}): AsyncIterable<RecordBatch> {
    const commandValue = sql.CommandGetCrossReference.create({ ...request });
    return this.metadataBatches("CommandGetCrossReference", sql.CommandGetCrossReference, commandValue, options);
  }

  async executeUpdate(query: string, transactionId?: Uint8Array, options: FlightCallOptions = {}): Promise<bigint> {
    const request = sql.CommandStatementUpdate.create({ query, ...(transactionId === undefined ? {} : { transactionId }) });
    const descriptor = command("CommandStatementUpdate", sql.CommandStatementUpdate, request);
    const result = await firstPutResult(putCommand(this.flight, descriptor, options));
    return sql.DoPutUpdateResult.decode(result.appMetadata).recordCount;
  }

  async executePreparedStatementUpdate(handle: Uint8Array, options: FlightCallOptions = {}): Promise<bigint> {
    const request = sql.CommandPreparedStatementUpdate.create({ preparedStatementHandle: handle });
    const descriptor = command("CommandPreparedStatementUpdate", sql.CommandPreparedStatementUpdate, request);
    const result = await firstPutResult(putCommand(this.flight, descriptor, options));
    return sql.DoPutUpdateResult.decode(result.appMetadata).recordCount;
  }

  async executeIngest(
    request: sql.CommandStatementIngest,
    batches: AsyncIterable<RecordBatch> | Iterable<RecordBatch>,
    options: FlightBatchOptions = {},
  ): Promise<bigint> {
    const descriptor = command("CommandStatementIngest", sql.CommandStatementIngest, request);
    const result = await firstPutResult(this.flight.doPutBatches(descriptor, batches, options));
    return sql.DoPutUpdateResult.decode(result.appMetadata).recordCount;
  }

  async createPreparedStatement(
    query: string,
    transactionId?: Uint8Array,
    options: FlightCallOptions = {},
  ): Promise<FlightSqlPreparedStatement> {
    const request = sql.ActionCreatePreparedStatementRequest.create({
      query,
      ...(transactionId === undefined ? {} : { transactionId }),
    });
    const result = await firstResult(
      this.flight.doAction(sqlAction("CreatePreparedStatement", "ActionCreatePreparedStatementRequest", sql.ActionCreatePreparedStatementRequest, request), options),
      sql.ActionCreatePreparedStatementResult,
      "arrow.flight.protocol.sql.ActionCreatePreparedStatementResult",
    );
    return new FlightSqlPreparedStatement(this, result);
  }

  async createPreparedSubstraitPlan(
    plan: Uint8Array,
    version: string,
    transactionId?: Uint8Array,
    options: FlightCallOptions = {},
  ): Promise<FlightSqlPreparedStatement> {
    const request = sql.ActionCreatePreparedSubstraitPlanRequest.create({
      plan: sql.SubstraitPlan.create({ plan, version }),
      ...(transactionId === undefined ? {} : { transactionId }),
    });
    const result = await firstResult(
      this.flight.doAction(sqlAction("CreatePreparedSubstraitPlan", "ActionCreatePreparedSubstraitPlanRequest", sql.ActionCreatePreparedSubstraitPlanRequest, request), options),
      sql.ActionCreatePreparedStatementResult,
      "arrow.flight.protocol.sql.ActionCreatePreparedStatementResult",
    );
    return new FlightSqlPreparedStatement(this, result);
  }

  async beginTransaction(options: FlightCallOptions = {}): Promise<Uint8Array> {
    const result = await firstResult(
      this.flight.doAction(sqlAction("BeginTransaction", "ActionBeginTransactionRequest", sql.ActionBeginTransactionRequest, sql.ActionBeginTransactionRequest.create()), options),
      sql.ActionBeginTransactionResult,
      "arrow.flight.protocol.sql.ActionBeginTransactionResult",
    );
    return result.transactionId;
  }

  async endTransaction(transactionId: Uint8Array, action: sql.ActionEndTransactionRequest_EndTransaction, options: FlightCallOptions = {}): Promise<void> {
    const request = sql.ActionEndTransactionRequest.create({ transactionId, action });
    await drain(this.flight.doAction(sqlAction("EndTransaction", "ActionEndTransactionRequest", sql.ActionEndTransactionRequest, request), options));
  }

  commit(transactionId: Uint8Array, options: FlightCallOptions = {}): Promise<void> {
    return this.endTransaction(transactionId, sql.ActionEndTransactionRequest_EndTransaction.END_TRANSACTION_COMMIT, options);
  }

  rollback(transactionId: Uint8Array, options: FlightCallOptions = {}): Promise<void> {
    return this.endTransaction(transactionId, sql.ActionEndTransactionRequest_EndTransaction.END_TRANSACTION_ROLLBACK, options);
  }

  async beginSavepoint(transactionId: Uint8Array, name: string, options: FlightCallOptions = {}): Promise<Uint8Array> {
    const request = sql.ActionBeginSavepointRequest.create({ transactionId, name });
    const result = await firstResult(
      this.flight.doAction(sqlAction("BeginSavepoint", "ActionBeginSavepointRequest", sql.ActionBeginSavepointRequest, request), options),
      sql.ActionBeginSavepointResult,
      "arrow.flight.protocol.sql.ActionBeginSavepointResult",
    );
    return result.savepointId;
  }

  async endSavepoint(
    savepointId: Uint8Array,
    action: sql.ActionEndSavepointRequest_EndSavepoint,
    options: FlightCallOptions = {},
  ): Promise<void> {
    const request = sql.ActionEndSavepointRequest.create({ savepointId, action });
    await drain(this.flight.doAction(sqlAction("EndSavepoint", "ActionEndSavepointRequest", sql.ActionEndSavepointRequest, request), options));
  }

  async cancelFlightInfo(info: FlightInfo, options: FlightCallOptions = {}): Promise<CancelFlightInfoResult> {
    const request = CancelFlightInfoRequest.create({ info });
    return firstRawResult(
      this.flight.doAction(rawAction("CancelFlightInfo", CancelFlightInfoRequest, request), options),
      CancelFlightInfoResult,
      "CancelFlightInfoResult",
    );
  }

  async renewFlightEndpoint(endpoint: FlightEndpoint, options: FlightCallOptions = {}): Promise<FlightEndpoint> {
    const request = RenewFlightEndpointRequest.create({ endpoint });
    return firstRawResult(
      this.flight.doAction(rawAction("RenewFlightEndpoint", RenewFlightEndpointRequest, request), options),
      FlightEndpoint,
      "FlightEndpoint",
    );
  }

  async cancelQuery(info: FlightInfo, options: FlightCallOptions = {}): Promise<sql.ActionCancelQueryResult> {
    const request = sql.ActionCancelQueryRequest.create({ info: FlightInfo.encode(info) });
    return firstResult(
      this.flight.doAction(sqlAction("CancelQuery", "ActionCancelQueryRequest", sql.ActionCancelQueryRequest, request), options),
      sql.ActionCancelQueryResult,
      "arrow.flight.protocol.sql.ActionCancelQueryResult",
    );
  }

  async setSessionOptions(optionsMap: Readonly<Record<string, FlightSessionOption>>, options: FlightCallOptions = {}): Promise<SetSessionOptionsResult> {
    const sessionOptions = Object.fromEntries(Object.entries(optionsMap).map(([key, value]) => [key, sessionOption(value)]));
    const request = SetSessionOptionsRequest.create({ sessionOptions });
    return firstRawResult(
      this.flight.doAction(rawAction("SetSessionOptions", SetSessionOptionsRequest, request), options),
      SetSessionOptionsResult,
      "SetSessionOptionsResult",
    );
  }

  async getSessionOptions(options: FlightCallOptions = {}): Promise<GetSessionOptionsResult> {
    return firstRawResult(
      this.flight.doAction(rawAction("GetSessionOptions", GetSessionOptionsRequest, GetSessionOptionsRequest.create()), options),
      GetSessionOptionsResult,
      "GetSessionOptionsResult",
    );
  }

  async closeSession(options: FlightCallOptions = {}): Promise<CloseSessionResult> {
    return firstRawResult(
      this.flight.doAction(rawAction("CloseSession", CloseSessionRequest, CloseSessionRequest.create()), options),
      CloseSessionResult,
      "CloseSessionResult",
    );
  }

  async listActions(options: FlightCallOptions = {}): Promise<ActionType[]> {
    const actions: ActionType[] = [];
    for await (const action of this.flight.listActions(options)) actions.push(action);
    return actions;
  }

  async bindPreparedStatement(
    handle: Uint8Array,
    batches: AsyncIterable<RecordBatch> | Iterable<RecordBatch>,
    options: FlightBatchOptions = {},
  ): Promise<sql.DoPutPreparedStatementResult | undefined> {
    const request = sql.CommandPreparedStatementQuery.create({ preparedStatementHandle: handle });
    const descriptor = command("CommandPreparedStatementQuery", sql.CommandPreparedStatementQuery, request);
    const result = await firstOptionalPutResult(this.flight.doPutBatches(descriptor, batches, options));
    return result === undefined || result.appMetadata.byteLength === 0
      ? undefined
      : sql.DoPutPreparedStatementResult.decode(result.appMetadata);
  }

  getPreparedStatementInfo(handle: Uint8Array, options: FlightCallOptions = {}): Promise<FlightInfo> {
    const request = sql.CommandPreparedStatementQuery.create({ preparedStatementHandle: handle });
    return this.flightInfo("CommandPreparedStatementQuery", sql.CommandPreparedStatementQuery, request, options);
  }

  async getPreparedStatementSchema(handle: Uint8Array, options: FlightCallOptions = {}): Promise<Schema> {
    const request = sql.CommandPreparedStatementQuery.create({ preparedStatementHandle: handle });
    const result = await this.schema("CommandPreparedStatementQuery", sql.CommandPreparedStatementQuery, request, options);
    return flightSchemaFromIpc(result.schema, options.ipcLimits);
  }

  async closePreparedStatement(handle: Uint8Array, options: FlightCallOptions = {}): Promise<void> {
    const request = sql.ActionClosePreparedStatementRequest.create({ preparedStatementHandle: handle });
    await drain(this.flight.doAction(sqlAction("ClosePreparedStatement", "ActionClosePreparedStatementRequest", sql.ActionClosePreparedStatementRequest, request), options));
  }
}

export class FlightSqlPreparedStatement {
  private handleValue: Uint8Array;
  readonly resultSchema: Uint8Array;
  readonly parameterSchema: Uint8Array;
  readonly isUpdate: boolean | undefined;
  private readonly client: FlightSqlClient;

  constructor(client: FlightSqlClient, result: sql.ActionCreatePreparedStatementResult) {
    this.client = client;
    this.handleValue = result.preparedStatementHandle;
    this.resultSchema = result.datasetSchema;
    this.parameterSchema = result.parameterSchema;
    this.isUpdate = result.isUpdate;
  }

  get handle(): Uint8Array {
    return this.handleValue;
  }

  execute(options: FlightCallOptions = {}): Promise<FlightInfo> {
    return this.client.getPreparedStatementInfo(this.handleValue, options);
  }

  async *query(options: FlightCallOptions = {}): AsyncGenerator<RecordBatch, void, unknown> {
    const info = await this.execute(options);
    yield* this.client.queryBatches(info, options);
  }

  getSchema(options: FlightCallOptions = {}): Promise<Schema> {
    return this.client.getPreparedStatementSchema(this.handleValue, options);
  }

  async bind(batches: AsyncIterable<RecordBatch> | Iterable<RecordBatch>, options: FlightBatchOptions = {}): Promise<void> {
    const schema = options.schema ?? (this.parameterSchema.byteLength === 0
      ? undefined
      : await flightSchemaFromIpc(this.parameterSchema, options.ipcLimits));
    const result = await this.client.bindPreparedStatement(this.handleValue, batches, {
      ...options,
      ...(schema === undefined ? {} : { schema }),
    });
    if (result !== undefined && sql.DoPutPreparedStatementResult.hasPreparedStatementHandle(result)) {
      this.handleValue = result.preparedStatementHandle!;
    }
  }

  executeUpdate(options: FlightCallOptions = {}): Promise<bigint> {
    return this.client.executePreparedStatementUpdate(this.handleValue, options);
  }

  /** Calls `close()` at the end of an `await using` scope. */
  [Symbol.asyncDispose](): Promise<void> {
    return this.close();
  }

  close(options: FlightCallOptions = {}): Promise<void> {
    return this.client.closePreparedStatement(this.handleValue, options);
  }
}

async function drain(stream: AsyncIterable<unknown>): Promise<void> {
  for await (const _value of stream) {
    void _value;
  }
}
