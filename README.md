# Arrow Flight TypeScript — Stream Apache Arrow data with Flight and Flight SQL

Stream Arrow record batches over gRPC in Node.js. Use `arrow-flight` to publish a table, retrieve batches by ticket or build a Flight SQL client and server.

Node.js 22.15+ · [`arrow-flight` on npm](https://www.npmjs.com/package/arrow-flight) · [Quick start](#quick-start) · [Features](https://github.com/Lakehouse-Typescript/arrow-flight/blob/main/FEATURES.md) · [Ecosystem](https://github.com/Lakehouse-Typescript/lakehouse-ecosystem-docs) · [Apache 2.0](LICENSE) · [Notice](NOTICE)

<a id="install"></a>

## Quick start

Install the Flight transport and the Arrow table library for this example.

```sh
npm install arrow-flight arrow-typescript
```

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

Use `FlightSqlClient` for queries, prepared statements and transactions. Implement `FlightSqlService` to route commands to your database handlers. See the [Flight SQL guide](docs/flight-sql.md) for both sides of the connection.

The default gRPC message limit is 64 MiB. For larger batches, set `grpc.max_receive_message_length` and `grpc.max_send_message_length` in `channelOptions` or `serverOptions`.

[Client](docs/client.md) · [Server](docs/server.md) · [Protocol](docs/protocol.md) · [Testing](docs/testing.md) · [Upstream sources](proto/UPSTREAM.md)
