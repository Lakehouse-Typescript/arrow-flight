# Flight client

`FlightClient` is the main entry point for the ten Flight RPCs. It uses
`@grpc/grpc-js` for transport and Apache Arrow `RecordBatch` values for the
batch helpers.

## Connect and configure

```ts
import { FlightClient } from "arrow-flight";

const client = new FlightClient("flight.example:8815", {
  tls: true,
  channelOptions: {
    "grpc.max_receive_message_length": 128 * 1024 * 1024,
    "grpc.max_send_message_length": 128 * 1024 * 1024,
  },
});
```

`FlightClientOptions` accepts:

- `tls: true` for system trust roots, or a TLS object with `rootCerts`,
  `privateKey`, and `certChain` byte arrays.
- `credentials` to supply a prebuilt gRPC `ChannelCredentials` value.
- `channelOptions` for `@grpc/grpc-js` channel configuration. The default
  send and receive limits are 64 MiB.
- `metadata` for metadata sent with each call.

`setMetadata(key, value)` adds or replaces a default value. `setBearerToken`
sets the `authorization: Bearer …` metadata value. Per-call metadata is merged
with defaults:

```ts
import { Metadata } from "@grpc/grpc-js";
import { pathDescriptor } from "arrow-flight";

const metadata = new Metadata();
metadata.set("x-request-id", "req-123");
const info = await client.getFlightInfo(pathDescriptor("demo", "people"), {
  metadata,
  callOptions: { deadline: new Date(Date.now() + 10_000) },
});
```

Every call accepts `FlightCallOptions`: `metadata`, gRPC `callOptions`, and an
`AbortSignal`. Batch methods also accept a schema through `FlightBatchOptions`.
Always call `close()` when a client is finished.

## Descriptors and tickets

Use `pathDescriptor(...segments)` for a path descriptor,
`commandDescriptor(bytes)` for a command descriptor, and `ticket(value)` for a
ticket. Tickets accept a string or `Uint8Array`.

`getFlightInfo`, `pollFlightInfo`, and `getSchema` return promises.
`listFlights`, `doGet`, `doAction`, and `listActions` return async iterables.
`handshake` accepts an async iterable of requests and yields responses.
`authenticateBasic(username, password)` performs the BasicAuth handshake and
stores a returned bearer token on the client.

For Arrow data, `doGetBatches(ticket)` decodes a stream into record batches.
`doPutBatches(descriptor, batches)` writes a schema and batches, then yields
`PutResult` messages. `doExchangeBatches(batches)` streams batches in both
directions. The raw `doPut()` and `doExchange()` methods expose the gRPC
duplex stream for applications that work directly with `FlightData`.

`encodeFlightBatches` and `decodeFlightBatches` convert between Arrow batches
and FlightData. Supply `schema` to encode an empty stream. A descriptor and
app metadata are applied to the first schema message; subsequent messages
carry the batch data.

## Endpoint locations

`doGetEndpointBatches(endpoint)` tries endpoint locations in order. It supports
same-connection reuse locations, `grpc://`, `grpc+tcp://`, `grpc+tls://`, and
`grpc+unix://` locations. HTTP and HTTPS locations are read as Arrow IPC
streams with `application/vnd.apache.arrow.stream` or
`application/octet-stream` content types. If an endpoint has no location or
contains a reuse location, the current connection is used.

For gRPC endpoints, the client carries its configured metadata and channel
options to the remote connection. TLS endpoints use the client TLS settings.

## Errors and cancellation

Unary gRPC errors are exposed as `FlightError`, which preserves the gRPC
`code`, `details`, `metadata`, and original error as `cause`. Stream methods
surface transport errors while iterating. An abort signal cancels an active
gRPC call and is checked while Arrow batches are encoded or decoded.

