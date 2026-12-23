import assert from "node:assert/strict";
import { EventEmitter } from "node:events";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { createServer as createHttpServer } from "node:http";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { after, before, describe, it } from "node:test";
import { ChannelCredentials, Metadata, status } from "@grpc/grpc-js";
import {
  Action,
  ActionType,
  BasicAuth,
  CancelFlightInfoResult,
  FlightData,
  FlightEndpoint,
  FlightInfo,
  FlightServer,
  FlightClient,
  HandshakeResponse,
  PollInfo,
  PutResult,
  Result,
  SchemaResult,
  Ticket,
  encodeFlightBatches,
  pathDescriptor,
  ticket,
} from "../dist/index.js";
import { Action as FlightAction, ActionType as FlightActionType } from "../dist/flight/index.js";
import { FlightError } from "../dist/errors.js";
import { asAsync, collect, sampleBatches, sampleIpc } from "../support/helpers.mjs";

const observed = {};
const info = FlightInfo.create({ endpoint: [FlightEndpoint.create({ ticket: ticket("rows") })] });
const producer = {
  async *handshake(context, requests) {
    const received = [];
    for await (const request of requests) received.push(request);
    observed.handshake = { context, received };
    if (context.metadata.get("authorization")[0] === `Basic ${Buffer.from("header-user:secret").toString("base64")}`) {
      const metadata = new Metadata();
      metadata.set("authorization", "Bearer header-token");
      context.sendMetadata(metadata);
      return;
    }
    try {
      if (BasicAuth.decode(received[0].payload).username === "no-response") return;
    } catch {
      // The general handshake test sends opaque payload bytes.
    }
    yield HandshakeResponse.create({ payload: Buffer.from("flight-token") });
  },
  async *listFlights(context, criteria) {
    observed.listFlights = { context, criteria };
    yield info;
  },
  async getFlightInfo(context, descriptor) {
    observed.getFlightInfo = { context, descriptor };
    if (descriptor.path[0] === "error") {
      throw Object.assign(new Error("permission denied"), { code: status.PERMISSION_DENIED });
    }
    return info;
  },
  async pollFlightInfo(context, descriptor) {
    observed.pollFlightInfo = { context, descriptor };
    return PollInfo.create({ flightDescriptor: descriptor, progress: 0.5 });
  },
  async getSchema(context, descriptor) {
    observed.getSchema = { context, descriptor };
    return SchemaResult.create({ schema: sampleIpc });
  },
  async *doGet(context, request) {
    observed.doGet = { context, request };
    yield* encodeFlightBatches(sampleBatches);
  },
  async *doPut(context, messages) {
    const received = [];
    for await (const message of messages) received.push(message);
    observed.doPut = { context, received };
    yield PutResult.create({ appMetadata: Uint8Array.of(received.length) });
  },
  async *doExchange(context, messages) {
    observed.doExchange = { context };
    for await (const message of messages) yield message;
  },
  async *doAction(context, action) {
    observed.doAction = { context, action };
    if (action.type === "CancelFlightInfo") {
      yield Result.create({ body: CancelFlightInfoResult.encode({}) });
    } else if (action.type === "RenewFlightEndpoint") {
      yield Result.create({ body: FlightEndpoint.encode(FlightEndpoint.create({ ticket: ticket("renewed") })) });
    }
  },
  async *listActions(context) {
    observed.listActions = { context };
    yield ActionType.create({ type: "CancelFlightInfo", description: "Cancel an in progress flight." });
  },
};

let server;
let client;
let port;

before(async () => {
  server = new FlightServer(producer);
  port = await server.start("127.0.0.1:0");
  client = new FlightClient(`127.0.0.1:${port}`);
});

after(async () => {
  client?.close();
  server?.forceShutdown();
});

