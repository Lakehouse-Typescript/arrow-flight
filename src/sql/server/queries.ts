import { createHash, randomUUID } from "node:crypto";
import { status } from "@grpc/grpc-js";
import { FlightEndpoint, FlightInfo, SchemaResult } from "../../generated/Flight_pb.js";
import { TicketStatementQuery } from "../../generated/FlightSql_pb.js";
import { encodeAny } from "../../protocol/any.js";
import { ticket } from "../../flight/client.js";
import { ipcStreamToFlightData } from "../../flight/ipc-stream.js";
import { framedHeader, type ArrowIpcReadLimits } from "../../flight/ipc-validation.js";
import { FlightSqlService, type FlightSqlCommand } from "./index.js";

/** A repeatable IPC source, such as a DataFusion DataFrame or Query. */
export interface FlightSqlQuery {
  arrowStream(options: { readonly signal: AbortSignal }): AsyncIterable<Uint8Array> | Iterable<Uint8Array>;
}

export interface FlightSqlQueryOptions {
  /** Time to start reading an advertised result. Defaults to one minute. */
  readonly ticketTtlMs?: number;
  /** Maximum number of outstanding results. Defaults to 256. */
  readonly maxPendingTickets?: number;
  readonly limits?: ArrowIpcReadLimits;
}

// A pending ticket retains a fixed-size comparison value even for very wide schemas.
function fingerprint(schema: Uint8Array): string {
  return createHash("sha256").update(schema).digest("hex");
}

function failure(code: status, message: string) {
  return Object.assign(new Error(message), { code, details: message });
}

/**
 * Publish preplanned queries by exact SQL text. Schema discovery reads just the
 * first IPC message. Redeeming the ticket opens a fresh stream for the rows.
 */
export function flightSqlQueryService(
  queries: ReadonlyMap<string, FlightSqlQuery>,
  { ticketTtlMs = 60_000, maxPendingTickets = 256, limits }: FlightSqlQueryOptions = {},
): FlightSqlService {
  const reports = new Map(queries);
  for (const [name, n] of Object.entries({ ticketTtlMs, maxPendingTickets })) {
    if (!Number.isSafeInteger(n) || n < 1) throw new RangeError(`${name} must be a positive safe integer.`);
  }
  const pending = new Map<string, { query: FlightSqlQuery; fingerprint: string; expires: number }>();
  let discovering = 0;
  const open = (query: FlightSqlQuery, signal: AbortSignal) => {
    signal.throwIfAborted();
    return ipcStreamToFlightData(query.arrowStream({ signal }), { signal, ...(limits && { limits }) });
  };
  async function describe(command: FlightSqlCommand, signal: AbortSignal) {
    if (command.type !== "CommandStatementQuery" || command.request.transactionId !== undefined) {
      throw failure(status.UNIMPLEMENTED, "This service supports standalone statement queries.");
    }
    const query = reports.get(command.request.query);
    if (!query) throw failure(status.NOT_FOUND, "Unknown Flight SQL query.");
    for await (const message of open(query, signal)) return { query, schema: framedHeader(message.dataHeader) };
    throw failure(status.INTERNAL, "Missing query schema.");
  }
  return new FlightSqlService({
    async getSchema({ signal }, command) {
      const { schema } = await describe(command, signal);
      return SchemaResult.create({ schema });
    },
    async getFlightInfo({ signal }, command) {
      signal.throwIfAborted();
      const now = performance.now();
      // All tickets have the same lifetime, so the oldest expires first.
      for (const [key, result] of pending) {
        if (result.expires > now) break;
        pending.delete(key);
      }
      if (pending.size + discovering >= maxPendingTickets) {
        throw failure(status.RESOURCE_EXHAUSTED, "Too many pending Flight SQL results.");
      }
      discovering++;
      try {
        const { query, schema } = await describe(command, signal);
        signal.throwIfAborted();
        const bytes = encodeAny("arrow.flight.protocol.sql.TicketStatementQuery",
          TicketStatementQuery.encode({ statementHandle: Buffer.from(randomUUID()) }));
        pending.set(Buffer.from(bytes).toString("base64"), {
          query, fingerprint: fingerprint(schema), expires: performance.now() + ticketTtlMs,
        });
        return FlightInfo.create({
          schema, endpoint: [FlightEndpoint.create({ ticket: ticket(bytes) })],
          totalRecords: -1n, totalBytes: -1n, ordered: true,
        });
      } finally {
        discovering--;
      }
    },
    async *doGet({ signal }, request) {
      signal.throwIfAborted();
      const key = Buffer.from(request.ticket).toString("base64");
      const result = pending.get(key);
      pending.delete(key);
      if (!result || result.expires <= performance.now()) throw failure(status.NOT_FOUND, "Unknown or expired Flight SQL ticket.");
      let first = true;
      for await (const message of open(result.query, signal)) {
        if (first && result.fingerprint !== fingerprint(framedHeader(message.dataHeader))) {
          throw failure(status.FAILED_PRECONDITION, "The query schema changed after discovery.");
        }
        first = false;
        yield message;
      }
    },
  });
}
