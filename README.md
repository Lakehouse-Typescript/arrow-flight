# Arrow Flight — RPC and Flight SQL for TypeScript

Stream Apache Arrow record batches over gRPC and build Flight SQL clients and servers in TypeScript. Use typed APIs in Node.js to convert Arrow IPC data, route requests to endpoints, and serve query results.

Node.js 22.15+ · [`arrow-flight` on npm][lh-pkg] · [Ecosystem][lh-hub]

[Quick start](#run-a-local-flight-server-and-client) · [Flight SQL](#flight-sql) · [Features](https://github.com/Lakehouse-Typescript/arrow-flight/blob/main/FEATURES.md) · [Guides](#guides) · [Development](#development) · [License](LICENSE)

## Install

For the round trip below, install the transport and its optional table
provider together. `arrow-typescript` builds the in-memory columns, and
`arrow-flight` carries the batches over gRPC.

```sh
npm install arrow-flight arrow-typescript
```

Node.js 22.15 or newer is supported. gRPC messages default to a 64 MiB limit.
Set `grpc.max_receive_message_length` and `grpc.max_send_message_length` in
`channelOptions` or `serverOptions` when your record batches need more space.

## Run a local Flight server and client

Save this as `example.mts` and run `node --experimental-strip-types example.mts`.
The server chooses a free loopback port. The client reads the ID column
directly from each batch, prints `1` and `2`, then closes the connection.

```ts
import { tableFromArrays } from "arrow-typescript";
import { FlightClient, FlightServer, pathDescriptor, tableProducer } from "arrow-flight";

const table = tableFromArrays({ id: new Int32Array([1, 2]) });
const server = new FlightServer(tableProducer(["demo", "people"], table));

const port = await server.start("127.0.0.1:0");
const client = new FlightClient(`127.0.0.1:${port}`);
try {
  const info = await client.getFlightInfo(pathDescriptor("demo", "people"));
  for (const endpoint of info.endpoint) {
    for await (const batch of client.doGetEndpointBatches(endpoint)) {
      const ids = batch.getChild("id");
      if (!ids) throw new Error("Expected an id column");
      for (const id of ids) console.log(id);
    }
  }
} finally {
  client.close();
  await server.close();
}
```

Each endpoint describes one part of the result. The outer loop visits every
part once. The inner loop processes one batch at a time, so you can read a
large result while keeping just the current batch in your application.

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

The protocol definitions are from Apache Arrow commit
`bd935f3b2444a95b9a5d9ad3e74f50040eb1355f`. See [LICENSE](LICENSE),
[NOTICE](NOTICE), and [protocol provenance](proto/UPSTREAM.md).

## Resource cleanup

Use `using` with `FlightClient` to call `close()` on scope exit. Use `await using` with
`FlightServer` and `FlightSqlPreparedStatement` to call `close()` on scope exit.

Declare the server first, then the client, then a prepared statement. Scope exit closes
the statement while the client is still connected.

## Narrow caught errors

Import `isFlightError` from `arrow-flight` or `arrow-flight/errors`.
`isFlightError(error, 14)` narrows `error.code` to `14`. Pass several values
to match any of them, or just `error` to match the class.

## Development

Build and check the package from a local checkout.

```sh
npm install
npm run build
npm test
```

### Size an IPC read

Account for Arrow metadata as well as the Flight message carrying it. The
fixtures split streams across chunks and check the metadata budget inside an
otherwise valid frame.

```sh
npm run build
node --test test/ipc-read-limits.test.mjs
```

[lh-pkg]: https://www.npmjs.com/package/arrow-flight
[lh-hub]: https://github.com/Lakehouse-Typescript/lakehouse-ecosystem-docs
