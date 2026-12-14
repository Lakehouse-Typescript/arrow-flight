import { spawn } from 'node:child_process';
import { tableFromArrays } from 'apache-arrow';
import {
  encodeFlightBatches,
  FlightEndpoint,
  FlightInfo,
  FlightServer,
  flightSchemaToIpc,
  pathDescriptor,
  SchemaResult,
  ticket,
} from '../dist/index.js';

const pythonClient = String.raw`
import os
import pyarrow as pa
import pyarrow.flight as flight

print(f"pyarrow={pa.__version__}")
client = flight.FlightClient(os.environ["FLIGHT_SERVER_URI"])
descriptor = flight.FlightDescriptor.for_path("pyarrow", "interop")

schema_result = client.get_schema(descriptor)
assert schema_result.schema.names == ["id", "name"], schema_result.schema

info = client.get_flight_info(descriptor)
assert info.schema.names == ["id", "name"], info.schema
assert info.total_records == 2, info.total_records

table = client.do_get(info.endpoints[0].ticket).read_all()
assert table.to_pylist() == [
    {"id": 1, "name": "Ada"},
    {"id": 2, "name": "Lin"},
], table.to_pylist()
print(f"PyArrow read schema {table.schema.names} and {table.num_rows} records")
client.close()
`;

const table = tableFromArrays({
  id: new Int32Array([1, 2]),
  name: ['Ada', 'Lin'],
});
const descriptor = pathDescriptor('pyarrow', 'interop');
const flightInfo = FlightInfo.create({
  flightDescriptor: descriptor,
  schema: flightSchemaToIpc(table.schema),
  endpoint: [FlightEndpoint.create({ ticket: ticket('pyarrow-interop') })],
  totalRecords: BigInt(table.numRows),
});
const server = new FlightServer({
  getFlightInfo() {
    return flightInfo;
  },
  getSchema() {
    return SchemaResult.create({ schema: flightSchemaToIpc(table.schema) });
  },
  doGet() {
    return encodeFlightBatches(table.batches, { schema: table.schema });
  },
});

try {
  const port = await server.start('127.0.0.1:0');
  const child = spawn('python3', ['-c', pythonClient], {
    env: { ...process.env, FLIGHT_SERVER_URI: `grpc://127.0.0.1:${port}` },
    stdio: 'inherit',
  });
  const exitCode = await new Promise((resolve, reject) => {
    child.once('error', reject);
    child.once('close', resolve);
  });
  if (exitCode !== 0) {
    throw new Error(`PyArrow Flight client exited with code ${exitCode}`);
  }
} finally {
  await server.close();
}
