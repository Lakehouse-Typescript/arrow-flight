# Flight SQL

`FlightSqlClient` builds on `FlightClient` to provide typed SQL commands and
actions. The server side uses `FlightSqlService` and the
`FlightSqlServiceHandlers` interface.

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

