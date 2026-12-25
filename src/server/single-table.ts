import { status } from "@grpc/grpc-js";
import type { Table } from "arrow-typescript";
import { FlightEndpoint, FlightInfo, SchemaResult, type FlightDescriptor } from "../generated/Flight_pb.js";
import { pathDescriptor, ticket } from "../flight/client.js";
import { encodeFlightBatches, flightSchemaToIpc } from "../flight/ipc.js";
import type { FlightProducer } from "./producer.js";

/** Serve one read-only Arrow table at a path on the current Flight server. */
export function tableProducer(path: readonly string[], table: Table): FlightProducer {
  if (!path.length || path.some(part => !part.length)) throw new TypeError("Expected nonempty Flight path components");
  const descriptor = pathDescriptor(...path);
  const key = Buffer.from(JSON.stringify(descriptor.path));
  const schema = flightSchemaToIpc(table.schema);
  const missing = () => Object.assign(new Error("Unknown Flight table"), { code: status.NOT_FOUND });
  function check(request: FlightDescriptor): void {
    if (request.type !== descriptor.type || request.path.length !== descriptor.path.length ||
        request.path.some((part, index) => part !== descriptor.path[index])) throw missing();
  }
  const info = () => FlightInfo.create({
    flightDescriptor: pathDescriptor(...descriptor.path), schema: schema.slice(),
    endpoint: [FlightEndpoint.create({ ticket: ticket(Uint8Array.from(key)) })],
    totalRecords: BigInt(table.numRows), totalBytes: -1n,
  });
  return {
    listFlights: () => [info()],
    getFlightInfo(_context, request) {
      check(request);
      return info();
    },
    getSchema(_context, request) {
      check(request);
      return SchemaResult.create({ schema: schema.slice() });
    },
    doGet(context, request) {
      if (!key.equals(request.ticket)) throw missing();
      return encodeFlightBatches(table.batches, { schema: table.schema, signal: context.signal });
    },
  };
}
