import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { createInterface } from "node:readline";
import { fileURLToPath } from "node:url";
import { Dictionary, Int32, RecordBatch, tableFromArrays, Utf8, vectorFromArray } from "apache-arrow";
import {
  encodeFlightBatches,
  decodeFlightBatches,
  FlightClient,
  FlightEndpoint,
  FlightInfo,
  FlightServer,
  flightSchemaFromIpc,
  flightSchemaToIpc,
  pathDescriptor,
  PutResult,
  SchemaResult,
  ticket,
} from "../dist/index.js";

const script = fileURLToPath(new URL("./pyarrow-interop.py", import.meta.url));
const table = tableFromArrays({ id: new Int32Array([1, 2]), name: ["Ada", "Lin"] });
const dictionaryType = new Dictionary(new Utf8(), new Int32(), 0);
function dictionaryBatch(ids, labels) {
  return new RecordBatch({
    id: vectorFromArray(ids, new Int32()).data[0],
    label: vectorFromArray(labels, dictionaryType).data[0],
  });
}
const dictionaryBatches = [dictionaryBatch([1, 2], ["Ada", "Lin"]), dictionaryBatch([3, 4], ["Lin", "Ada"])];
const dictionaryRows = [
  { id: 1, label: "Ada" }, { id: 2, label: "Lin" },
  { id: 3, label: "Lin" }, { id: 4, label: "Ada" },
];
const descriptor = pathDescriptor("pyarrow", "interop");
const dictionaryDescriptor = pathDescriptor("pyarrow", "dictionary");
const info = FlightInfo.create({
  flightDescriptor: descriptor,
  schema: flightSchemaToIpc(table.schema),
  endpoint: [FlightEndpoint.create({ ticket: ticket("rows") })],
  totalRecords: BigInt(table.numRows),
});
const server = new FlightServer({
  getFlightInfo: () => info,
  getSchema: () => SchemaResult.create({ schema: flightSchemaToIpc(table.schema) }),
  doGet(_context, request) {
    return encodeFlightBatches(Buffer.from(request.ticket).toString() === "dictionary" ? dictionaryBatches : table.batches);
  },
  async *doPut(_context, messages) {
    let count = 0;
    let dictionary = false;
    const rows = [];
    const requests = async function* () {
      for await (const message of messages) {
        if (message.flightDescriptor?.path[1] === "dictionary") dictionary = true;
        yield message;
      }
    };
    for await (const batch of decodeFlightBatches(requests())) {
      count += batch.numRows;
      if (dictionary) rows.push(...batch.toArray().map((row) => row.toJSON()));
    }
    yield PutResult.create({ appMetadata: Buffer.from(dictionary ? JSON.stringify(rows) : String(count)) });
  },
  async *doExchange(_context, messages) {
    for await (const message of messages) {
      if (message.dataHeader.length > 0) yield message;
    }
  },
});

function exitCode(child) {
  return new Promise((resolve, reject) => {
    child.once("error", reject);
    child.once("close", resolve);
  });
}

async function collect(source) {
  const result = [];
  for await (const value of source) result.push(value);
  return result;
}

let python;
let pythonExit;
let client;
try {
  const port = await server.start("127.0.0.1:0");
  const consumer = spawn("python3", [script, "client"], {
    env: { ...process.env, FLIGHT_SERVER_URI: `grpc://127.0.0.1:${port}` },
    stdio: "inherit",
    timeout: 30_000,
  });
  const code = await exitCode(consumer);
  if (code !== 0) throw new Error(`PyArrow client exited with code ${code}`);

  python = spawn("python3", [script, "server"], { stdio: ["pipe", "pipe", "inherit"], timeout: 30_000 });
  pythonExit = exitCode(python);
  const lines = createInterface({ input: python.stdout });
  const pythonPort = await Promise.race([
    new Promise((resolve) => lines.once("line", resolve)),
    pythonExit.then((code) => { throw new Error(`PyArrow server exited with code ${code}`); }),
  ]);
  client = new FlightClient(`127.0.0.1:${pythonPort}`);
  const remoteSchema = await flightSchemaFromIpc((await client.getSchema(descriptor)).schema);
  assert.deepEqual(remoteSchema.fields.map((field) => field.name), ["id", "label"]);
  const remote = await client.getFlightInfo(descriptor);
  const batches = await collect(client.doGetEndpointBatches(remote.endpoint[0]));
  assert.deepEqual(batches.flatMap((batch) => Array.from(batch.getChild("id"))), [1, 2, 3, 4]);
  assert.deepEqual(batches.flatMap((batch) => Array.from(batch.getChild("label"))), ["Ada", "Lin", "Lin", "Ada"]);
  const results = await collect(client.doPutBatches(descriptor, table.batches));
  assert.equal(Buffer.from(results[0].appMetadata).toString(), "2");
  const exchanged = await collect(client.doExchangeBatches(table.batches, { descriptor }));
  assert.deepEqual(exchanged.flatMap((batch) => Array.from(batch.getChild("id"))), [1, 2]);
  const dictionaries = await collect(client.doGetBatches(ticket("dictionary")));
  assert.deepEqual(dictionaries.flatMap((batch) => batch.toArray().map((row) => row.toJSON())), dictionaryRows);
  const dictionaryResults = await collect(client.doPutBatches(dictionaryDescriptor, dictionaryBatches));
  assert.deepEqual(JSON.parse(Buffer.from(dictionaryResults[0].appMetadata).toString()), dictionaryRows);
  console.log("PyArrow and TypeScript Flight streams verified in both directions.");
} finally {
  client?.close();
  if (python !== undefined) {
    python.stdin.end("\n");
    await pythonExit;
  }
  await server.close();
}
