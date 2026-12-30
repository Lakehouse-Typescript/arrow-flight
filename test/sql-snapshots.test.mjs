import assert from "node:assert/strict";
import { it } from "node:test";
import { status } from "@grpc/grpc-js";
import { tableFromArrays, tableToIPC } from "arrow-typescript";
import {
  Action, CancelStatus, FlightClient, FlightServer, FlightSqlClient, decodeFlightBatches, flightSchemaToIpc,
  flightSqlQueryService,
} from "../dist/index.js";
import { collect, sampleIpc, sampleSchema, sampleTable } from "../support/helpers.mjs";

const report = "SELECT id FROM quotes";
const command = { type: "CommandStatementQuery", request: { query: report } };
const context = { signal: new AbortController().signal };
function reports(arrowStream, options) {
  return flightSqlQueryService(new Map([[report, { arrowStream }]]), options);
}
async function issue(service, call = context) {
  const info = await service.getFlightInfo(call, command);
  return info.endpoint[0].ticket;
}
async function read(service, ticket, call = context) {
  const result = await collect(decodeFlightBatches(service.doGet(call, ticket)));
  return result.flatMap(batch => batch.toArray());
}
function bytes(id, format = "stream") {
  return tableToIPC(tableFromArrays({ id: new Int32Array([id]) }), format);
}

it("isolates concurrent file and stream tickets when a producer refills one Buffer view", async () => {
  for (const format of ["file", "stream"]) {
    const size = bytes(1, format).length;
    const view = Buffer.alloc(1024 * 1024).subarray(73, 73 + size);
    let opens = 0;
    const service = reports(() => {
      view.set(bytes(++opens, format));
      return view;
    }, { maxPendingResultBytes: 2 * size }).handlers;
    const [first, second] = await Promise.all([issue(service), issue(service)]);
    view.fill(255);
    await assert.rejects(read(service, first, { signal: AbortSignal.abort() }), { name: "AbortError" });
    assert.deepEqual(await read(service, second), [{ id: 2 }]);
    assert.deepEqual(await read(service, first), [{ id: 1 }]);
    await assert.rejects(read(service, first), error => error.code === status.NOT_FOUND);
    assert.equal(opens, 2);
  }
});

it("shares the byte limit across concurrent discoveries and reopens reports that exceed it", async () => {
  const size = bytes(1).length;
  let opens = 0;
  const source = async () => bytes(++opens);
  for (const limit of [-1, 1.25, NaN, Infinity, Number.MAX_SAFE_INTEGER + 1]) {
    assert.throws(() => reports(source, { maxPendingResultBytes: limit }), /maxPendingResultBytes/);
  }
  for (const maxPendingResultBytes of [undefined, 0, size - 1]) {
    const service = reports(source, { maxPendingResultBytes }).handlers;
    const ticket = await issue(service);
    const expected = opens + 1;
    assert.deepEqual(await read(service, ticket), [{ id: expected }]);
  }
  opens = 0;
  const service = reports(source, { maxPendingResultBytes: size }).handlers;
  const [first, overflow] = await Promise.all([issue(service), issue(service)]);
  assert.deepEqual(await read(service, overflow), [{ id: 3 }]);
  assert.deepEqual(await read(service, first), [{ id: 1 }]);
  assert.deepEqual(await read(service, await issue(service)), [{ id: 4 }]);
  assert.equal(opens, 4);
});

it("keeps GetSchema independent and closes an iterable after just its schema", async () => {
  let scans = 0, closes = 0, opens = 0;
  async function* chunks() {
    const header = flightSchemaToIpc(sampleSchema);
    try {
      yield header;
      scans++;
      yield sampleIpc.subarray(header.length);
    } finally { closes++; }
  }
  const service = reports(() => {
    opens++;
    return opens === 2 || opens === 3 ? chunks() : sampleIpc;
  }, { maxPendingTickets: 1, maxPendingResultBytes: sampleIpc.length }).handlers;
  await service.getSchema(context, command);
  const ticket = await issue(service);
  assert.deepEqual([opens, scans, closes], [2, 0, 1]);
  assert.deepEqual(await read(service, ticket), sampleTable.toArray());
  assert.deepEqual([opens, scans, closes], [3, 1, 2]);
  assert.deepEqual(await read(service, await issue(service)), sampleTable.toArray());
  assert.equal(opens, 4);
});

