import assert from "node:assert/strict";
import { spawn, spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { tableFromArrays, tableFromIPC } from "arrow-typescript";
import {
  decodeFlightBatches,
  encodeFlightBatches,
  FlightEndpoint,
  FlightInfo,
  FlightServer,
  FlightSqlProtocol as sql,
  FlightSqlService,
  flightSchemaToIpc,
  flightSqlActionResult,
  flightSqlPreparedStatementBindResult,
  flightSqlUpdateResult,
  Result,
  ticket,
} from "../dist/index.js";

const script = fileURLToPath(new URL("./adbc-interop.py", import.meta.url));
const rows = tableFromArrays({ id: new Int32Array([1, 2]) });
const boundRows = tableFromArrays({ id: new Int32Array([42]) });
const schema = flightSchemaToIpc(rows.schema);
const tables = new Map([["rows", rows], ["bound", boundRows]]);
let nextInfo = 0;

function infoTable(ids) {
  const result = spawnSync("python3", [script, "info", JSON.stringify(ids)]);
  if (result.error !== undefined) throw result.error;
  if (result.status !== 0) throw new Error(result.stderr.toString());
  return tableFromIPC(result.stdout);
}

function flightInfo(table, key) {
  return FlightInfo.create({
    schema: flightSchemaToIpc(table.schema),
    endpoint: [FlightEndpoint.create({ ticket: ticket(key) })],
    totalRecords: BigInt(table.numRows),
  });
}

const server = new FlightServer(new FlightSqlService({
  getFlightInfo(_context, command) {
    if (command.type === "CommandGetSqlInfo") {
      const key = `info:${nextInfo++}`;
      const table = infoTable(command.request.info);
      tables.set(key, table);
      return flightInfo(table, key);
    }
    assert.equal(command.type, "CommandPreparedStatementQuery");
    const handle = Buffer.from(command.request.preparedStatementHandle).toString();
    if (handle === "SELECT id FROM people") return flightInfo(rows, "rows");
    assert.equal(handle, "bound:42");
    return flightInfo(boundRows, "bound");
  },
  doGet(_context, request) {
    const table = tables.get(Buffer.from(request.ticket).toString());
    assert.ok(table);
    return encodeFlightBatches(table.batches, { schema: table.schema });
  },
  async *doPut(_context, command, messages) {
    if (command.type === "CommandPreparedStatementQuery") {
      const values = [];
      for await (const batch of decodeFlightBatches(messages)) values.push(...batch.columns[0]);
      assert.deepEqual(values, [42n]);
      yield flightSqlPreparedStatementBindResult(Buffer.from("bound:42"));
    } else {
      assert.equal(command.type, "CommandPreparedStatementUpdate");
      assert.equal(Buffer.from(command.request.preparedStatementHandle).toString(), "UPDATE people SET id = 3");
      for await (const _message of messages) void _message;
      yield flightSqlUpdateResult(2n);
    }
  },
  doAction(_context, action) {
    if (action.type === "CreatePreparedStatement") {
      const query = action.request.query;
      return [flightSqlActionResult("ActionCreatePreparedStatementResult", sql.ActionCreatePreparedStatementResult, {
        preparedStatementHandle: Buffer.from(query),
        datasetSchema: schema,
        parameterSchema: query.includes("?") ? schema : new Uint8Array(),
        isUpdate: query.startsWith("UPDATE"),
      })];
    }
    assert.equal(action.type, "ClosePreparedStatement");
    return [Result.create({})];
  },
}));

const port = await server.start("127.0.0.1:0");
try {
  const client = spawn("python3", [script, "client"], {
    env: { ...process.env, FLIGHT_URI: `grpc://127.0.0.1:${port}` },
    stdio: "inherit",
    timeout: 30_000,
  });
  const code = await new Promise((resolve, reject) => {
    client.once("error", reject);
    client.once("close", resolve);
  });
  if (code !== 0) throw new Error(`ADBC client exited with code ${code}.`);
} finally {
  server.forceShutdown();
}
