import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { status } from "@grpc/grpc-js";
import {
  Action,
  ActionType,
  CloseSessionResult,
  CloseSessionResult_Status,
  FlightData,
  FlightDescriptor,
  FlightDescriptor_DescriptorType,
  FlightInfo,
  HandshakeResponse,
  PollInfo,
  PutResult,
  Result,
  SchemaResult,
  Ticket,
} from "../dist/protocol/index.js";
import * as sql from "../dist/generated/FlightSql_pb.js";
import {
  FlightSqlService,
  flightSqlActionResult,
  flightSqlPreparedStatementBindResult,
  flightSqlUpdateResult,
} from "../dist/sql/server/index.js";
import { anyTypeName, decodeAny, encodeAny } from "../dist/protocol/any.js";
import { collect, bytes } from "../support/helpers.mjs";

const commandNames = [
  "CommandGetSqlInfo",
  "CommandGetXdbcTypeInfo",
  "CommandGetCatalogs",
  "CommandGetDbSchemas",
  "CommandGetTables",
  "CommandGetTableTypes",
  "CommandGetPrimaryKeys",
  "CommandGetExportedKeys",
  "CommandGetImportedKeys",
  "CommandGetCrossReference",
  "CommandStatementQuery",
  "CommandStatementSubstraitPlan",
  "CommandPreparedStatementQuery",
  "CommandStatementUpdate",
  "CommandPreparedStatementUpdate",
  "CommandStatementIngest",
];

const actionTypes = [
  ["CreatePreparedStatement", sql.ActionCreatePreparedStatementRequest],
  ["CreatePreparedSubstraitPlan", sql.ActionCreatePreparedSubstraitPlanRequest],
  ["ClosePreparedStatement", sql.ActionClosePreparedStatementRequest],
  ["BeginTransaction", sql.ActionBeginTransactionRequest],
  ["EndTransaction", sql.ActionEndTransactionRequest],
  ["BeginSavepoint", sql.ActionBeginSavepointRequest],
  ["EndSavepoint", sql.ActionEndSavepointRequest],
  ["CancelQuery", sql.ActionCancelQueryRequest],
];

function commandDescriptor(name, payload = sql[name].encode(sql[name].create({})), typeUrl = `arrow.flight.protocol.sql.${name}`) {
  return FlightDescriptor.create({
    type: FlightDescriptor_DescriptorType.CMD,
    cmd: encodeAny(typeUrl, payload),
  });
}

function action(name, codec, payload = codec.encode(codec.create({})), typeUrl = `arrow.flight.protocol.sql.Action${name}Request`) {
  return Action.create({ type: name, body: encodeAny(typeUrl, payload) });
}

function values(...items) {
  return (async function* () { yield* items; })();
}

function data(descriptor) {
  return FlightData.create({
    ...(descriptor === undefined ? {} : { flightDescriptor: descriptor }),
    dataHeader: new Uint8Array(),
    appMetadata: new Uint8Array(),
    dataBody: new Uint8Array(),
  });
}

