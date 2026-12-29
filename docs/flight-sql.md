# Flight SQL

`FlightSqlClient` builds on `FlightClient` to provide typed SQL commands and
actions. The server side uses `FlightSqlService` and the
`FlightSqlServiceHandlers` interface.

## Publish a query

`flightSqlQueryService` publishes a fixed set of reports. Each key is the exact
SQL text a client can request. Each value supplies a fresh Arrow IPC stream
through `arrowStream({ signal })`. A DataFusion query or DataFrame already
implements this interface.

```ts
import { FlightClient, FlightServer, FlightSqlClient, flightSqlQueryService } from 'arrow-flight'
import { SessionContext } from 'datafusion-typescript'

const ctx = new SessionContext()
ctx.register('orders', ctx.fromRows([{ id: 1, paid: true }, { id: 2, paid: false }]))
const report = 'SELECT id FROM orders WHERE paid'
const service = flightSqlQueryService(new Map([[report, ctx.sql(report)]]))
const server = new FlightServer(service)
const port = await server.start('127.0.0.1:0')
const flight = new FlightClient(`127.0.0.1:${port}`)
try {
  const sql = new FlightSqlClient(flight)
  for await (const batch of sql.query(report)) console.log(batch.toArray())
} finally {
  flight.close()
  await server.close()
  await ctx.close()
}
```