describe("FlightClient over gRPC", () => {
  it("replaces default metadata for keys supplied by a call", async () => {
    let received;
    const metadataServer = new FlightServer({
      getFlightInfo(context) {
        received = context.metadata;
        return info;
      },
    });
    const metadataPort = await metadataServer.start("127.0.0.1:0");
    const defaults = new Metadata();
    defaults.set("authorization", "Bearer default");
    defaults.set("x-stable", "default");
    defaults.set("x-data-bin", Buffer.from([1]));
    const overrides = new Metadata();
    overrides.set("authorization", "Bearer call");
    overrides.add("x-data-bin", Buffer.from([2]));
    overrides.add("x-data-bin", Buffer.from([3]));
    const metadataClient = new FlightClient(`127.0.0.1:${metadataPort}`, { metadata: defaults });
    try {
      await metadataClient.getFlightInfo(pathDescriptor("override"), { metadata: overrides });
      assert.deepEqual(received.get("authorization"), ["Bearer call"]);
      assert.deepEqual(received.get("x-stable"), ["default"]);
      assert.deepEqual(received.get("x-data-bin"), [Buffer.from([2]), Buffer.from([3])]);
      await metadataClient.getFlightInfo(pathDescriptor("defaults"));
      assert.deepEqual(received.get("authorization"), ["Bearer default"]);
      assert.deepEqual(received.get("x-data-bin"), [Buffer.from([1])]);
    } finally {
      metadataClient.close();
      await metadataServer.close();
    }
  });

  it("waits for final authentication and action status", { timeout: 3000 }, async () => {
    let authorization;
    const failure = () => Object.assign(new Error("late failure"), { code: status.INTERNAL });
    const failingServer = new FlightServer({
      async *handshake(_context, requests) {
        for await (const _request of requests) void _request;
        yield HandshakeResponse.create({ payload: Buffer.from("unconfirmed") });
        await new Promise((resolve) => setTimeout(resolve, 20));
        throw failure();
      },
      async *doAction() {
        yield Result.create({ body: CancelFlightInfoResult.encode({}) });
        await new Promise((resolve) => setTimeout(resolve, 20));
        throw failure();
      },
      getFlightInfo(context) {
        authorization = context.metadata.get("authorization");
        return info;
      },
    });
    const failingPort = await failingServer.start("127.0.0.1:0");
    const failingClient = new FlightClient(`127.0.0.1:${failingPort}`);
    try {
      await assert.rejects(failingClient.authenticateBasic("user", "secret"), (error) => error.code === status.INTERNAL);
      await failingClient.getFlightInfo(pathDescriptor("after-auth"));
      assert.deepEqual(authorization, []);
      await assert.rejects(failingClient.cancelFlightInfo(info), (error) => error.code === status.INTERNAL);
    } finally {
      failingClient.close();
      await failingServer.close();
    }
  });

  it("calls unary and server-streaming RPCs with merged metadata", async () => {
    const defaults = new Metadata();
    defaults.set("x-client", "default");
    client.setMetadata("x-client", "flight-client");
    const requestMetadata = new Metadata();
    requestMetadata.set("x-request", "one");
    const options = { metadata: requestMetadata };
    const descriptor = pathDescriptor("demo", "people");

    assert.deepEqual(await client.getFlightInfo(descriptor, options), info);
    assert.equal((await client.pollFlightInfo(descriptor, options)).progress, 0.5);
    assert.deepEqual(Buffer.from((await client.getSchema(descriptor, options)).schema), Buffer.from(sampleIpc));
    assert.deepEqual(await collect(client.listFlights(undefined, options)), [info]);
    assert.equal(observed.getFlightInfo.descriptor.path.join("/"), "demo/people");
    assert.equal(observed.getFlightInfo.context.metadata.get("x-client")[0], "flight-client");
    assert.equal(observed.getFlightInfo.context.metadata.get("x-request")[0], "one");
    assert.equal(typeof observed.getFlightInfo.context.peer, "string");
    assert.ok(observed.getFlightInfo.context.deadline instanceof Date || typeof observed.getFlightInfo.context.deadline === "number");
    assert.ok(observed.getFlightInfo.context.signal instanceof AbortSignal);
  });

  it("streams Arrow batches through DoGet, DoPut, and DoExchange", async () => {
    const rows = await collect(client.doGetBatches(ticket("rows")));
    assert.deepEqual(rows.map((batch) => batch.numRows), sampleBatches.map((batch) => batch.numRows));
    const putResults = await collect(client.doPutBatches(pathDescriptor("upload"), sampleBatches));
    assert.equal(putResults.length, 1);
    assert.equal(putResults[0].appMetadata[0], observed.doPut.received.length);
    assert.equal(observed.doPut.received[0].flightDescriptor.path[0], "upload");
    assert.equal(observed.doPut.received.length > 1, true);
    const exchanged = await collect(client.doExchangeBatches(sampleBatches));
    assert.deepEqual(exchanged.map((batch) => batch.numRows), rows.map((batch) => batch.numRows));
    assert.equal(observed.doGet.request.ticket.toString(), "rows");
  });

  it("handles handshake authentication, actions, and action lists", async () => {
    const response = await client.authenticateBasic("user", "secret");
    assert.equal(response.payload.toString(), "flight-token");
    const descriptor = pathDescriptor("after-auth");
    await client.getFlightInfo(descriptor);
    assert.equal(observed.handshake.received.length, 1);
    assert.equal(observed.getFlightInfo.context.metadata.get("authorization")[0], "Bearer flight-token");
    const canceled = await client.cancelFlightInfo(info);
    assert.deepEqual(CancelFlightInfoResult.encode(canceled), CancelFlightInfoResult.encode({}));
    const renewed = await client.renewFlightEndpoint(FlightEndpoint.create({ ticket: ticket("old") }));
    assert.equal(renewed.ticket.ticket.toString(), "renewed");
    assert.equal((await collect(client.listActions()))[0].type, "CancelFlightInfo");
    assert.equal(observed.doAction.action.type, "RenewFlightEndpoint");
    assert.ok(observed.listActions.context);

    const manyRequests = Array.from({ length: 40 }, (_, index) => ({ protocolVersion: BigInt(index), payload: Uint8Array.of(index) }));
    assert.equal((await collect(client.handshake(asAsync(manyRequests)))).length, 1);
    assert.equal(observed.handshake.received.length, 40);
    await assert.rejects(client.authenticateBasic("no-response", "secret"), /without a handshake response/);

    const emptyActionClient = new FlightClient("127.0.0.1:1");
    emptyActionClient.doAction = () => asAsync([]);
    try {
      await assert.rejects(emptyActionClient.cancelFlightInfo(info), /did not return CancelFlightInfoResult/);
    } finally {
      emptyActionClient.close();
    }
  });

  it("uses Basic and Bearer authorization headers for authentication", async () => {
    const headerClient = new FlightClient(`127.0.0.1:${port}`);
    try {
      const response = await headerClient.authenticateBasic("header-user", "secret");
      assert.equal(response.payload.toString(), "header-token");
      await headerClient.getFlightInfo(pathDescriptor("after-header-auth"));
      assert.equal(observed.getFlightInfo.context.metadata.get("authorization")[0], "Bearer header-token");
    } finally {
      headerClient.close();
    }
  });

  it("maps remote errors to FlightError and closes streams on abort", async () => {
    await assert.rejects(client.getFlightInfo(pathDescriptor("error")), (error) => {
      assert.ok(error instanceof FlightError);
      assert.equal(error.code, status.PERMISSION_DENIED);
      assert.match(error.details, /permission denied/);
      return true;
    });

    const controller = new AbortController();
    const pending = collect(client.listFlights(undefined, { signal: controller.signal }));
    controller.abort(new Error("caller stopped"));
    await assert.rejects(pending);

    const alreadyAborted = new AbortController();
    alreadyAborted.abort(new Error("already stopped"));
    await assert.rejects(collect(client.listFlights(undefined, { signal: alreadyAborted.signal })));
  });

  it("handles empty unary responses and failed input sources", async () => {
    const noResponseClient = new FlightClient("127.0.0.1:1");
    for (const [method, message] of [
      ["getFlightInfo", /no FlightInfo response/],
      ["pollFlightInfo", /no PollInfo response/],
      ["getSchema", /no SchemaResult response/],
    ]) {
      noResponseClient.grpc[method] = (...args) => args.at(-1)(null, undefined);
      await assert.rejects(noResponseClient[method](pathDescriptor("empty")), message);
    }
    noResponseClient.close();

    const failedBatches = {
      [Symbol.iterator]() {
        throw new Error("batch source failed");
      },
    };
    await assert.rejects(collect(client.doPutBatches(pathDescriptor("upload"), failedBatches)));
    await assert.rejects(collect(client.doExchangeBatches(failedBatches)));
    const failedRequests = {
      [Symbol.asyncIterator]() {
        return { next() { throw new Error("handshake source failed"); } };
      },
    };
    await assert.rejects(collect(client.handshake(failedRequests)));
  });

  it("cancels unary calls and preserves the abort reason", { timeout: 3000 }, async () => {
    let started;
    let cancelled;
    const entered = new Promise((resolve) => { started = resolve; });
    const stopped = new Promise((resolve) => { cancelled = resolve; });
    const slow = new FlightServer({
      async getFlightInfo(context) {
        started();
        await new Promise((resolve) => context.signal.addEventListener("abort", resolve, { once: true }));
        cancelled();
        return FlightInfo.create({});
      },
    });
    const slowPort = await slow.start("127.0.0.1:0");
    const slowClient = new FlightClient(`127.0.0.1:${slowPort}`);
    try {
      const controller = new AbortController();
      const pending = slowClient.getFlightInfo(pathDescriptor("slow"), { signal: controller.signal });
      await entered;
      const reason = new Error("stop unary call");
      controller.abort(reason);
      await assert.rejects(pending, (error) => error === reason);
      await stopped;
      await assert.rejects(slowClient.getSchema(pathDescriptor("slow"), { signal: controller.signal }), (error) => error === reason);
      await assert.rejects(slowClient.pollFlightInfo(pathDescriptor("slow"), { signal: controller.signal }), (error) => error === reason);
    } finally {
      slowClient.close();
      slow.forceShutdown();
    }
  });

  it("stops a stalled upload when its caller aborts", { timeout: 3000 }, async () => {
    let started;
    let returned = false;
    const entered = new Promise((resolve) => { started = resolve; });
    const source = {
      [Symbol.asyncIterator]() {
        return {
          next() { started(); return new Promise(() => {}); },
          return() { returned = true; return new Promise(() => {}); },
        };
      },
    };
    const controller = new AbortController();
    const pending = collect(client.doPutBatches(pathDescriptor("upload"), source, {
      schema: sampleBatches[0].schema,
      signal: controller.signal,
    }));
    await entered;
    const reason = new Error("stop upload");
    controller.abort(reason);
    await assert.rejects(pending, (error) => error === reason);
    assert.equal(returned, true);
  });

  it("propagates stream failures while waiting for upload backpressure", { timeout: 3000 }, async () => {
    for (const event of ["error", "close", "abort"]) {
      const controller = new AbortController();
      const failure = new Error(`stream ${event}`);
      let finish;
      const closed = new Promise((resolve) => { finish = resolve; });
      const stream = new EventEmitter();
      stream.write = () => {
        setImmediate(() => {
          if (event === "abort") controller.abort(failure);
          else stream.emit(event, failure);
        });
        return false;
      };
      stream.cancel = () => { stream.destroyed = true; finish(); };
      stream[Symbol.asyncIterator] = () => ({
        async next() { await closed; return { done: true }; },
        async return() { return { done: true }; },
      });
      const fake = new FlightClient("127.0.0.1:1");
      fake.doPut = () => stream;
      try {
        await assert.rejects(
          collect(fake.doPutBatches(pathDescriptor("upload"), sampleBatches, { signal: controller.signal })),
          (error) => event === "close" ? /closed before draining/.test(error.message) : error === failure,
        );
        assert.equal(stream.listenerCount("drain"), 0);
      } finally {
        fake.close();
      }
    }
  });

  it("stops the request source when the server closes an exchange early", { timeout: 3000 }, async () => {
    let returned = false;
    let started;
    const entered = new Promise((resolve) => { started = resolve; });
    const early = new FlightServer({
      async *doExchange(_context, messages) {
        for await (const _message of messages) {
          await entered;
          return;
        }
      },
    });
    const earlyPort = await early.start("127.0.0.1:0");
    const earlyClient = new FlightClient(`127.0.0.1:${earlyPort}`);
    const source = {
      [Symbol.asyncIterator]() {
        return {
          next: () => { started(); return new Promise(() => {}); },
          return() { returned = true; return new Promise(() => {}); },
        };
      },
    };
    try {
      await assert.rejects(collect(earlyClient.doExchangeBatches(source, { schema: sampleBatches[0].schema })), /closed before the request completed/);
      assert.equal(returned, true);
    } finally {
      earlyClient.close();
      early.forceShutdown();
    }
  });

  it("rejects repeated starts and reports unimplemented operations", async () => {
    await assert.rejects(server.start("127.0.0.1:0"), /already started/);
    const unavailable = new FlightServer({});
    const unavailablePort = await unavailable.start("127.0.0.1:0");
    try {
      const unimplemented = new FlightClient(`127.0.0.1:${unavailablePort}`);
      try {
        await assert.rejects(unimplemented.pollFlightInfo(pathDescriptor("x")), (error) => error.code === status.UNIMPLEMENTED);
      } finally {
        unimplemented.close();
      }
    } finally {
      unavailable.forceShutdown();
    }
  });

  it("closes an idle server and accepts each client credential option", async () => {
    const idle = new FlightServer({});
    await idle.start("127.0.0.1:0");
    await idle.close();
    const clients = [
      new FlightClient("127.0.0.1:1", { tls: true }),
      new FlightClient("127.0.0.1:1", { tls: { rootCerts: Buffer.from("roots") } }),
      new FlightClient("127.0.0.1:1", { credentials: (await import("@grpc/grpc-js")).ChannelCredentials.createInsecure() }),
    ];
    for (const value of clients) value.close();
  });
});

