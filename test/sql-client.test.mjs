import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  Action,
  ActionType,
  CancelFlightInfoRequest,
  CancelFlightInfoResult,
  CloseSessionResult,
  FlightData,
  FlightDescriptor,
  FlightDescriptor_DescriptorType,
  FlightEndpoint,
  FlightInfo,
  GetSessionOptionsResult,
  PutResult,
  Result,
  SetSessionOptionsRequest,
  SetSessionOptionsResult,
} from "../dist/index.js";
import * as sql from "../dist/generated/FlightSql_pb.js";
import { FlightSqlClient } from "../dist/sql/client.js";
import { anyTypeName, decodeAny, encodeAny } from "../dist/protocol/any.js";
import { collect, sampleBatches, sampleIpc } from "../support/helpers.mjs";

const endpoint = FlightEndpoint.create({ ticket: { ticket: Buffer.from("rows") } });
const info = FlightInfo.create({ endpoint: [endpoint] });

function typedResult(name, codec, value) {
  const fullName = name.startsWith("arrow.flight.protocol.sql.") ? name : `arrow.flight.protocol.sql.${name}`;
  return Result.create({ body: encodeAny(fullName, codec.encode(value)) });
}

function asyncValues(values) {
  return (async function* () { yield* values; })();
}

function createFakeFlight() {
  const fake = {
    infoCalls: [],
    schemaCalls: [],
    putCalls: [],
    actionCalls: [],
    batchPutCalls: [],
    mode: "ok",
    async getFlightInfo(descriptor, options) {
      const any = decodeAny(descriptor.cmd);
      const type = anyTypeName(any.typeUrl).split(".").at(-1);
      fake.infoCalls.push({ type, request: sql[type].decode(any.value), options });
      return info;
    },
    async getSchema(descriptor, options) {
      const any = decodeAny(descriptor.cmd);
      fake.schemaCalls.push({ type: anyTypeName(any.typeUrl), options });
      return { schema: sampleIpc };
    },
    async *doGetEndpointBatches(value, options) {
      fake.lastGet = { value, options };
      yield* sampleBatches;
    },
    doPut(options) {
      fake.putStream = { options, sent: undefined, cancelCount: 0 };
      const stream = fake.putStream;
      stream.end = (value) => { stream.sent = value; };
      stream.cancel = () => { stream.cancelCount += 1; };
      stream[Symbol.asyncIterator] = async function* () {
        if (fake.mode === "emptyPut") return;
        yield PutResult.create({ appMetadata: sql.DoPutUpdateResult.encode({ recordCount: 17n }) });
      };
      return stream;
    },
    async *doPutBatches(descriptor, batches, options) {
      fake.batchPutCalls.push({ descriptor, batches, options });
      for await (const _batch of batches) void _batch;
      if (fake.mode === "emptyBatchPut") return;
      const appMetadata = fake.mode === "bindHandle"
        ? sql.DoPutPreparedStatementResult.encode({ preparedStatementHandle: Uint8Array.of(9, 8) })
        : fake.mode === "bindNoHandle"
          ? sql.DoPutPreparedStatementResult.encode({})
          : sql.DoPutUpdateResult.encode({ recordCount: 23n });
      yield PutResult.create({ appMetadata });
    },
    doAction(action, options) {
      fake.actionCalls.push({ action, options });
      if (fake.mode === "emptyAction") return asyncValues([]);
      if (fake.mode === "wrongActionType" && action.type === "CreatePreparedStatement") {
        return asyncValues([typedResult("ActionBeginTransactionResult", sql.ActionBeginTransactionResult, { transactionId: Uint8Array.of(1) })]);
      }
      if (action.type === "CreatePreparedStatement" || action.type === "CreatePreparedSubstraitPlan") {
        return asyncValues([typedResult("ActionCreatePreparedStatementResult", sql.ActionCreatePreparedStatementResult, {
          preparedStatementHandle: Uint8Array.of(1, 2),
          datasetSchema: sampleIpc,
          parameterSchema: sampleIpc,
          isUpdate: false,
        })]);
      }
      if (action.type === "BeginTransaction") {
        return asyncValues([typedResult("ActionBeginTransactionResult", sql.ActionBeginTransactionResult, { transactionId: Uint8Array.of(3) })]);
      }
      if (action.type === "BeginSavepoint") {
        return asyncValues([typedResult("ActionBeginSavepointResult", sql.ActionBeginSavepointResult, { savepointId: Uint8Array.of(4) })]);
      }
      if (action.type === "CancelQuery") {
        return asyncValues([typedResult("ActionCancelQueryResult", sql.ActionCancelQueryResult, {})]);
      }
      if (action.type === "CancelFlightInfo") {
        return asyncValues([Result.create({ body: CancelFlightInfoResult.encode({}) })]);
      }
      if (action.type === "RenewFlightEndpoint") {
        return asyncValues([Result.create({ body: FlightEndpoint.encode(endpoint) })]);
      }
      if (action.type === "SetSessionOptions") {
        return asyncValues([Result.create({ body: SetSessionOptionsResult.encode({}) })]);
      }
      if (action.type === "GetSessionOptions") {
        return asyncValues([Result.create({ body: GetSessionOptionsResult.encode({}) })]);
      }
      if (action.type === "CloseSession") {
        return asyncValues([Result.create({ body: CloseSessionResult.encode({}) })]);
      }
      if (["EndTransaction", "EndSavepoint", "ClosePreparedStatement"].includes(action.type)) {
        return asyncValues([Result.create({ body: new Uint8Array() })]);
      }
      return asyncValues([]);
    },
    async *listActions(options) {
      fake.listActionsOptions = options;
      yield ActionType.create({ type: "CancelQuery", description: "cancel a query" });
    },
  };
  return fake;
}

