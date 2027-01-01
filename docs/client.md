# Flight client

[Project overview](../README.md) · [Quick start](../README.md#quick-start) · [Features](../FEATURES.md)

[Connect and configure](#connect-and-configure) · [Descriptors and tickets](#descriptors-and-tickets) · [Endpoint locations](#endpoint-locations) · [Errors and cancellation](#errors-and-cancellation) · [Resource cleanup](#resource-cleanup) · [Narrow caught errors](#narrow-caught-errors)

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
- `endpointOptions` to configure credentials and metadata for remote locations.

`setMetadata(key, value)` adds or replaces a default value. `setBearerToken`
sets the `authorization: Bearer …` metadata value. Per-call metadata replaces
defaults for matching keys and preserves defaults for other keys:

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
Pass a `Metadata` object as `responseMetadata` to collect initial gRPC response
headers for a call.
Always call `close()` when a client is finished.

## Descriptors and tickets

Use `pathDescriptor(...segments)` for a path descriptor,
`commandDescriptor(bytes)` for a command descriptor, and `ticket(value)` for a
ticket. Tickets accept a string or `Uint8Array`.

`getFlightInfo`, `pollFlightInfo`, and `getSchema` return promises.
`listFlights`, `doGet`, `doAction`, and `listActions` return async iterables.
`handshake` accepts an async iterable of requests and yields responses.
`authenticateBasic(username, password)` sends Basic authorization metadata during
the handshake and stores a returned bearer token on the client. It also accepts
the legacy BasicAuth handshake response.

For Arrow data, `doGetBatches(ticket)` decodes a stream into record batches.
`doPutBatches(descriptor, batches)` writes a schema and batches, then yields
`PutResult` messages. `doExchangeBatches(batches, { descriptor })` streams
batches in both directions. The descriptor identifies the exchange to servers
that require it. The raw `doPut()` and `doExchange()` methods expose the gRPC
duplex stream for applications that work directly with `FlightData`.

`encodeFlightBatches` and `decodeFlightBatches` convert between Arrow batches
and FlightData. Supply `schema` to encode an empty stream. A descriptor and
app metadata are applied to the first schema message; subsequent messages
carry the batch data.

`decodeIpcBatches` reads Arrow streams and files from sync or async iterables
of byte chunks. A producer can refill the same Node.js `Buffer` on each read.
Arrow time-of-day columns retain their units, with `time32` values in seconds
or milliseconds and `time64` values in microseconds or nanoseconds.

IPC and Flight batch readers validate message metadata before decoding. The
default limits are 16 MiB of metadata, 256 MiB of body data, 256 MiB per IPC
file, 16 million rows per batch, 65,536 fields, 131,072 buffers, and 64 levels
of schema nesting. Set `ArrowIpcReadLimits` to tune these limits for a trusted
workload. The maximum configurable nesting depth is 256.

```ts
import { decodeFlightBatches } from "arrow-flight/flight";

for await (const batch of decodeFlightBatches(messages, signal, {
  maxBodyBytes: 32 * 1024 * 1024,
  maxRows: 1_000_000,
})) {
  consume(batch);
}
```

The same limits are available as the third argument to `decodeIpcBatches`
and the second argument to `flightSchemaFromIpc`. Compressed messages require
`allowCompressed: true` and a trusted Arrow compression codec. The expanded
size is checked against `maxBodyBytes` before decoding.

For a single request, pass `{ ipcLimits: { allowCompressed: true } }` to
`doGetBatches`, `doGetEndpointBatches`, or `doExchangeBatches`. Flight SQL
accepts `ipcLimits` in the call options for schema and result reads. Each
endpoint applies the same limits across HTTP and gRPC locations.

## Endpoint locations

`doGetEndpointBatches(endpoint)` tries endpoint locations in order. It supports
same-connection reuse locations, `grpc://`, `grpc+tcp://`, `grpc+tls://`, and
`grpc+unix://` locations. Over HTTP and HTTPS the client prefers streaming
Arrow IPC (`application/vnd.apache.arrow.stream`). It also accepts
[Arrow IPC files](https://arrow.apache.org/docs/format/Columnar.html#ipc-file-format)
(`application/vnd.apache.arrow.file`) and `application/octet-stream`. The
client buffers files up to 256 MiB to read their footers.

An empty location list selects the current connection. An explicit reuse URI or empty URI selects it at that
position in the list.

Each location serves the whole result. The client tries the next location
when a request fails before the first batch, including a response missing
its Arrow schema or an HTTP 206 partial response. A schema alone is a valid
zero-row result. After the first batch, the client reports stream errors
directly so callers receive each batch once. Cancellation stops selection.
On success, `responseMetadata` collects the selected location's gRPC headers
once, including for schema-only results.

`doGetBatches` and `doGetEndpointBatches` require a schema. To apply the same
check when decoding a stream directly, pass `{ requireSchema: true }` as the
third argument to `decodeFlightBatches` or `decodeIpcBatches`.

Remote locations use their own connection settings. Configure trusted locations
with `endpointOptions` to supply scoped metadata, TLS credentials, or channel
options.

```ts
import { Metadata } from "@grpc/grpc-js";
import { FlightClient } from "arrow-flight";

const client = new FlightClient("flight.example:8815", {
  endpointOptions(uri) {
    const metadata = new Metadata();
    if (new URL(uri).hostname === "data.example") {
      metadata.set("authorization", "Bearer scoped-token");
    }
    return { metadata };
  },
});
```

HTTP locations receive the metadata returned by `endpointOptions`. HTTP
redirects are rejected so the configured metadata stays with its destination.
HTTP error messages include up to 4 KiB of response diagnostics when available.

## Errors and cancellation

Unary gRPC errors are exposed as `FlightError`, which preserves the gRPC
`code`, `details`, `metadata`, and original error as `cause`. Stream methods
surface transport errors while iterating. An abort signal cancels an active
gRPC call and is checked while Arrow batches are encoded or decoded.
Unary calls reject with the signal's abort reason. Stream helpers also stop
waiting for stalled input sources when cancelled.
Authentication and action helpers wait for the RPC to complete before returning
its result.

## Resource cleanup

Use `using` with `FlightClient` to call `close()` on scope exit. Use `await using` with
`FlightServer` and `FlightSqlPreparedStatement` to call `close()` on scope exit.

Declare the server first, then the client, then a prepared statement. Scope exit closes
the statement while the client is still connected.

## Narrow caught errors

Import `isFlightError` from `arrow-flight` or `arrow-flight/errors`.
`isFlightError(error, 14)` narrows `error.code` to `14`. Pass several values
to match any of them, or just `error` to match the class.