describe("FlightSqlService command routing", () => {
  it("decodes every Flight SQL command for FlightInfo and schema handlers", async () => {
    const infoSeen = [];
    const schemaSeen = [];
    const service = new FlightSqlService({
      getFlightInfo(_context, value) {
        infoSeen.push(value.type);
        return FlightInfo.create({});
      },
      getSchema(_context, value) {
        schemaSeen.push(value.type);
        return SchemaResult.create({ schema: bytes(1) });
      },
    });
    for (const name of commandNames) {
      const descriptor = commandDescriptor(name);
      await service.getFlightInfo({}, descriptor);
      await service.getSchema({}, descriptor);
    }
    assert.deepEqual(infoSeen, commandNames);
    assert.deepEqual(schemaSeen, commandNames);
  });

  it("uses core producer fallbacks for path, unknown, malformed, and undecoded commands", async () => {
    const fallback = { info: 0, schema: 0 };
    const service = new FlightSqlService({}, {
      getFlightInfo() { fallback.info += 1; return FlightInfo.create({}); },
      getSchema() { fallback.schema += 1; return SchemaResult.create({}); },
    });
    const descriptors = [
      FlightDescriptor.create({ type: FlightDescriptor_DescriptorType.PATH, path: ["path"] }),
      commandDescriptor("CommandThatIsUnknown", bytes()),
      commandDescriptor("CommandStatementQuery", bytes(), "other.namespace.CommandStatementQuery"),
      commandDescriptor("toString", bytes()),
      FlightDescriptor.create({ type: FlightDescriptor_DescriptorType.CMD, cmd: bytes(0x0e) }),
      FlightDescriptor.create({ type: FlightDescriptor_DescriptorType.CMD }),
    ];
    for (const descriptor of descriptors) {
      await service.getFlightInfo({}, descriptor);
      await service.getSchema({}, descriptor);
    }
    assert.deepEqual(fallback, { info: 6, schema: 6 });

    const invalidPayload = commandDescriptor("CommandStatementQuery", bytes(0xff));
    await assert.rejects(service.getFlightInfo({}, invalidPayload), (error) => error.code === status.INVALID_ARGUMENT && /Invalid Flight SQL command/.test(error.message));
    await assert.rejects(service.getSchema({}, invalidPayload), (error) => error.code === status.INVALID_ARGUMENT);
    await assert.rejects(new FlightSqlService({}).getFlightInfo({}, descriptors[0]), (error) => error.code === status.UNIMPLEMENTED);
  });

  it("routes polling, downloads, exchanges, and action listing through handlers or core hooks", async () => {
    const calls = [];
    const streamValue = FlightData.create({ dataHeader: bytes(1) });
    const core = {
      handshake(_context, requests) { calls.push(["handshake", requests]); return [HandshakeResponse.create({})]; },
      listFlights(_context, criteria) { calls.push(["listFlights", criteria]); return [FlightInfo.create({})]; },
      pollFlightInfo(_context, descriptor) { calls.push(["poll", descriptor]); return PollInfo.create({}); },
      doGet(_context, value) { calls.push(["coreGet", value]); return [streamValue]; },
      doExchange(_context, messages) { calls.push(["exchange", messages]); return [streamValue]; },
      listActions() { calls.push(["actions"]); return [ActionType.create({ type: "x" })]; },
    };
    const service = new FlightSqlService({
      doGet(_context, value) { calls.push(["handlerGet", value]); return [streamValue]; },
      listActions() { calls.push(["handlerActions"]); return [ActionType.create({ type: "sql" })]; },
    }, core);
    const descriptor = commandDescriptor("CommandGetCatalogs");
    const ticket = Ticket.create({ ticket: bytes(3) });
    assert.ok(await service.pollFlightInfo({}, descriptor));
    assert.deepEqual(await collect(service.doGet({}, ticket)), [streamValue]);
    assert.deepEqual(await collect(service.doExchange({}, values(data(), data()))), [streamValue]);
    assert.equal((await collect(service.listActions({})))[0].type, "sql");
    assert.deepEqual(calls.map((value) => value[0]), ["poll", "handlerGet", "exchange", "handlerActions"]);

    const fallbackService = new FlightSqlService({}, core);
    assert.equal((await collect(fallbackService.handshake({}, values()))).length, 1);
    assert.equal((await collect(fallbackService.listFlights({}, {}))).length, 1);
    assert.deepEqual(await collect(fallbackService.doGet({}, ticket)), [streamValue]);
    assert.equal((await collect(fallbackService.listActions({})))[0].type, "x");
    assert.ok(await fallbackService.pollFlightInfo({}, descriptor));
  });

  it("replays the first DoPut message and routes all put command types", async () => {
    const seen = [];
    const service = new FlightSqlService({
      async doPut(_context, command, messages) {
        const received = [];
        for await (const message of messages) received.push(message);
        seen.push({ command, received });
        return [PutResult.create({ appMetadata: bytes(8) })];
      },
    });
    for (const name of [
      "CommandStatementSubstraitPlan",
      "CommandPreparedStatementQuery",
      "CommandStatementUpdate",
      "CommandPreparedStatementUpdate",
      "CommandStatementIngest",
    ]) {
      const first = data(commandDescriptor(name));
      const second = data();
      const result = await service.doPut({}, values(first, second));
      assert.equal((await collect(result))[0].appMetadata[0], 8);
      assert.equal(seen.at(-1).command.type, name);
      assert.deepEqual(seen.at(-1).received, [first, second]);
    }
  });

  it("releases upload inputs when handlers stop or fail", async () => {
    const first = data(commandDescriptor("CommandStatementUpdate"));
    const context = { signal: new AbortController().signal };
    for (const mode of ["break", "ignore", "fail", "complete"]) {
      let returned = 0;
      let sent = false;
      const source = {
        [Symbol.asyncIterator]() {
          return {
            async next() {
              if (sent) return { done: true };
              sent = true;
              return { done: false, value: first };
            },
            async return() { returned++; return { done: true }; },
          };
        },
      };
      const failure = new Error("handler failed");
      const service = new FlightSqlService({
        async doPut(_context, _command, messages) {
          if (mode === "fail") throw failure;
          if (mode !== "ignore") {
            for await (const _message of messages) {
              if (mode === "break") break;
            }
          }
          return [PutResult.create({})];
        },
      });
      if (mode === "fail") await assert.rejects(service.doPut(context, source), (error) => error === failure);
      else await collect(await service.doPut(context, source));
      assert.equal(returned, mode === "complete" ? 0 : 1);
    }
  });

  it("cancels stalled upload inputs", { timeout: 2000 }, async () => {
    for (const stallFirst of [true, false]) {
      const controller = new AbortController();
      let started;
      const entered = new Promise((resolve) => { started = resolve; });
      let returned = false;
      let sent = false;
      const source = {
        [Symbol.asyncIterator]() {
          return {
            next() {
              if (!stallFirst && !sent) {
                sent = true;
                return Promise.resolve({ done: false, value: data(commandDescriptor("CommandStatementUpdate")) });
              }
              started();
              return new Promise(() => {});
            },
            return() { returned = true; return new Promise(() => {}); },
          };
        },
      };
      const service = new FlightSqlService({
        async doPut(_context, _command, messages) {
          for await (const _message of messages) void _message;
          return [PutResult.create({})];
        },
      });
      const pending = service.doPut({ signal: controller.signal }, source);
      await entered;
      const reason = new Error("stop upload");
      controller.abort(reason);
      await assert.rejects(pending, (error) => error === reason);
      assert.equal(returned, true);
    }
  });

  it("uses the core DoPut hook for non-put commands and empty input", async () => {
    const fallback = [];
    const core = {
      async doPut(_context, messages) {
        const received = [];
        for await (const message of messages) received.push(message);
        fallback.push(received);
        return [PutResult.create({})];
      },
    };
    const service = new FlightSqlService({ doPut() { throw new Error("query is not a put command"); } }, core);
    const queryMessage = data(commandDescriptor("CommandStatementQuery"));
    await collect(await service.doPut({}, values(queryMessage)));
    await collect(await service.doPut({}, values()));
    assert.deepEqual(fallback, [[queryMessage], []]);

    await assert.rejects(
      new FlightSqlService({}).doPut({}, values()),
      (error) => error.code === status.INVALID_ARGUMENT && /requires a FlightData message/.test(error.message),
    );
    await assert.rejects(
      new FlightSqlService({}).doPut({}, values(queryMessage)),
      (error) => error.code === status.UNIMPLEMENTED,
    );
  });
});

