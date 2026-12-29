# Arrow Flight features

[Quick start](README.md#run-a-local-flight-server-and-client) · [arrow-flight](README.md)

## Serve Arrow tables

- Expose a table at a Flight path with `tableProducer`.
- Discover its schema, endpoints and row count before requesting data.

## Stream record batches

- Read a ticket through the Flight client and consume batches as they arrive.
- Pass `arrow-typescript` record batches between a Flight producer and a streaming client.
- Encode and decode Arrow IPC payloads for custom gRPC producers.

## Run Flight SQL

- Submit queries, prepare statements and retrieve database metadata.
- Use transactions, updates and cancellation through typed client and server APIs.

- Publish prepared reports by exact SQL text, with schema discovery and single-use tickets.
- Stream encoded Arrow IPC messages to and from Flight, preserving dictionary updates and nested data.

[Run a local Flight server and client](README.md#run-a-local-flight-server-and-client) · [Client guide](docs/client.md) · [Flight SQL](docs/flight-sql.md)
