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
- Read the schema before the first batch with `queryStream()` and pass the reader directly to ADBC ingestion.
- Collect all report endpoints in one Arrow table with `queryTable()`, including typed empty results.
- Publish IPC sources, ADBC statements and repeatable reports by exact SQL text with schema discovery and single-use tickets.
- Reuse buffered query results within a shared byte budget and cancel pending tickets early.
- Forward encoded Arrow IPC files and streams with `ipcToFlightData()`, preserving dictionary updates and nested data.

[Run a local Flight server and client](README.md#run-a-local-flight-server-and-client) · [Client guide](docs/client.md) · [Flight SQL](docs/flight-sql.md)