describe("FlightSqlService action routing", () => {
  it("handles CloseSession through the core service or returns NOT_CLOSEABLE", async () => {
    const close = Action.create({ type: "CloseSession" });
    const fallback = async (service) => {
      const [result] = await collect(service.doAction({}, close));
      assert.equal(CloseSessionResult.decode(result.body).status, CloseSessionResult_Status.NOT_CLOSEABLE);
    };
    await fallback(new FlightSqlService({}));
    await fallback(new FlightSqlService({}, { doAction() { return []; } }));
    await fallback(new FlightSqlService({}, {
      doAction() { throw Object.assign(new Error("unsupported"), { code: status.UNIMPLEMENTED }); },
    }));
    const success = Result.create({ body: CloseSessionResult.encode({ status: CloseSessionResult_Status.CLOSED }) });
    const service = new FlightSqlService({}, { doAction() { return [success]; } });
    assert.deepEqual(await collect(service.doAction({}, close)), [success]);
    const failure = new Error("session failed");
    const failing = new FlightSqlService({}, { doAction() { throw failure; } });
    await assert.rejects(collect(failing.doAction({}, close)), (error) => error === failure);
    const partial = new FlightSqlService({}, {
      async *doAction() {
        yield success;
        throw Object.assign(new Error("late failure"), { code: status.UNIMPLEMENTED });
      },
    });
    await assert.rejects(collect(partial.doAction({}, close)), /late failure/);
    assert.throws(
      () => service.doAction({}, Action.create({ type: "CloseSession", body: bytes(0x0e) })),
      (error) => error.code === status.INVALID_ARGUMENT,
    );
  });

  it("decodes each typed Flight SQL action", async () => {
    const seen = [];
    const service = new FlightSqlService({
      doAction(_context, decoded) {
        seen.push(decoded.type);
        return [Result.create({ body: bytes(1) })];
      },
    });
    for (const [name, codec] of actionTypes) {
      assert.equal((await collect(service.doAction({}, action(name, codec)))).length, 1);
    }
    assert.deepEqual(seen, actionTypes.map(([name]) => name));
  });

  it("falls back to core actions and maps invalid payloads to INVALID_ARGUMENT", async () => {
    const fallback = [];
    const core = {
      doAction(_context, value) { fallback.push(value.type); return [Result.create({})]; },
    };
    const service = new FlightSqlService({}, core);
    await collect(service.doAction({}, action("BeginTransaction", sql.ActionBeginTransactionRequest)));
    await collect(service.doAction({}, Action.create({ type: "Custom", body: bytes(0xff) })));
    assert.deepEqual(fallback, ["BeginTransaction", "Custom"]);

    const noHandler = new FlightSqlService({});
    assert.throws(() => noHandler.doAction({}, action("Custom", sql.ActionBeginTransactionRequest)), (error) => error.code === status.UNIMPLEMENTED);
    assert.throws(
      () => noHandler.doAction({}, Action.create({ type: "BeginTransaction", body: bytes(0x0e) })),
      (error) => error.code === status.INVALID_ARGUMENT && /Invalid Flight SQL action/.test(error.message),
    );
    assert.throws(
      () => noHandler.doAction({}, action("BeginTransaction", sql.ActionBeginTransactionRequest, undefined, "arrow.flight.protocol.sql.WrongType")),
      (error) => error.code === status.INVALID_ARGUMENT && /expected/.test(error.message),
    );
    assert.throws(
      () => noHandler.doAction({}, action("BeginTransaction", sql.ActionBeginTransactionRequest, bytes(0xff))),
      (error) => error.code === status.INVALID_ARGUMENT && /Invalid Flight SQL action/.test(error.message),
    );
  });

  it("reports missing SQL and core hooks with UNIMPLEMENTED", async () => {
    const service = new FlightSqlService({});
    assert.throws(() => service.handshake({}, values()), (error) => error.code === status.UNIMPLEMENTED);
    assert.throws(() => service.listFlights({}, {}), (error) => error.code === status.UNIMPLEMENTED);
    await assert.rejects(service.getFlightInfo({}, commandDescriptor("CommandGetCatalogs")), (error) => error.code === status.UNIMPLEMENTED);
    await assert.rejects(service.pollFlightInfo({}, FlightDescriptor.create({})), (error) => error.code === status.UNIMPLEMENTED);
    await assert.rejects(service.getSchema({}, commandDescriptor("CommandGetCatalogs")), (error) => error.code === status.UNIMPLEMENTED);
    assert.throws(() => service.doGet({}, Ticket.create({})), (error) => error.code === status.UNIMPLEMENTED);
    assert.throws(() => service.doExchange({}, values()), (error) => error.code === status.UNIMPLEMENTED);
    assert.throws(() => service.doAction({}, action("Custom", sql.ActionBeginTransactionRequest)), (error) => error.code === status.UNIMPLEMENTED);
    assert.throws(() => service.listActions({}), (error) => error.code === status.UNIMPLEMENTED);
  });
});

