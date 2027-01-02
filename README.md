# Arrow Flight TypeScript - Apache Arrow streaming and Flight SQL over gRPC

Serve Apache Arrow tables over gRPC from Node.js. A Flight client can look up a table by path and use the returned tickets to stream record batches. With Flight SQL, clients can also query a database.

Node.js 22.15+ · [`arrow-flight` on npm](https://www.npmjs.com/package/arrow-flight) · [Quick start](#quick-start) · [Install from source](#install-from-source) · [Stream a SQL result](#stream-a-sql-result) · [Features](https://github.com/Lakehouse-Typescript/arrow-flight/blob/main/FEATURES.md) · [Ecosystem](https://github.com/Lakehouse-Typescript/lakehouse-ecosystem-docs) · [Apache 2.0](LICENSE) · [Notice](NOTICE)

<a id="install"></a>

## Quick start

Install `arrow-flight` for the client and server, and `arrow-typescript` to build the table they’ll share.

```sh
npm install arrow-flight arrow-typescript
```

## Run a local Flight server and client

Save this as `example.mts` and run `node --experimental-strip-types example.mts`.
The server picks a free local port. In the same process, the client looks up
`demo/people` and prints the two IDs, `1` and `2`, on separate lines.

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

Each endpoint describes part of the result. The outer loop visits every
endpoint once, and the inner loop reads its batches as they arrive. The
`finally` block closes both client and server.

## Flight SQL

Publish [a set of SQL reports](docs/flight-sql.md#publish-a-query) with `flightSqlQueryService`. Register a DataFusion query, an [ADBC report](docs/flight-sql.md#stream-an-adbc-report), or another source of Arrow batches or IPC bytes. TypeScript and Python clients can read the same result over gRPC.

Use `FlightSqlClient` for queries, prepared statements and transactions. Implement `FlightSqlService` to route commands to your database handlers. See the [Flight SQL guide](docs/flight-sql.md) for both sides of the connection.

The default gRPC message limit is 64 MiB. For larger batches, set `grpc.max_receive_message_length` and `grpc.max_send_message_length` in `channelOptions` or `serverOptions`.

## Stream a SQL result

In the [Flight SQL walkthrough](https://github.com/Lakehouse-Typescript/lakehouse-ecosystem-docs/blob/main/docs/guides/arrow-flight.md), the server reads orders from Parquet. TypeScript and Python use the same endpoint. Compare the large order ID and the null value in both clients to check that the types survived the trip.

[Client](docs/client.md) · [Server](docs/server.md) · [Protocol](docs/protocol.md) · [Testing](docs/testing.md) · [Upstream sources](proto/UPSTREAM.md)

## Run the example locally

After installing dependencies, run `npm run demo` from the repository root to try the [local example](examples/quickstart.mts). The client prints IDs 1 and 2 on separate lines.

## Install from source

Run these commands from the repository root to test the package in a temporary project. The final command prints `FlightClient`, confirming that the installed package exports it.

```sh
npm install
app=$(mktemp -d)
npm pack --silent --pack-destination "$app"
npm --prefix "$app" install "$app"/*.tgz
(cd "$app" && node --input-type=module -e "import { FlightClient } from 'arrow-flight'; console.log(FlightClient.name)")
```
