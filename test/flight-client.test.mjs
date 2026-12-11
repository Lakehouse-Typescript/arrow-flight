import assert from "node:assert/strict";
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
import { FlightError } from "../dist/errors.js";
import { asAsync, collect, sampleBatches, sampleIpc } from "../support/helpers.mjs";

const observed = {};
const info = FlightInfo.create({ endpoint: [FlightEndpoint.create({ ticket: ticket("rows") })] });
const producer = {
  async *handshake(context, requests) {
    const received = [];
    for await (const request of requests) received.push(request);
    observed.handshake = { context, received };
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
    try {
      client.setBearerToken("http-token");
      client.setMetadata("x-flight-bin-bin", Buffer.from([1, 2]));
      const batches = await collect(client.doGetEndpointBatches(endpoint()));
      assert.deepEqual(batches.map((batch) => batch.numRows), sampleBatches.map((batch) => batch.numRows));
      assert.equal(requests[0].authorization, "Bearer http-token");
      assert.equal(requests[0].accept.includes("application/vnd.apache.arrow.stream"), true);
      assert.equal(requests[0]["x-flight-bin-bin"], "AQI=");
      mode = "noContentType";
      assert.equal((await collect(client.doGetEndpointBatches(endpoint()))).length, sampleBatches.length);
      mode = "error";
      await assert.rejects(collect(client.doGetEndpointBatches(endpoint())), /502 Bad Gateway: upstream unavailable/);
      mode = "content";
      await assert.rejects(collect(client.doGetEndpointBatches(endpoint())), /unsupported content type text\/html/);
      mode = "empty";
      await assert.rejects(collect(client.doGetEndpointBatches(endpoint())), /empty response body/);
    } finally {
      await new Promise((resolve, reject) => http.close((error) => error ? reject(error) : resolve()));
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
    const tlsClient = new FlightClient("127.0.0.1:1", { tls: { rootCerts: cert, privateKey: key, certChain: cert } });
    const credentialClient = new FlightClient("127.0.0.1:1", {
      credentials: ChannelCredentials.createSsl(cert, key, cert),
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