it("releases byte reservations after invalid data, cancelled discovery and interrupted reads", async () => {
  const reason = new Error("stop");
  let source = new Uint8Array(sampleIpc.length);
  let opens = 0;
  const service = reports(() => {
    opens++;
    return source;
  }, { maxPendingResultBytes: sampleIpc.length, maxPendingTickets: 1 }).handlers;
  await assert.rejects(issue(service), /schema/);
  source = sampleIpc;
  const discovery = new AbortController();
  const pending = issue(service, discovery);
  discovery.abort(reason);
  await assert.rejects(pending, error => error === reason);
  const receiving = new AbortController();
  const ticket = await issue(service);
  const iter = service.doGet(receiving, ticket);
  await iter.next();
  receiving.abort(reason);
  await assert.rejects(iter.next(), error => error === reason);
  await assert.rejects(read(service, ticket), error => error.code === status.NOT_FOUND);
  source = sampleIpc.subarray(0, sampleIpc.length - 9);
  await assert.rejects(read(service, await issue(service)), /truncated/);
  source = sampleIpc;
  assert.deepEqual(await read(service, await issue(service)), sampleTable.toArray());
  assert.equal(opens, 5);
});

it("expires idle snapshots in order with one unreferenced timer", async t => {
  let clock = 0, opens = 0;
  t.mock.method(performance, "now", () => clock);
  const unref = t.mock.fn(function () { return this; });
  const timer = t.mock.method(globalThis, "setTimeout", () => ({ unref }));
  const clear = t.mock.method(globalThis, "clearTimeout", () => {});
  const service = reports(() => bytes(++opens), { ticketTtlMs: 100, maxPendingResultBytes: 2 * bytes(1).length }).handlers;
  const first = await issue(service);
  clock = 40;
  const second = await issue(service);
  assert.equal(timer.mock.callCount(), 1);
  assert.equal(unref.mock.callCount(), 1);
  assert.equal(timer.mock.calls[0].arguments[1], 100);
  clock = 100;
  timer.mock.calls[0].arguments[0]();
  // The next deadline is already armed, before another request enters the service.
  assert.equal(timer.mock.callCount(), 2);
  assert.equal(timer.mock.calls[1].arguments[1], 40);
  await assert.rejects(read(service, first), error => error.code === status.NOT_FOUND);
  const third = await issue(service);
  assert.deepEqual(await read(service, second), [{ id: 2 }]);
  assert.deepEqual(await read(service, third), [{ id: 3 }]);
  assert.equal(clear.mock.calls.at(-1).arguments[0], timer.mock.calls[1].result);
  assert.equal(opens, 3);
});

it("cancels a pending snapshot over Flight and returns its slot and bytes", async () => {
  let opens = 0;
  const server = new FlightServer(reports(async () => bytes(++opens), {
    maxPendingResultBytes: bytes(1).length, maxPendingTickets: 1,
  }));
  const port = await server.start("127.0.0.1:0");
  const flight = new FlightClient("127.0.0.1:" + port);
  const sql = new FlightSqlClient(flight);
  try {
    assert.deepEqual((await collect(flight.listActions())).map(a => a.type), ["CancelFlightInfo"]);
    const info = await sql.execute(report);
    await assert.rejects(sql.execute(report), error => error.code === status.RESOURCE_EXHAUSTED);
    for (const body of [new Uint8Array(), Uint8Array.of(255)]) {
      const invalid = Action.create({ type: "CancelFlightInfo", body });
      await assert.rejects(collect(flight.doAction(invalid)), error => error.code === status.INVALID_ARGUMENT);
    }
    await assert.rejects(collect(flight.doAction(Action.create({ type: "Other" }))), e => e.code === status.UNIMPLEMENTED);
    assert.equal((await sql.cancelFlightInfo(info)).status, CancelStatus.CANCEL_STATUS_CANCELLED);
    await assert.rejects(sql.cancelFlightInfo(info), error => error.code === status.NOT_FOUND);
    await assert.rejects(collect(sql.queryBatches(info)), error => error.code === status.NOT_FOUND);
    assert.deepEqual((await sql.queryTable(report)).toArray(), [{ id: 2 }]);
    assert.equal(opens, 2);
  } finally {
    flight.close();
    await server.close();
  }
});
