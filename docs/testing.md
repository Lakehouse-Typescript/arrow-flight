# Tests and coverage

[Project overview](../README.md) · [Quick start](../README.md#quick-start) · [Features](../FEATURES.md)

The suite uses Node.js's built-in test runner and exercises the generated
package output. It includes Arrow IPC round trips, a local gRPC server and
client, HTTP endpoint streams, Flight SQL commands and actions, and malformed
protocol inputs.

Run the build and tests with:

```sh
npm test
```

Print the coverage report with:

```sh
npm run test:coverage
```

To verify Flight interoperability in both directions, install PyArrow for
`python3` and run

```sh
npm run test:pyarrow-interop
```

The interoperability check covers schemas, downloads, uploads, exchanges, and
dictionary replacements using both TypeScript and PyArrow servers and clients.

To check the Flight SQL server with the Apache ADBC client, install `pyarrow`
and `adbc-driver-flightsql` for `python3`, then run

```sh
npm run test:adbc-interop
```

This check covers queries, parameter binding, and updates through an independent
Flight SQL driver.

Coverage includes built JavaScript for hand-written modules under `dist/` and
excludes generated protobuf bindings under `dist/generated/`. The coverage
command applies its thresholds locally; it is separate from CI configuration.

## Size an IPC read

Account for Arrow metadata as well as the Flight message carrying it. The
fixtures split streams across chunks and check the metadata budget inside an
otherwise valid frame.

```sh
npm run build
node --test test/ipc-read-limits.test.mjs
```