describe("Flight endpoint routing", () => {
  it("stops endpoint selection after an abort", async () => {
    let attempts = 0;
    const controller = new AbortController();
    const failure = new Error("stop routing");
    const scoped = new FlightClient(`127.0.0.1:${port}`, {
      endpointOptions() {
        attempts++;
        controller.abort(failure);
        throw new Error("location failed");
      },
    });
    try {
      const endpoint = FlightEndpoint.create({
        ticket: ticket("rows"),
        location: [{ uri: "grpc://first:1" }, { uri: "grpc://second:2" }],
      });
      await assert.rejects(collect(scoped.doGetEndpointBatches(endpoint, { signal: controller.signal })), (error) => error === failure);
      assert.equal(attempts, 1);
    } finally {
      scoped.close();
    }
  });

  it("aborts while waiting for endpoint configuration", { timeout: 2000 }, async () => {
    const controller = new AbortController();
    const scoped = new FlightClient(`127.0.0.1:${port}`, {
      endpointOptions() {
        setImmediate(() => controller.abort(new Error("stop configuration")));
        return new Promise(() => {});
      },
    });
    try {
      const endpoint = FlightEndpoint.create({ location: [{ uri: "grpc://first:1" }] });
      await assert.rejects(collect(scoped.doGetEndpointBatches(endpoint, { signal: controller.signal })), /stop configuration/);
    } finally {
      scoped.close();
    }
  });

  it("sends credentials to remote gRPC endpoints only when explicitly configured", async () => {
    const endpoint = FlightEndpoint.create({
      ticket: ticket("rows"),
      location: [{ uri: `grpc://127.0.0.1:${port}` }],
    });
    const metadata = new Metadata();
    metadata.set("authorization", "Bearer scoped");
    const scoped = new FlightClient(`127.0.0.1:${port}`, {
      endpointOptions: () => ({ metadata }),
    });
    try {
      client.setBearerToken("primary");
      await collect(client.doGetEndpointBatches(endpoint, { metadata }));
      assert.deepEqual(observed.doGet.context.metadata.get("authorization"), []);
      await collect(scoped.doGetEndpointBatches(endpoint));
      assert.deepEqual(observed.doGet.context.metadata.get("authorization"), ["Bearer scoped"]);
    } finally {
      scoped.close();
    }
  });

  it("reuses the current connection and opens gRPC locations", async () => {
    const reused = FlightEndpoint.create({
      ticket: ticket("rows"),
      location: [{ uri: "arrow-flight-reuse-connection://self" }],
    });
    assert.equal((await collect(client.doGetEndpointBatches(reused))).length, sampleBatches.length);
    const remote = FlightEndpoint.create({
      ticket: ticket("rows"),
      location: [{ uri: `grpc+tcp://127.0.0.1:${port}` }],
    });
    assert.equal((await collect(client.doGetEndpointBatches(remote))).length, sampleBatches.length);
    const fallback = FlightEndpoint.create({
      ticket: ticket("rows"),
      location: [{ uri: "grpc+unix://" }, { uri: `grpc://127.0.0.1:${port}` }],
    });
    assert.equal((await collect(client.doGetEndpointBatches(fallback))).length, sampleBatches.length);
    await assert.rejects(
      collect(client.doGetEndpointBatches(FlightEndpoint.create({ location: [{ uri: "grpc+tcp://host:1" }] }))),
      /no ticket/,
    );
    await assert.rejects(
      collect(client.doGetEndpointBatches(FlightEndpoint.create({ location: [{ uri: "unknown://host" }] }))),
      /Unsupported Flight endpoint location scheme/,
    );
    await assert.rejects(
      collect(client.doGetEndpointBatches(FlightEndpoint.create({ location: [{ uri: "grpc+tcp://[invalid" }] }))),
      /Invalid Flight endpoint location/,
    );
  });

  it("streams HTTP Arrow responses and reports HTTP and media type errors", async () => {
    const requests = [];
    let mode = "ok";
    const http = createHttpServer((request, response) => {
      requests.push(request.headers);
      if (mode === "error") {
        response.writeHead(502, "Bad Gateway", { "content-type": "text/plain" });
        response.end("upstream unavailable");
      } else if (mode === "content") {
        response.writeHead(200, { "content-type": "text/html" });
        response.end("not Arrow");
      } else if (mode === "empty") {
        response.writeHead(204);
        response.end();
      } else if (mode === "noContentType") {
        response.writeHead(200);
        response.end(Buffer.from(sampleIpc));
      } else {
        response.writeHead(200, { "content-type": "application/vnd.apache.arrow.stream; charset=binary" });
        response.end(Buffer.from(sampleIpc));
      }
    });
    await new Promise((resolve) => http.listen(0, "127.0.0.1", resolve));
    const address = http.address();
    const endpoint = () => FlightEndpoint.create({ ticket: ticket("ignored"), location: [{ uri: `http://127.0.0.1:${address.port}/arrow` }] });
    const forwarded = new Metadata();
    forwarded.set("authorization", "Bearer http-token");
    forwarded.set("x-flight-bin-bin", Buffer.from([1, 2]));
    const forwardingClient = new FlightClient(`127.0.0.1:${port}`, {
      endpointOptions: () => ({ metadata: forwarded }),
    });
    try {
      client.setBearerToken("http-token");
      client.setMetadata("x-flight-bin-bin", Buffer.from([1, 2]));
      const batches = await collect(client.doGetEndpointBatches(endpoint()));
      assert.deepEqual(batches.map((batch) => batch.numRows), sampleBatches.map((batch) => batch.numRows));
      assert.equal(requests[0].authorization, undefined);
      assert.equal(requests[0]["x-flight-bin-bin"], undefined);
      assert.equal(requests[0].accept.includes("application/vnd.apache.arrow.stream"), true);
      await collect(forwardingClient.doGetEndpointBatches(endpoint()));
      assert.equal(requests[1].authorization, "Bearer http-token");
      assert.equal(requests[1]["x-flight-bin-bin"], "AQI=");
      mode = "noContentType";
      assert.equal((await collect(client.doGetEndpointBatches(endpoint()))).length, sampleBatches.length);
      mode = "error";
      await assert.rejects(collect(client.doGetEndpointBatches(endpoint())), /502 Bad Gateway: upstream unavailable/);
      mode = "content";
      await assert.rejects(collect(client.doGetEndpointBatches(endpoint())), /unsupported content type text\/html/);
      mode = "empty";
      await assert.rejects(collect(client.doGetEndpointBatches(endpoint())), /empty response body/);
    } finally {
      forwardingClient.close();
      await new Promise((resolve, reject) => http.close((error) => error ? reject(error) : resolve()));
    }
  });

  it("releases open HTTP error and unsupported response bodies", { timeout: 5000 }, async () => {
    const closed = {};
    const closeEvents = Object.fromEntries(["/error", "/content"].map((path) => [path, new Promise((resolve) => {
      closed[path] = resolve;
    })]));
    const http = createHttpServer((request, response) => {
      if (request.url === "/large") {
        response.writeHead(503);
        response.end("x".repeat(10_000));
        return;
      }
      if (request.url === "/broken") {
        response.writeHead(502, { "content-length": "10000" });
        response.write("partial diagnostic");
        setTimeout(() => response.destroy(), 50);
        return;
      }
      response.once("close", closed[request.url]);
      response.writeHead(request.url === "/error" ? 502 : 200, { "content-type": "text/html" });
      response.write("upstream unavailable");
    });
    await new Promise((resolve) => http.listen(0, "127.0.0.1", resolve));
    const endpoint = (path) => FlightEndpoint.create({
      location: [{ uri: `http://127.0.0.1:${http.address().port}${path}` }],
    });
    const waitForClose = (path) => Promise.race([
      closeEvents[path],
      new Promise((_, reject) => setTimeout(() => reject(new Error("Response stayed open.")), 2000).unref()),
    ]);
    try {
      await assert.rejects(collect(client.doGetEndpointBatches(endpoint("/error"), { signal: AbortSignal.timeout(2000) })), /502.*upstream unavailable/);
      await waitForClose("/error");
      await assert.rejects(collect(client.doGetEndpointBatches(endpoint("/content"))), /unsupported content type text\/html/);
      await waitForClose("/content");
      await assert.rejects(collect(client.doGetEndpointBatches(endpoint("/large"))), (error) => {
        assert.match(error.message, /503/);
        assert.equal(error.message.endsWith("x".repeat(4096)), true);
        assert.equal(error.message.includes("x".repeat(4097)), false);
        return true;
      });
      await assert.rejects(collect(client.doGetEndpointBatches(endpoint("/broken"))), /502.*partial diagnostic/);
    } finally {
      http.closeAllConnections();
      await new Promise((resolve) => http.close(resolve));
    }
  });

  it("keeps a delivered HTTP stream failure visible instead of trying another location", async () => {
    const partial = createHttpServer((_request, response) => {
      response.writeHead(200, { "content-type": "application/vnd.apache.arrow.stream" });
      response.write(Buffer.from(sampleIpc));
      setTimeout(() => response.destroy(new Error("partial transfer failed")), 100);
    });
    await new Promise((resolve) => partial.listen(0, "127.0.0.1", resolve));
    const partialPort = partial.address().port;
    try {
      const endpoint = FlightEndpoint.create({
        ticket: ticket("rows"),
        location: [
          { uri: `http://127.0.0.1:${partialPort}/partial` },
          { uri: `grpc://127.0.0.1:${port}` },
        ],
      });
      await assert.rejects(collect(client.doGetEndpointBatches(endpoint)), /terminated/);
    } finally {
      partial.closeAllConnections();
      await new Promise((resolve, reject) => partial.close((error) => error ? reject(error) : resolve()));
    }
  });

  it("opens mutual TLS and Unix socket Flight locations", async () => {
    const key = readFileSync(new URL("./fixtures/flight-test.key", import.meta.url));
    const cert = readFileSync(new URL("./fixtures/flight-test.crt", import.meta.url));
    const tlsServer = new FlightServer({ doGet: () => encodeFlightBatches(sampleBatches) }, {
      tls: { privateKey: key, certChain: cert, rootCerts: cert, requireClientCertificate: true },
    });
    const tlsPort = await tlsServer.start("0.0.0.0:0");
    const tlsEndpoint = FlightEndpoint.create({
      ticket: ticket("rows"),
      location: [{ uri: `grpc+tls://localhost:${tlsPort}` }],
    });
    const tlsClient = new FlightClient("127.0.0.1:1", {
      endpointOptions: () => ({ tls: { rootCerts: cert, privateKey: key, certChain: cert } }),
    });
    const credentialClient = new FlightClient("127.0.0.1:1", {
      endpointOptions: () => ({ credentials: ChannelCredentials.createSsl(cert, key, cert) }),
    });
    try {
      assert.equal((await collect(tlsClient.doGetEndpointBatches(tlsEndpoint))).length, sampleBatches.length);
      assert.equal((await collect(credentialClient.doGetEndpointBatches(tlsEndpoint))).length, sampleBatches.length);
    } finally {
      tlsClient.close();
      credentialClient.close();
      await tlsServer.close();
    }

    const directory = mkdtempSync(join(tmpdir(), "arrow-flight-unix-"));
    const socket = join(directory, "flight.sock");
    const unixServer = new FlightServer({ doGet: () => encodeFlightBatches(sampleBatches) });
    await unixServer.start(`unix://${socket}`);
    const unixClient = new FlightClient("127.0.0.1:1");
    try {
      const endpoint = FlightEndpoint.create({
        ticket: ticket("rows"),
        location: [{ uri: `grpc+unix://${socket}` }],
      });
      assert.equal((await collect(unixClient.doGetEndpointBatches(endpoint))).length, sampleBatches.length);
    } finally {
      unixClient.close();
      await unixServer.close();
      rmSync(directory, { recursive: true, force: true });
    }
  });
});


it("exports generated Flight messages from the Flight entry point", () => {
  assert.equal(typeof FlightAction.create, "function");
  assert.equal(typeof FlightActionType.create, "function");
});

it("cancels a server stream when the reader breaks early", { timeout: 3000 }, async () => {
  const stopped = Promise.withResolvers();
  const server = new FlightServer({
    async *listFlights(context) {
      context.signal.addEventListener("abort", stopped.resolve, { once: true });
      yield info;
      await stopped.promise;
    },
  });
  const port = await server.start("127.0.0.1:0");
  const reader = new FlightClient(`127.0.0.1:${port}`);
  try {
    for await (const flight of reader.listFlights()) {
      assert.equal(flight.endpoint.length, 1);
      break;
    }
    await stopped.promise;
  } finally {
    reader.close();
    server.forceShutdown();
  }
});
