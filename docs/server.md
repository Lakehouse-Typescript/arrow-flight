# Flight server

[Project overview](../README.md) · [Quick start](../README.md#quick-start) · [Features](../FEATURES.md)

`FlightServer` turns a `FlightProducer` into a gRPC Flight service. Producer
hooks may return a promise, a sync iterable, or an async iterable. Use
`FlightCallContext` for request metadata, peer address, deadline, and
cancellation. Its `sendMetadata` function sends initial response headers before
the handler returns or yields its first response.

## Implement Flight operations

All ten `FlightProducer` hooks are optional. Add the operations the service
provides; the server reports the gRPC `UNIMPLEMENTED` status for operations
that still need a hook.

```ts
import {
  FlightEndpoint,
  FlightInfo,
  FlightServer,
  encodeFlightBatches,
  flightSchemaToIpc,
  pathDescriptor,
  ticket,
} from "arrow-flight";
import { tableFromArrays } from "arrow-typescript";

const table = tableFromArrays({ id: new Int32Array([1, 2]) });
const info = FlightInfo.create({
  flightDescriptor: pathDescriptor("demo", "people"),
  schema: flightSchemaToIpc(table.schema),
  endpoint: [FlightEndpoint.create({ ticket: ticket("people") })],
  totalRecords: BigInt(table.numRows),
});

const producer = {
  async getFlightInfo(context, descriptor) {
    console.log(context.peer, descriptor.path);
    return info;
  },
  doGet(_context, request) {
    if (Buffer.from(request.ticket).toString() !== "people") return [];
    return encodeFlightBatches(table.batches);
  },
};

const server = new FlightServer(producer);
const port = await server.start("0.0.0.0:8815");
console.log(`Flight listening on ${port}`);
```

The producer hooks are `handshake`, `listFlights`, `getFlightInfo`,
`pollFlightInfo`, `getSchema`, `doGet`, `doPut`, `doExchange`, `doAction`,
and `listActions`. Streaming hooks receive or return Flight protocol
messages. `encodeFlightBatches` and `decodeFlightBatches` bridge those streams
to Apache Arrow record batches.

For each duplex request stream, the server preserves the response side while
the producer consumes incoming messages. A producer can therefore read an
upload to completion and then return its `PutResult` messages.

## Lifecycle and transport

`start(address)` resolves with the bound port. For an ephemeral port, use an
address such as `127.0.0.1:0`. `close()` waits for active calls to finish;
`forceShutdown()` stops the server immediately.

The default server send and receive limits are 64 MiB. Set
`serverOptions["grpc.max_receive_message_length"]` and
`serverOptions["grpc.max_send_message_length"]` for larger Arrow batches.

For TLS, provide `tls.privateKey` and `tls.certChain` byte arrays. `rootCerts`
and `requireClientCertificate` configure mutual TLS. A prebuilt gRPC server
credential can be supplied as `credentials`.

Errors thrown by a producer with a numeric gRPC `code` preserve that status;
the server uses an error's `details` value or its message. Other errors map to
gRPC `UNKNOWN`.

## Flight SQL adapter

`FlightSqlService` implements the core Flight producer interface and decodes
SQL descriptors and actions before invoking typed handlers:

```ts
import { FlightServer, FlightSqlService } from "arrow-flight";

const service = new FlightSqlService({
  async getFlightInfo(context, command) {
    return database.planFlightInfo(context, command);
  },
  async getSchema(context, command) {
    return database.schemaFor(context, command);
  },
  doGet(context, request) {
    return database.readTicket(context, request);
  },
  doPut(context, command, messages) {
    return database.applyUpload(context, command, messages);
  },
  doAction(context, action) {
    return database.runAction(context, action);
  },
});

const server = new FlightServer(service);
await server.start("0.0.0.0:8815");
```

`database` represents the application's storage or query layer. Pass an
optional second `FlightProducer` argument to `FlightSqlService` when the same
server also supplies custom core Flight operations.

