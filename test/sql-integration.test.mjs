import assert from "node:assert/strict";
import { it } from "node:test";
import { Metadata, status } from "@grpc/grpc-js";
import { tableFromArrays } from "arrow-typescript";
import {
  decodeFlightBatches,
  encodeFlightBatches,
  FlightClient,
  FlightEndpoint,
  FlightInfo,
  FlightServer,
  FlightSqlClient,
  FlightSqlProtocol as sql,
  FlightSqlService,
  GetSessionOptionsResult,
  flightSchemaToIpc,
  flightSqlActionResult,
  flightSqlPreparedStatementBindResult,
  flightSqlUpdateResult,
  Result,
  SchemaResult,
  SetSessionOptionsResult,
  pathDescriptor,
  ticket,
} from "../dist/index.js";
import { collect } from "../support/helpers.mjs";

it("passes response metadata for unary calls, streams, and sessions", async () => {
  const server = new FlightServer({
    getFlightInfo(context) {
      const metadata = new Metadata();
      metadata.set("x-response", "unary");
      context.sendMetadata(metadata);
      return FlightInfo.create({});
    },
    listActions(context) {
      const metadata = new Metadata();
      metadata.set("x-response", "stream");
      context.sendMetadata(metadata);
      return [];
    },
    doAction(context, action) {
      if (action.type === "SetSessionOptions") {
        const metadata = new Metadata();
        metadata.set("set-cookie", "arrow_flight_session_id=example; Path=/; HttpOnly");
        context.sendMetadata(metadata);
        return [Result.create({ body: SetSessionOptionsResult.encode({}) })];
      }
      assert.equal(context.metadata.get("cookie")[0], "arrow_flight_session_id=example");
      return [Result.create({ body: GetSessionOptionsResult.encode({}) })];
    },
  });
  const port = await server.start("127.0.0.1:0");
  const flight = new FlightClient(`127.0.0.1:${port}`);
  const client = new FlightSqlClient(flight);
  try {
    const unary = new Metadata();
    await flight.getFlightInfo(pathDescriptor("test"), { responseMetadata: unary });
    assert.deepEqual(unary.get("x-response"), ["unary"]);
    const stream = new Metadata();
    await client.listActions({ responseMetadata: stream });
    assert.deepEqual(stream.get("x-response"), ["stream"]);
    const response = new Metadata();
    await client.setSessionOptions({ catalog: "main" }, { responseMetadata: response });
    const cookie = response.get("set-cookie")[0];
    assert.equal(cookie, "arrow_flight_session_id=example; Path=/; HttpOnly");
    const request = new Metadata();
    request.set("cookie", cookie.split(";")[0]);
    await client.getSessionOptions({ metadata: request });
  } finally {
    flight.close();
    await server.close();
  }
});

it("reports failures after SQL action results", { timeout: 3000 }, async () => {
  const server = new FlightServer({
    async *doAction(_context, action) {
      if (action.type === "BeginTransaction") {
        yield flightSqlActionResult("ActionBeginTransactionResult", sql.ActionBeginTransactionResult, {
          transactionId: Buffer.from("unconfirmed"),
        });
      } else yield Result.create({ body: new Uint8Array() });
      await new Promise((resolve) => setTimeout(resolve, 20));
      throw Object.assign(new Error("late failure"), { code: status.INTERNAL });
    },
  });
  const port = await server.start("127.0.0.1:0");
  const flight = new FlightClient(`127.0.0.1:${port}`);
  const client = new FlightSqlClient(flight);
  try {
    await assert.rejects(client.beginTransaction(), (error) => error.code === status.INTERNAL);
    await assert.rejects(client.getSessionOptions(), (error) => error.code === status.INTERNAL);
  } finally {
    flight.close();
    await server.close();
  }
});

it("runs queries, updates, and prepared statements over Flight SQL", { timeout: 5000 }, async () => {
  const table = tableFromArrays({ id: new Int32Array([1, 2]) });
  const schema = flightSchemaToIpc(table.schema);
  const info = FlightInfo.create({
    schema,
    endpoint: [FlightEndpoint.create({ ticket: ticket("rows") })],
    totalRecords: 2n,
  });
  const commands = [];
  const service = new FlightSqlService({
    getFlightInfo(_context, command) {
      commands.push(command.type);
      return info;
    },
    getSchema() { return SchemaResult.create({ schema }); },
    doGet() { return encodeFlightBatches(table.batches); },
    async *doPut(_context, command, messages) {
      commands.push(command.type);
      if (command.type === "CommandPreparedStatementQuery" || command.type === "CommandStatementIngest") {
        let rows = 0;
        for await (const batch of decodeFlightBatches(messages)) rows += batch.numRows;
        if (command.type === "CommandPreparedStatementQuery") {
          assert.equal(rows, 2);
          yield flightSqlPreparedStatementBindResult(Buffer.from("bound"));
        } else yield flightSqlUpdateResult(BigInt(rows));
      } else {
        for await (const _message of messages) void _message;
        yield flightSqlUpdateResult(3n);
      }
    },
    doAction(_context, action) {
      if (action.type === "CreatePreparedStatement") {
        return [flightSqlActionResult("ActionCreatePreparedStatementResult", sql.ActionCreatePreparedStatementResult, {
          preparedStatementHandle: Buffer.from("initial"), parameterSchema: schema, datasetSchema: schema,
        })];
      }
      assert.equal(action.type, "ClosePreparedStatement");
      assert.equal(Buffer.from(action.request.preparedStatementHandle).toString(), "bound");
      return [Result.create({})];
    },
  });
  const server = new FlightServer(service);
  const port = await server.start("127.0.0.1:0");
  const flight = new FlightClient(`127.0.0.1:${port}`);
  const client = new FlightSqlClient(flight);
  try {
    assert.equal((await client.getQuerySchema("select id")).fields[0].name, "id");
    assert.deepEqual((await collect(client.query("select id"))).flatMap((batch) => Array.from(batch.getChild("id"))), [1, 2]);
    assert.equal(await client.executeUpdate("update t"), 3n);
    assert.equal(await client.executeIngest(sql.CommandStatementIngest.create({ table: "t" }), table.batches), 2n);
    const prepared = await client.createPreparedStatement("select ?");
    await prepared.bind(table.batches);
    assert.equal(Buffer.from(prepared.handle).toString(), "bound");
    assert.equal((await collect(prepared.query()))[0].numRows, 2);
    await prepared.close();
    assert.deepEqual(commands, [
      "CommandStatementQuery", "CommandStatementUpdate", "CommandStatementIngest",
      "CommandPreparedStatementQuery", "CommandPreparedStatementQuery",
    ]);
  } finally {
    flight.close();
    await server.close();
  }
});
