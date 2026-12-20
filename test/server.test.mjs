import assert from "node:assert/strict";
import { EventEmitter, getEventListeners } from "node:events";
import { describe, it } from "node:test";
import { ChannelCredentials, ServerCredentials, status } from "@grpc/grpc-js";
import {
  Action,
  ActionType,
  Criteria,
  FlightClient,
  FlightData,
  FlightInfo,
  FlightServer,
  PollInfo,
  PutResult,
  Result,
  SchemaResult,
  pathDescriptor,
  ticket,
} from "../dist/index.js";
import { FlightGrpcClient } from "../dist/flight/grpc-client.js";
import { collect, asAsync } from "../support/helpers.mjs";

describe("FlightServer hooks and lifecycle", () => {
  it("serializes start and shutdown operations", { timeout: 3000 }, async () => {
    const server = new FlightServer({});
    const starting = server.start("127.0.0.1:0");
    await assert.rejects(server.start("127.0.0.1:0"), /already started/);
    const closing = server.close();
    assert.equal(server.close(), closing);
    assert.ok(await starting > 0);
    await closing;
    await server.close();
    await assert.rejects(server.start("127.0.0.1:0"), /closed/);

    const forced = new FlightServer({});
    let bound;
    forced.server.bindAsync = (_address, _credentials, callback) => { bound = callback; };
    const pending = forced.start("127.0.0.1:0");
    forced.forceShutdown();
    bound(null, 1234);
    await assert.rejects(pending, /closed/);
    await forced.close();
  });

  it("releases stalled producers when a call is cancelled", { timeout: 3000 }, async () => {
    for (const mode of ["promise", "iterator"]) {
      let context;
      let returned = false;
      const server = new FlightServer({
        doGet(value) {
          context = value;
          if (mode === "promise") return new Promise(() => {});
          return {
            [Symbol.asyncIterator]() {
              return {
                next: () => new Promise(() => {}),
                return() { returned = true; return new Promise(() => {}); },
              };
            },
          };
        },
      });
      const call = new EventEmitter();
      call.metadata = {};
      call.request = ticket("rows");
      call.getPeer = () => "peer";
      call.getDeadline = () => Infinity;
      call.write = () => true;
      call.end = () => {};
      server.implementation().doGet(call);
      await new Promise((resolve) => setImmediate(resolve));
      call.emit("cancelled");
      await new Promise((resolve) => setImmediate(resolve));
      assert.equal(context.signal.aborted, true);
      assert.equal(getEventListeners(context.signal, "abort").length, 0);
      if (mode === "iterator") assert.equal(returned, true);
      server.forceShutdown();
    }
  });

  it("unblocks server writes when a stream closes, errors, or is cancelled", { timeout: 3000 }, async () => {
    for (const event of ["close", "error", "cancelled"]) {
      let cleaned;
      const cleanup = new Promise((resolve) => { cleaned = resolve; });
      const server = new FlightServer({
        async *doGet() {
          try { yield FlightData.create({}); }
          finally { cleaned(); }
        },
      });
      const call = new EventEmitter();
      call.metadata = {};
      call.request = ticket("rows");
      call.getPeer = () => "peer";
      call.getDeadline = () => Infinity;
      call.write = () => false;
      call.end = () => {};
      const errors = [];
      call.on("error", (error) => errors.push(error));
      server.implementation().doGet(call);
      await new Promise((resolve) => setImmediate(resolve));
      call.emit(event, new Error(`stream ${event}`));
      await cleanup;
      await new Promise((resolve) => setImmediate(resolve));
      assert.equal(call.listenerCount("drain"), 0);
      assert.equal(errors.length, event === "cancelled" ? 0 : event === "error" ? 2 : 1);
      server.forceShutdown();
    }
  });

  it("maps every missing RPC hook to UNIMPLEMENTED", async () => {
    const server = new FlightServer({});
    const implementation = server.implementation();
    const call = () => ({
      metadata: {},
      request: {},
      on() { return this; },
      getPeer() { return "peer"; },
      getDeadline() { return Date.now(); },
      destroy(error) { this.error = error; },
    });
    const streamHooks = ["handshake", "listFlights", "doGet", "doPut", "doExchange", "doAction", "listActions"];
    for (const name of streamHooks) {
      const streamCall = call();
      implementation[name](streamCall);
      assert.equal(streamCall.error.code, status.UNIMPLEMENTED, name);
    }
    for (const name of ["getFlightInfo", "pollFlightInfo", "getSchema"]) {
      const unaryCall = call();
      let error;
      implementation[name](unaryCall, (value) => { error = value; });
      assert.equal(error.code, status.UNIMPLEMENTED, name);
    }
    server.forceShutdown();
  });

  it("streams beyond the gRPC writable buffer and returns producer errors", async () => {
    const server = new FlightServer({
      listActions() {
        return Array.from({ length: 40 }, (_, index) => ActionType.create({ type: `action-${index}` }));
      },
      getFlightInfo(_context, descriptor) {
        if (descriptor.path[0] === "plain-error") throw new Error("plain producer error");
        if (descriptor.path[0] === "string-error") throw "string producer error";
        return FlightInfo.create({});
      },
      async *doGet(_context, request) {
        if (Buffer.from(request.ticket).toString() === "stream-error") throw new Error("stream producer error");
        for (let i = 0; i < 24; i++) yield FlightData.create({ dataHeader: Uint8Array.of(i + 1) });
      },
      pollFlightInfo() { return PollInfo.create({}); },
      getSchema() { return SchemaResult.create({}); },
      doPut() { return [PutResult.create({})]; },
      doExchange(_context, messages) { return messages; },
      doAction() { return [Result.create({})]; },
    });
    const port = await server.start("127.0.0.1:0");
    const client = new FlightClient(`127.0.0.1:${port}`);
    const directClient = new FlightGrpcClient(`127.0.0.1:${port}`, ChannelCredentials.createInsecure());
    try {
      assert.equal((await collect(client.listActions())).length, 40);
      assert.equal((await collect(directClient.listActions())).length, 40);
      assert.equal((await collect(client.doGet(ticket("many")))).length, 24);
      await assert.rejects(client.getFlightInfo(pathDescriptor("plain-error")), (error) => error.code === status.UNKNOWN && /plain producer error/.test(error.details));
      await assert.rejects(client.getFlightInfo(pathDescriptor("string-error")), (error) => error.code === status.UNKNOWN && /string producer error/.test(error.details));
    } finally {
      client.close();
      directClient.close();
      server.forceShutdown();
    }
  });

  it("translates streamed producer failures while respecting cancelled calls", async () => {
    const server = new FlightServer({
      async *doGet() {
        throw new Error("stream producer failure");
      },
    });
    const implementation = server.implementation();
    const makeCall = (destroyed = false) => ({
      metadata: {},
      request: ticket("x"),
      destroyed,
      on() { return this; },
      getPeer() { return "peer"; },
      getDeadline() { return Date.now(); },
      write() { return true; },
      end() { this.ended = true; },
      destroy(error) { this.error = error; this.destroyed = true; },
    });
    const active = makeCall();
    implementation.doGet(active);
    await new Promise((resolve) => setImmediate(resolve));
    assert.equal(active.error.code, status.UNKNOWN);
    assert.equal(active.error.details, "stream producer failure");

    const cancelled = makeCall(true);
    implementation.doGet(cancelled);
    await new Promise((resolve) => setImmediate(resolve));
    assert.equal(cancelled.error, undefined);
    server.forceShutdown();
  });

  it("reports bind and graceful-shutdown failures and honors supplied credentials", async () => {
    const bindFailure = new FlightServer({});
    bindFailure.server.bindAsync = (_address, _credentials, callback) => callback(new Error("bind failed"));
    await assert.rejects(bindFailure.start("127.0.0.1:0"), /bind failed/);

    let forced = false;
    const closeFailure = new FlightServer({});
    closeFailure.server.tryShutdown = (callback) => callback(new Error("close failed"));
    closeFailure.server.forceShutdown = () => { forced = true; };
    await assert.rejects(closeFailure.close(), /close failed/);
    assert.equal(forced, true);

    const credentials = ServerCredentials.createInsecure();
    const supplied = new FlightServer({}, { credentials });
    assert.equal(supplied.credentials, credentials);
    supplied.forceShutdown();
  });
});

