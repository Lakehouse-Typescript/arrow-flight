# Tests and coverage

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

Coverage includes built JavaScript for hand-written modules under `dist/` and
excludes generated protobuf bindings under `dist/generated/`. The coverage
command applies its thresholds locally; it is separate from CI configuration.