describe("Flight SQL response encoders", () => {
  it("encodes typed action results and DoPut metadata", () => {
    const codec = {
      encode(value) { return bytes(value.number); },
      decode(payload) { return { number: payload[0] }; },
    };
    const result = flightSqlActionResult("sample.Result", codec, { number: 7 });
    const envelope = decodeAny(result.body);
    assert.equal(anyTypeName(envelope.typeUrl), "arrow.flight.protocol.sql.sample.Result");
    assert.deepEqual(codec.decode(envelope.value), { number: 7 });
    const full = flightSqlActionResult("arrow.flight.protocol.sql.sample.Result", codec, { number: 8 });
    assert.deepEqual(codec.decode(decodeAny(full.body).value), { number: 8 });
    assert.equal(sql.DoPutUpdateResult.decode(flightSqlUpdateResult(42n).appMetadata).recordCount, 42n);
    assert.equal(sql.DoPutPreparedStatementResult.decode(flightSqlPreparedStatementBindResult().appMetadata).preparedStatementHandle, undefined);
    assert.deepEqual(sql.DoPutPreparedStatementResult.decode(flightSqlPreparedStatementBindResult(bytes(6)).appMetadata).preparedStatementHandle, bytes(6));
  });
});


it("returns the original SQL descriptor when a handler supplies only the result", async () => {
  const descriptor = commandDescriptor("CommandStatementQuery");
  const shared = FlightInfo.create({ schema: bytes(1), totalRecords: 12n });
  const service = new FlightSqlService({ getFlightInfo() { return shared; } });
  const info = await service.getFlightInfo({}, descriptor);
  assert.deepEqual(info.flightDescriptor, descriptor);
  assert.equal(info.totalRecords, 12n);
  assert.equal(shared.flightDescriptor, undefined);
  const explicit = FlightInfo.create({ flightDescriptor: commandDescriptor("CommandGetTables") });
  const other = new FlightSqlService({ getFlightInfo() { return explicit; } });
  assert.equal(await other.getFlightInfo({}, descriptor), explicit);
});
