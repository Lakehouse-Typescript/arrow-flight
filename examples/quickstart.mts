import { tableFromArrays } from "arrow-typescript";
import { FlightClient, FlightServer, pathDescriptor, tableProducer } from "arrow-flight";

const table = tableFromArrays({ id: new Int32Array([1, 2]) });
const server = new FlightServer(tableProducer(["demo", "people"], table));

const port = await server.start("127.0.0.1:0");
const client = new FlightClient(`127.0.0.1:${port}`);
try {
  const info = await client.getFlightInfo(pathDescriptor("demo", "people"));
  for (const endpoint of info.endpoint) {
    for await (const batch of client.doGetEndpointBatches(endpoint)) {
      const ids = batch.getChild("id");
      if (!ids) throw new Error("Expected an id column");
      for (const id of ids) console.log(id);
    }
  }
} finally {
  client.close();
  await server.close();
}
