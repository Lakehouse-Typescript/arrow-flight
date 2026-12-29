import assert from "node:assert/strict";
import { test } from "node:test";
import { tableFromArrays } from "arrow-typescript";
import { status } from "@grpc/grpc-js";
import { FlightClient, FlightServer, pathDescriptor, tableProducer, ticket } from "../dist/index.js";

test("single-table producers check paths and tickets and serve an empty schema", async () => {
  const table = tableFromArrays({ id: new Int32Array() });
  assert.throws(() => tableProducer([], table), TypeError);
  const server = new FlightServer(tableProducer(["demo", "items"], table));
  const port = await server.start("127.0.0.1:0");
  const client = new FlightClient(`127.0.0.1:${port}`);
  try {
    const path = pathDescriptor("demo", "items");
    const info = await client.getFlightInfo(path);
    assert.equal(info.totalRecords, 0n);
    const [listed] = await Array.fromAsync(client.listFlights());
    assert.deepEqual(listed, info);
    assert.deepEqual((await client.getSchema(path)).schema, info.schema);
    let rows = 0;
    for await (const batch of client.doGetEndpointBatches(info.endpoint[0])) rows += batch.numRows;
    assert.equal(rows, 0);
    await assert.rejects(client.getFlightInfo(pathDescriptor("other")), { code: status.NOT_FOUND });
    await assert.rejects(async () => {
      for await (const _ of client.doGetBatches(ticket("other"))) assert.fail();
    }, { code: status.NOT_FOUND });
  } finally {
    client.close();
    await server.close();
  }
});