Use current local builds of the Flight and DataFusion packages, plus
`arrow-typescript` 0.2 or later for view strings. Give joined columns
distinct SQL aliases so each field has its own name in a TypeScript row.
The [Parquet walkthrough](https://github.com/Lakehouse-Typescript/lakehouse-ecosystem-docs/blob/main/docs/guides/arrow-flight.md)
also verifies a Python ADBC client.

Each schema request opens the source through its first message and closes it.
`GetFlightInfo` issues a single-use ticket. `DoGet` opens a fresh stream,
checks that the encoded schema matches and forwards its messages. Values
reflect the scan at retrieval time. For reproducible results, register a
query on a fixed table snapshot. Use a repeatable source and emit its schema
as the first chunk so discovery can finish before the first scan.

The service accepts standalone SQL queries. Configure `ticketTtlMs` (default
60,000), `maxPendingTickets` (default 256) and IPC `limits` in the second
argument. A ticket is valid until its first read or expiry. Request fresh
flight information for a replay. The underlying `FlightSqlService` supports
custom handlers for parameters, updates, transactions and catalog requests.

### Connect an IPC consumer

```ts
import { flightDataToIpcStream } from 'arrow-flight'

const info = await sql.execute(report)
const result = await consumer.fromArrow(
  flightDataToIpcStream(flight.doGet(info.endpoint[0]!.ticket!))
)
```

Here `consumer` is another DataFusion session. `fromArrow` collects the
result into an in-memory frame. For batch-by-batch processing, iterate
`sql.query(report)` directly as in the first example.

`ipcStreamToFlightData(chunks, options)` accepts one Arrow IPC stream as
a byte array or a sync or async iterable. Chunks may cross frame boundaries.
The forward adapter takes a copy of each frame so a producer can refill
its buffers. Pass `descriptor` and `appMetadata` to attach them to the schema message.
For Arrow files, use `decodeIpcBatches` and `encodeFlightBatches`.

`flightDataToIpcStream(messages, options)` produces one complete IPC stream
per Flight result. It emits a framed header, the original body when present
and a final end marker. Keep the Flight message buffers stable until the
consumer advances. Application metadata travels separately in Flight.
Both adapters accept `signal` and `limits` and validate each frame before
forwarding it. The Arrow reader interprets the encoded arrays.

## Queries and Substrait

`execute(query, transactionId?, options?)` returns `FlightInfo`. `query(...)`
yields `RecordBatch` values from each endpoint. `executeSubstrait(plan,
version, ...)` and `querySubstrait(...)` provide the matching Substrait
operations. `getQuerySchema` and `getSubstraitSchema` return Apache Arrow
`Schema` values.

```ts
import { FlightClient, FlightSqlClient } from "arrow-flight";

const flight = new FlightClient("localhost:8815");
const sql = new FlightSqlClient(flight);
try {
  const schema = await sql.getQuerySchema("SELECT id FROM people");
  console.log(schema.fields.map((field) => field.name));
  for await (const batch of sql.query("SELECT id FROM people")) {
    console.log(batch.numRows);
  }
} finally {
  flight.close();
}
```

`queryBatches(info)` streams an existing `FlightInfo`. Each metadata operation
also has a `...Batches` convenience method that resolves its FlightInfo and
streams the endpoints.

## Metadata and writes

The metadata methods cover catalogs, database schemas, tables, table types,
SQL info, XDBC type info, primary keys, exported keys, imported keys, and cross
references. The methods without a `Batches` suffix return `FlightInfo`.

`executeUpdate(query, transactionId?)` returns the server's `bigint` record
count. `executePreparedStatementUpdate(handle)` updates an existing prepared
statement. `executeIngest(command, batches)` streams a
`CommandStatementIngest` and returns its record count.

## Prepared statements

`createPreparedStatement(query, transactionId?)` and
`createPreparedSubstraitPlan(plan, version, transactionId?)` return a
`FlightSqlPreparedStatement`:

```ts
const prepared = await sql.createPreparedStatement(
  "SELECT id FROM people WHERE id > ?",
);
try {
  console.log(prepared.isUpdate);
  await prepared.bind(parameterBatches);
  for await (const batch of prepared.query()) console.log(batch.numRows);
} finally {
  await prepared.close();
}
```

The object exposes its `handle`, raw IPC `resultSchema` and `parameterSchema`
bytes, and `isUpdate`. `getSchema()` decodes the result schema. `bind()` uses
the parameter schema when present and stores a replacement handle returned by
the server. `parameterBatches` in the example comes from the application's
Arrow batch source.

## Transactions, sessions, and actions

Transactions use `beginTransaction()`, then `commit(id)` or `rollback(id)`.
Savepoints use `beginSavepoint(id, name)` and `endSavepoint(id, action)`.
`cancelQuery(info)` sends the Flight SQL cancellation action;
`cancelFlightInfo(info)` and `renewFlightEndpoint(endpoint)` expose core Flight
actions.

Session helpers include `setSessionOptions`, `getSessionOptions`, and
`closeSession`. Session option values may be strings, booleans, bigints,
numbers, string arrays, or `undefined` to represent an unset value.

Use `responseMetadata` to collect session headers and pass the server's
session cookie as request metadata on subsequent calls. Each call can receive
its own `Metadata` object.

```ts
import { Metadata } from "@grpc/grpc-js";

const responseMetadata = new Metadata();
await sql.setSessionOptions({ catalog: "main" }, { responseMetadata });
const setCookie = responseMetadata.get("set-cookie")[0];
if (typeof setCookie === "string") {
  const metadata = new Metadata();
  metadata.set("cookie", setCookie.split(";")[0]!);
  const options = await sql.getSessionOptions({ metadata });
  console.log(options.sessionOptions);
}
```

## Typed server handlers

The service adapter decodes all Flight SQL command descriptors into the
`FlightSqlCommand` discriminated union and SQL actions into `FlightSqlAction`.
`FlightSqlPutCommand` narrows the commands that arrive through DoPut. Handler
methods are `getFlightInfo`, `pollFlightInfo`, `getSchema`, `doGet`, `doPut`,
`doAction`, and `listActions`.

Use the response helpers to build standard payloads:

```ts
import {
  flightSqlActionResult,
  flightSqlPreparedStatementBindResult,
  flightSqlUpdateResult,
} from "arrow-flight";
import { FlightSqlProtocol } from "arrow-flight";

const update = flightSqlUpdateResult(12n);
const binding = flightSqlPreparedStatementBindResult(newHandle);
const actionResult = flightSqlActionResult(
  "ActionBeginTransactionResult",
  FlightSqlProtocol.ActionBeginTransactionResult,
  { transactionId },
);
```

`FlightSqlService` accepts an optional core `FlightProducer` as its second
argument. Custom core Flight hooks are used alongside SQL handlers.

