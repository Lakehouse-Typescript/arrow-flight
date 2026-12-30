import assert from "node:assert/strict";
import { createServer } from "node:http";
import { test } from "node:test";
import { Metadata } from "@grpc/grpc-js";
import { Table, tableToIPC } from "arrow-typescript";
import { FlightClient, FlightData, FlightEndpoint, FlightServer, encodeFlightBatches,
  flightSchemaToIpc, ticket } from "../dist/index.js";
import { collect, sampleBatches, sampleIpc, sampleSchema, sampleTable } from "../support/helpers.mjs";

const reuse = "arrow-flight-reuse-connection://?";
const endpoint = (...uris) => FlightEndpoint.create({
  ticket: ticket("orders"),
  location: uris.map((uri) => ({ uri })),
});

async function serve(t, doGet) {
  const server = new FlightServer({ doGet });
  const port = await server.start("127.0.0.1:0");
  t.after(() => server.forceShutdown());
  return `127.0.0.1:${port}`;
}

function connect(t, address, options) {
  const client = new FlightClient(address, options);
  t.after(() => client.close());
  return client;
}

test("tries reuse in the advertised position, including an implicit local location", async (t) => {
  const requests = [];
  const address = await serve(t, () => {
    requests.push("local");
    return encodeFlightBatches(sampleBatches);
  });
  const client = connect(t, address, {
    endpointOptions(uri) {
      requests.push(uri);
      if (uri === "grpc://failed") throw new Error("offline");
      return {};
    },
  });
  const remote = `grpc://${address}`;
  for (const locations of [[], [reuse, remote], ["", remote], ["grpc://failed", reuse, remote]]) {
    requests.length = 0;
    const result = await collect(client.doGetEndpointBatches(endpoint(...locations)));
    assert.deepEqual(result.map((batch) => batch.numRows), [2]);
    assert.deepEqual(requests, locations[0] === "grpc://failed" ? ["grpc://failed", "local"] : ["local"]);
  }
});

test("a failed or schema-less DoGet can fall back, while a schema alone is a valid result", async (t) => {
  const attempts = [];
  let mode;
  const address = await serve(t, async function* () {
    attempts.push("local");
    if (mode === "failed") throw new Error("offline");
    if (mode === "metadata") yield FlightData.create({ appMetadata: Uint8Array.of(5) });
    if (mode === "schema") yield* encodeFlightBatches([], { schema: sampleSchema });
  });
  const replica = await serve(t, () => {
    attempts.push("replica");
    return encodeFlightBatches(sampleBatches);
  });
  const client = connect(t, address);
  for (mode of ["failed", "empty", "metadata", "schema"]) {
    attempts.length = 0;
    const batches = await collect(client.doGetEndpointBatches(endpoint(reuse, `grpc://${replica}`)));
    assert.deepEqual(attempts, mode === "schema" ? ["local"] : ["local", "replica"]);
    assert.deepEqual(batches.map((batch) => batch.numRows), mode === "schema" ? [] : [2]);
  }
  mode = "metadata";
  await assert.rejects(collect(client.doGetBatches(ticket("orders"))), /schema/i);
  const other = connect(t, replica);
  assert.equal((await collect(other.doGetEndpointBatches(endpoint(`grpc://${address}`, reuse)))).length, 1);
});

test("collects only the selected replica's headers, including schema-only responses", async (t) => {
  const address = await serve(t, async function* (context, request) {
    const headers = new Metadata();
    const primary = context.metadata.get("x-origin").length > 0;
    headers.set("x-result", primary ? "unavailable" : "selected");
    context.sendMetadata(headers);
    if (primary) return;
    const rows = Buffer.from(request.ticket).toString() === "empty" ? [] : [...sampleBatches, ...sampleBatches];
    yield* encodeFlightBatches(rows, { schema: sampleSchema });
  });
  const client = connect(t, address).setMetadata("x-origin", "local");
  for (const key of ["empty", "orders"]) {
    const responseMetadata = new Metadata();
    responseMetadata.add("x-result", "existing");
    const request = { ...endpoint(reuse, `grpc://${address}`, "grpc://unused"), ticket: ticket(key) };
    const stream = client.doGetEndpointBatches(request, { responseMetadata });
    const first = await stream.next();
    assert.equal(first.done, key === "empty");
    assert.deepEqual(responseMetadata.get("x-result"), ["existing", "selected"]);
    assert.equal((await collect(stream)).length, key === "empty" ? 0 : 1);
    assert.deepEqual(responseMetadata.get("x-result"), ["existing", "selected"]);
  }
});