describe("FlightSqlClient query and metadata operations", () => {
  it("encodes statements and Substrait plans, streams results, and reads schemas", async () => {
    const flight = createFakeFlight();
    const client = new FlightSqlClient(flight);
    const options = { callOptions: { deadline: new Date(Date.now() + 20_000) } };
    const transactionId = Uint8Array.of(5, 6);
    assert.equal(await client.execute("select 1", transactionId, options), info);
    assert.equal(flight.infoCalls.at(-1).type, "CommandStatementQuery");
    assert.equal(flight.infoCalls.at(-1).request.query, "select 1");
    assert.deepEqual(flight.infoCalls.at(-1).request.transactionId, transactionId);
    assert.equal(flight.infoCalls.at(-1).options, options);
    assert.equal((await collect(client.query("select 2"))).length, sampleBatches.length);
    assert.equal((await collect(client.querySubstrait(Uint8Array.of(1, 2), "1.0"))).length, sampleBatches.length);
    assert.equal(flight.infoCalls.at(-1).type, "CommandStatementSubstraitPlan");
    assert.equal(flight.infoCalls.at(-1).request.plan.version, "1.0");

    const querySchema = await client.getQuerySchema("select 3", transactionId);
    const substraitSchema = await client.getSubstraitSchema(Uint8Array.of(7), "v1");
    assert.equal(querySchema.fields[0].name, "id");
    assert.equal(substraitSchema.fields.length, querySchema.fields.length);
    assert.deepEqual(flight.schemaCalls.map((call) => call.type), [
      "arrow.flight.protocol.sql.CommandStatementQuery",
      "arrow.flight.protocol.sql.CommandStatementSubstraitPlan",
    ]);
  });

  it("covers SQL metadata commands and their batch convenience methods", async () => {
    const flight = createFakeFlight();
    const client = new FlightSqlClient(flight);
    const commands = [
      ["getCatalogs", [], "CommandGetCatalogs"],
      ["getDbSchemas", [{ catalog: "lake", dbSchemaFilterPattern: "prod%" }], "CommandGetDbSchemas"],
      ["getTables", [{ catalog: "lake", dbSchemaFilterPattern: "prod%", tableNameFilterPattern: "orders%", tableTypes: ["TABLE"], includeSchema: true }], "CommandGetTables"],
      ["getTables", [{}], "CommandGetTables"],
      ["getTableTypes", [], "CommandGetTableTypes"],
      ["getSqlInfo", [[1, 2]], "CommandGetSqlInfo"],
      ["getSqlInfo", [], "CommandGetSqlInfo"],
      ["getXdbcTypeInfo", [{ dataType: 4 }], "CommandGetXdbcTypeInfo"],
      ["getXdbcTypeInfo", [], "CommandGetXdbcTypeInfo"],
      ["getPrimaryKeys", [{ catalog: "lake", dbSchema: "public", table: "orders" }], "CommandGetPrimaryKeys"],
      ["getExportedKeys", [{ table: "orders" }], "CommandGetExportedKeys"],
      ["getImportedKeys", [{ table: "line_items" }], "CommandGetImportedKeys"],
      ["getCrossReference", [{ pkTable: "orders", fkTable: "line_items" }], "CommandGetCrossReference"],
    ];
    for (const [method, args, name] of commands) {
      await client[method](...args);
      assert.equal(flight.infoCalls.at(-1).type, name);
    }
    const batchMethods = [
      ["getCatalogsBatches", [], "CommandGetCatalogs"],
      ["getDbSchemasBatches", [{ catalog: "lake" }], "CommandGetDbSchemas"],
      ["getTablesBatches", [{ tableNameFilterPattern: "orders" }], "CommandGetTables"],
      ["getTablesBatches", [{ catalog: "lake", dbSchemaFilterPattern: "prod%", tableNameFilterPattern: "orders%", tableTypes: ["TABLE"], includeSchema: true }], "CommandGetTables"],
      ["getTableTypesBatches", [], "CommandGetTableTypes"],
      ["getSqlInfoBatches", [[1]], "CommandGetSqlInfo"],
      ["getSqlInfoBatches", [], "CommandGetSqlInfo"],
      ["getXdbcTypeInfoBatches", [{ dataType: 5 }], "CommandGetXdbcTypeInfo"],
      ["getXdbcTypeInfoBatches", [], "CommandGetXdbcTypeInfo"],
      ["getPrimaryKeysBatches", [{ table: "orders" }], "CommandGetPrimaryKeys"],
      ["getExportedKeysBatches", [{ table: "orders" }], "CommandGetExportedKeys"],
      ["getImportedKeysBatches", [{ table: "orders" }], "CommandGetImportedKeys"],
      ["getCrossReferenceBatches", [{ pkTable: "a", fkTable: "b" }], "CommandGetCrossReference"],
    ];
    for (const [method, args, name] of batchMethods) {
      assert.equal((await collect(client[method](...args))).length, sampleBatches.length);
      assert.equal(flight.infoCalls.at(-1).type, name);
    }
    assert.equal((await collect(client.queryBatches(FlightInfo.create({ endpoint: [] })))).length, 0);
  });

  it("executes updates and ingestion and returns server record counts", async () => {
    const flight = createFakeFlight();
    const client = new FlightSqlClient(flight);
    assert.equal(await client.executeUpdate("delete from t", Uint8Array.of(1)), 17n);
    assert.equal(await client.executeUpdate("delete from t"), 17n);
    assert.equal(flight.putStream.sent.flightDescriptor.type, FlightDescriptor_DescriptorType.CMD);
    assert.equal(anyTypeName(decodeAny(flight.putStream.sent.flightDescriptor.cmd).typeUrl), "arrow.flight.protocol.sql.CommandStatementUpdate");
    assert.equal(await client.executePreparedStatementUpdate(Uint8Array.of(2)), 17n);
    assert.equal(await client.executeIngest(sql.CommandStatementIngest.create({ table: "items" }), sampleBatches), 23n);
    const emptyFlight = createFakeFlight();
    emptyFlight.mode = "emptyPut";
    await assert.rejects(new FlightSqlClient(emptyFlight).executeUpdate("update t"), /closed DoPut/);
    emptyFlight.mode = "emptyBatchPut";
    await assert.rejects(new FlightSqlClient(emptyFlight).executeIngest(sql.CommandStatementIngest.create(), []), /closed DoPut/);
  });

  it("covers prepared statements, binding, schema defaults, and close paths", async () => {
    const flight = createFakeFlight();
    const client = new FlightSqlClient(flight);
    const prepared = await client.createPreparedStatement("select ?");
    assert.deepEqual(prepared.handle, Uint8Array.of(1, 2));
    assert.equal(prepared.isUpdate, false);
    assert.deepEqual(prepared.resultSchema, sampleIpc);
    assert.equal((await prepared.execute()).endpoint.length, 1);
    assert.equal((await collect(prepared.query())).length, sampleBatches.length);
    assert.equal((await prepared.getSchema()).fields[0].name, "id");

    flight.mode = "bindHandle";
    await prepared.bind(sampleBatches);
    assert.deepEqual(prepared.handle, Uint8Array.of(9, 8));
    assert.equal(flight.batchPutCalls.at(-1).options.schema.fields[0].name, "id");
    await prepared.bind(sampleBatches, { schema: sampleBatches[0].schema });
    assert.equal(await prepared.executeUpdate(), 17n);
    await prepared.close();

    const withoutParams = new (prepared.constructor)(client, sql.ActionCreatePreparedStatementResult.create({
      preparedStatementHandle: Uint8Array.of(4),
      parameterSchema: new Uint8Array(),
    }));
    flight.mode = "bindNoHandle";
    await withoutParams.bind(sampleBatches);
    assert.equal(flight.batchPutCalls.at(-1).options.schema, undefined);
    flight.mode = "emptyBatchPut";
    assert.equal(await client.bindPreparedStatement(Uint8Array.of(2), [], { schema: sampleBatches[0].schema }), undefined);

    const substrait = await client.createPreparedSubstraitPlan(Uint8Array.of(1), "v1", Uint8Array.of(2));
    assert.deepEqual(substrait.handle, Uint8Array.of(1, 2));
  });

  it("manages actions, transactions, savepoints, sessions, and options", async () => {
    const flight = createFakeFlight();
    const client = new FlightSqlClient(flight);
    assert.deepEqual(await client.beginTransaction(), Uint8Array.of(3));
    await client.commit(Uint8Array.of(3));
    await client.rollback(Uint8Array.of(3));
    assert.deepEqual(await client.beginSavepoint(Uint8Array.of(3), "sp"), Uint8Array.of(4));
    await client.endSavepoint(Uint8Array.of(4), sql.ActionEndSavepointRequest_EndSavepoint.END_SAVEPOINT_RELEASE);
    assert.equal((await client.cancelQuery(info)).result, 0);
    assert.equal((await client.cancelFlightInfo(info)).status, 0);
    assert.equal(Buffer.from((await client.renewFlightEndpoint(endpoint)).ticket.ticket).toString(), "rows");
    assert.deepEqual(Object.keys(await client.setSessionOptions({
      text: "on",
      enabled: true,
      count: 4n,
      ratio: 0.75,
      list: ["a", "b"],
      unset: undefined,
    })).sort(), ["$extensions", "errors"]);
    const encodedOptions = SetSessionOptionsRequest.decode(flight.actionCalls.at(-1).action.body);
    const choices = Object.fromEntries(Object.entries(encodedOptions.sessionOptions).map(([key, value]) => [key, value.optionValue?.case]));
    assert.deepEqual(choices, {
      text: "stringValue",
      enabled: "boolValue",
      count: "int64Value",
      ratio: "doubleValue",
      list: "stringListValue",
      unset: undefined,
    });
    assert.equal(SetSessionOptionsRequest.decode(flight.actionCalls.at(-1).action.body).sessionOptions.list.optionValue.value.values.length, 2);
    assert.ok((await client.getSessionOptions()).sessionOptions);
    assert.ok(await client.closeSession());
    assert.equal((await client.listActions())[0].type, "CancelQuery");
  });

  it("reports empty or mismatched action results", async () => {
    const flight = createFakeFlight();
    const client = new FlightSqlClient(flight);
    flight.mode = "emptyAction";
    await assert.rejects(client.beginTransaction(), /did not return arrow.flight.protocol.sql.ActionBeginTransactionResult/);
    await assert.rejects(client.cancelFlightInfo(info), /did not return CancelFlightInfoResult/);
    flight.mode = "wrongActionType";
    await assert.rejects(client.createPreparedStatement("select 1"), /Expected arrow.flight.protocol.sql.ActionCreatePreparedStatementResult/);
  });

  it("reports a failure after a DoPut result", async () => {
    const flight = createFakeFlight();
    flight.doPut = () => ({
      end() {},
      async *[Symbol.asyncIterator]() {
        yield PutResult.create({ appMetadata: sql.DoPutUpdateResult.encode({ recordCount: 1n }) });
        throw new Error("late failure");
      },
    });
    flight.doPutBatches = async function* () {
      yield PutResult.create({ appMetadata: sql.DoPutUpdateResult.encode({ recordCount: 1n }) });
      throw new Error("late failure");
    };
    const client = new FlightSqlClient(flight);
    await assert.rejects(client.executeUpdate("update t"), /late failure/);
    await assert.rejects(client.executeIngest(sql.CommandStatementIngest.create(), sampleBatches), /late failure/);
  });
});

