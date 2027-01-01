# Protocol and development

[Project overview](../README.md) · [Quick start](../README.md#quick-start) · [Features](../FEATURES.md)

The protocol definitions in `proto/Flight.proto` and
`proto/FlightSql.proto` come from Apache Arrow commit
`bd935f3b2444a95b9a5d9ad3e74f50040eb1355f`. Their source files retain the
Apache license headers. The TypeScript bindings under `src/generated/` are
created from those definitions.

Regenerate the bindings and compile the package with:

```sh
npm run build
```

The build runs the protocol generator followed by the strict TypeScript
compiler. Package exports are:

| Import path | Contents |
| --- | --- |
| `arrow-flight` | Client, server, SQL, protocol helpers, and errors |
| `arrow-flight/flight` | Flight client, gRPC codecs, types, and IPC helpers |
| `arrow-flight/server` | Flight producer types and server |
| `arrow-flight/sql` | Flight SQL client and service adapter |
| `arrow-flight/sql/server` | Flight SQL handlers and response helpers |
| `arrow-flight/protocol` | Generated protocol messages and Any helpers |

See [LICENSE](../LICENSE), [NOTICE](../NOTICE), and
[upstream protocol provenance](../proto/UPSTREAM.md).

