# Arrow Flight

Node.js 22.15+ · [npm][lh-pkg] · [Ecosystem][lh-hub]

Apache Arrow Flight RPC and Flight SQL for Node.js and TypeScript. The package
provides protocol bindings, streaming gRPC clients and servers, Arrow IPC
conversion, endpoint routing, and typed Flight SQL client and server APIs.

[Quick start](#run-a-local-flight-server-and-client) · [Guides](#guides) · [Development](#development) · [License](LICENSE)


## Install

```sh
npm install arrow-flight apache-arrow
```

Node.js 22.15 or newer is supported. gRPC messages default to a 64 MiB limit.
Set `grpc.max_receive_message_length` and `grpc.max_send_message_length` in
`channelOptions` or `serverOptions` when your record batches need more space.

## Run a local Flight server and client

This complete example serves two rows and reads them back over Flight:

Save this as `example.mts` and run `node --experimental-strip-types example.mts`.
The client prints rows with IDs `1` and `2`, then closes the local server.

```ts
import { tableFromArrays } from "apache-arrow";
import {
  FlightClient,
  FlightEndpoint,
  FlightInfo,
  FlightServer,
  encodeFlightBatches,
  flightSchemaToIpc,
  pathDescriptor,
  ticket,
} from "arrow-flight";

const table = tableFromArrays({ id: new Int32Array([1, 2]) });
const flightInfo = FlightInfo.create({
  flightDescriptor: pathDescriptor("demo", "people"),
  schema: flightSchemaToIpc(table.schema),
  endpoint: [FlightEndpoint.create({ ticket: ticket("people") })],
  totalRecords: BigInt(table.numRows),
});

const server = new FlightServer({
  getFlightInfo() {
    return flightInfo;
  },
  doGet() {
    return encodeFlightBatches(table.batches);
  },
});

const port = await server.start("127.0.0.1:0");
const client = new FlightClient(`127.0.0.1:${port}`);
try {
  const info = await client.getFlightInfo(pathDescriptor("demo", "people"));
  for await (const batch of client.doGetEndpointBatches(info.endpoint[0])) {
    console.log(batch.toArray());
  }
} finally {
  client.close();
  await server.close();
}
```

## Flight SQL

`FlightSqlClient` provides SQL query, Substrait, metadata, prepared statement,
update, ingestion, transaction, savepoint, session, and cancellation methods.
`FlightSqlService` decodes Flight SQL commands and actions into typed unions;
database behavior lives in the handlers your service supplies.

```ts
import { FlightClient, FlightSqlClient } from "arrow-flight";

const flight = new FlightClient("localhost:8815");
const sql = new FlightSqlClient(flight);
try {
  for await (const batch of sql.query("SELECT id FROM people")) {
    console.log(batch.toArray());
  }
} finally {
  flight.close();
}
```

## Guides

- [Client guide](docs/client.md): connection options, authentication, RPCs,
  Arrow batches, endpoints, and errors.
- [Server guide](docs/server.md): producer hooks, streaming, lifecycle, TLS,
  and the Flight SQL service adapter.
- [Flight SQL guide](docs/flight-sql.md): query and metadata methods, prepared
  statements, transactions, sessions, and typed server handlers.
- [Protocol and development](docs/protocol.md): protocol sources, generation,
  and package exports.
- [Tests and coverage](docs/testing.md): run the suite and inspect authored
  TypeScript runtime coverage.

See [CHANGELOG.md](CHANGELOG.md) for version-by-version updates.

The protocol definitions are from Apache Arrow commit
`bd935f3b2444a95b9a5d9ad3e74f50040eb1355f`. See [LICENSE](LICENSE),
[NOTICE](NOTICE), and [protocol provenance](proto/UPSTREAM.md).

## Development

Build and check the package from a local checkout.

```sh
npm install
npm run build
npm test
```

[lh-pkg]: https://www.npmjs.com/package/arrow-flight
[lh-hub]: https://github.com/Lakehouse-Typescript/lakehouse-ecosystem-docs