test("HTTP distinguishes missing and partial responses from an empty Arrow result", async (t) => {
  let reads = 0;
  const client = connect(t, await serve(t, () => {
    reads++;
    return encodeFlightBatches(sampleBatches);
  }));
  const http = createServer((request, response) => {
    response.setHeader("Content-Type", "application/vnd.apache.arrow.stream");
    switch (request.url) {
      case "/empty": return response.end();
      case "/end": return response.end(sampleIpc.subarray(-8));
      case "/schema": return response.end(flightSchemaToIpc(sampleSchema));
      case "/partial":
        response.writeHead(206, { "Content-Range": `bytes 0-${sampleIpc.length - 1}/${sampleIpc.length * 2}` });
        return response.end(sampleIpc);
      default: return response.end(sampleIpc.subarray(0, 11));
    }
  });
  await new Promise((resolve) => http.listen(0, "127.0.0.1", resolve));
  t.after(() => new Promise((resolve) => http.close(resolve)));
  const base = `http://127.0.0.1:${http.address().port}`;
  for (const path of ["/empty", "/end", "/partial", "/truncated", "/schema"]) {
    reads = 0;
    const batches = await collect(client.doGetEndpointBatches(endpoint(base + path, reuse)));
    assert.equal(reads, path === "/schema" ? 0 : 1, path);
    assert.deepEqual(batches.map((batch) => batch.numRows), path === "/schema" ? [] : [2], path);
  }
  await assert.rejects(collect(client.doGetEndpointBatches(endpoint(base + "/empty"))), /schema|empty/i);
  await assert.rejects(collect(client.doGetEndpointBatches(endpoint(base + "/partial"))), /206/);
});

test("advertises and reads Arrow IPC files from HTTP, including schema-only files", async (t) => {
  const accepts = [];
  const http = createServer((req, res) => {
    accepts.push(req.headers.accept);
    const batches = req.url === "/empty" ? [] : [...sampleBatches, ...sampleBatches];
    res.setHeader("Content-Type", "Application/Vnd.Apache.Arrow.File; version=1");
    res.end(tableToIPC(new Table(sampleSchema, batches), "file"));
  });
  await new Promise((resolve) => http.listen(0, "127.0.0.1", resolve));
  t.after(() => new Promise((resolve) => http.close(resolve)));
  const client = connect(t, "127.0.0.1:1");
  for (const path of ["/quotes", "/empty"]) {
    const uri = `http://127.0.0.1:${http.address().port}${path}`;
    const result = await collect(client.doGetEndpointBatches(FlightEndpoint.create({ location: [{ uri }] })));
    assert.deepEqual(result.map(batch => batch.numRows), path === "/empty" ? [] : [2, 2]);
  }
  for (const accept of accepts) assert.ok(accept.includes("application/vnd.apache.arrow.file"));
});

test("after the first local batch, a stream error reaches the caller exactly once", async (t) => {
  let replicas = 0;
  const address = await serve(t, async function* () {
    yield* encodeFlightBatches(sampleBatches);
    throw new Error("lost stream");
  });
  const client = connect(t, address, { endpointOptions() { replicas++; return {}; } });
  const stream = client.doGetEndpointBatches(endpoint(reuse, `grpc://${address}`));
  assert.equal((await stream.next()).value.numRows, 2);
  await assert.rejects(stream.next(), /lost stream/);
  assert.equal(replicas, 0);
});

test("passes Arrow IPC limits to HTTP file endpoints for each call", async (t) => {
  const data = tableToIPC(sampleTable, "file", { compression: "lz4" });
  const http = createServer((request, response) => {
    response.setHeader("Content-Type", "application/vnd.apache.arrow.file");
    response.end(data);
  });
  await new Promise((resolve) => http.listen(0, "127.0.0.1", resolve));
  t.after(() => new Promise((resolve) => http.close(resolve)));
  const client = connect(t, "127.0.0.1:1");
  const target = endpoint("http://127.0.0.1:" + http.address().port);
  const read = (ipcLimits) => collect(client.doGetEndpointBatches(target, { ipcLimits }));
  await assert.rejects(read({}), /compression is disabled/);
  await assert.rejects(read({ allowCompressed: true, maxRows: 1 }), /row count/);
  const [batch] = await read({ allowCompressed: true });
  assert.deepEqual(batch.toArray(), sampleTable.toArray());
});
