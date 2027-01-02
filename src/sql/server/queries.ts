import { createHash, randomUUID } from "node:crypto";
import { status } from "@grpc/grpc-js";
import {
  ActionType, CancelFlightInfoRequest, CancelFlightInfoResult, CancelStatus, FlightEndpoint, FlightInfo,
  Result, SchemaResult, type Ticket,
} from "../../generated/Flight_pb.js";
import { TicketStatementQuery } from "../../generated/FlightSql_pb.js";
import { encodeAny } from "../../protocol/any.js";
import { ticket } from "../../flight/client.js";
import { awaitWithSignal } from "../../flight/async.js";
import { ipcToFlightData, type FlightIpcSource } from "../../flight/ipc-stream.js";
import { framedHeader, type ArrowIpcReadLimits } from "../../flight/ipc-validation.js";
import { FlightSqlService, type FlightSqlCommand } from "./service.js";
import { batchQueryMessages, batchQuerySchema, type FlightSqlBatchQuery } from "./batch-query.js";

export type { FlightSqlBatchQuery, FlightSqlBatchReader } from "./batch-query.js";

/** A repeatable IPC source, such as a DataFusion DataFrame or Query. */
export interface FlightSqlQuery {
  arrowStream(options: { readonly signal: AbortSignal }): FlightIpcSource | PromiseLike<FlightIpcSource>;
}

export interface FlightSqlQueryOptions {
  /** Time to start reading an advertised result. Defaults to one minute. */
  readonly ticketTtlMs?: number;
  /** Maximum number of outstanding results. Defaults to 256. */
  readonly maxPendingTickets?: number;
  /** Total bytes for owned copies of complete IPC results across pending tickets. Defaults to zero. */
  readonly maxPendingResultBytes?: number;
  readonly limits?: ArrowIpcReadLimits;
}

/** A registered SQL query can supply encoded IPC or a typed record batch reader. */
export type FlightSqlReport = FlightSqlQuery | FlightSqlBatchQuery;

type PendingResult = { expires: number } & (
  | { snapshot: Uint8Array }
  | { query: FlightSqlReport; fingerprint: string }
);

// Reopened sources need only a fixed-size comparison value, even for very wide schemas.
function fingerprint(schema: Uint8Array): string {
  return createHash("sha256").update(schema).digest("hex");
}

function failure(code: status, message: string) {
  return Object.assign(new Error(message), { code, details: message });
}

/**
 * Publish preplanned queries by exact SQL text. A single-use ticket can keep
 * one complete byte result within the service budget. Streams reopen on read.
 */
export function flightSqlQueryService(
  queries: ReadonlyMap<string, FlightSqlReport>,
  { ticketTtlMs = 60_000, maxPendingTickets = 256, maxPendingResultBytes = 0, limits }: FlightSqlQueryOptions = {},
): FlightSqlService {
  const reports = new Map(queries);
  for (const [name, n] of Object.entries({ ticketTtlMs, maxPendingTickets })) {
    if (!Number.isSafeInteger(n) || n < 1) { throw new RangeError(`${name} must be a positive safe integer.`); }
  }
  if (!Number.isSafeInteger(maxPendingResultBytes) || maxPendingResultBytes < 0) {
    throw new RangeError("maxPendingResultBytes must be a non-negative safe integer.");
  }
  const pending = new Map<string, PendingResult>();
  let discovering = 0;
  let pendingBytes = 0;
  let timer: NodeJS.Timeout | undefined;

  function release(snapshot: Uint8Array) {
    pendingBytes -= snapshot.byteLength;
    if (pendingBytes === 0) {
      clearTimeout(timer);
      timer = undefined;
    }
  }

  function remove(key: string) {
    const result = pending.get(key);
    pending.delete(key);
    if (result && "snapshot" in result) { release(result.snapshot); }
    return result;
  }

  function expire() {
    const now = performance.now();
    // Equal lifetimes keep the map in expiry order. One unreferenced timer
    // releases idle snapshots even when the service receives no more calls.
    for (const [key, result] of pending) {
      if (result.expires > now) {
        if (!timer && pendingBytes > 0) {
          const delay = Math.min(2_147_483_647, Math.ceil(result.expires - now));
          timer = setTimeout(() => {
            timer = undefined;
            expire();
          }, delay).unref();
        }
        break;
      }
      remove(key);
    }
  }

  function take(request: Ticket) {
    const result = remove(Buffer.from(request.ticket).toString("base64"));
    if (!result || result.expires <= performance.now()) {
      throw failure(status.NOT_FOUND, "Unknown or expired Flight SQL ticket.");
    }
    return result;
  }

  function lookup(command: FlightSqlCommand) {
    if (command.type !== "CommandStatementQuery" || command.request.transactionId !== undefined) {
      throw failure(status.UNIMPLEMENTED, "This service supports standalone statement queries.");
    }
    const query = reports.get(command.request.query);
    if (!query) { throw failure(status.NOT_FOUND, "Unknown Flight SQL query."); }
    return query;
  }

  function messages(source: FlightIpcSource, signal: AbortSignal) {
    return ipcToFlightData(source, { signal, ...(limits && { limits }) });
  }

  async function describe(source: FlightIpcSource, signal: AbortSignal) {
    for await (const message of messages(source, signal)) { return framedHeader(message.dataHeader); }
    throw failure(status.INTERNAL, "Missing query schema.");
  }

  return new FlightSqlService({
    async getSchema({ signal }, command) {
      signal.throwIfAborted();
      const query = lookup(command);
      const schema = "arrowStream" in query
        ? await describe(await awaitWithSignal(query.arrowStream({ signal }), signal), signal)
        : await batchQuerySchema(query, signal, limits);
      return SchemaResult.create({ schema });
    },
    async getFlightInfo({ signal }, command) {
      signal.throwIfAborted();
      expire();
      if (pending.size + discovering >= maxPendingTickets) {
        throw failure(status.RESOURCE_EXHAUSTED, "Too many pending Flight SQL results.");
      }
      discovering++;
      let snapshot: Uint8Array | undefined;
      try {
        const query = lookup(command);
        let schema: Uint8Array;
        if ("arrowStream" in query) {
          const opened = query.arrowStream({ signal });
          const source = opened instanceof Uint8Array ? opened : await awaitWithSignal(opened, signal);
          signal.throwIfAborted();
          if (source instanceof Uint8Array && source.byteLength > 0 && source.byteLength <= maxPendingResultBytes - pendingBytes) {
            // Reserve before awaiting validation. A Buffer slice can alias a much larger allocation.
            snapshot = new Uint8Array(source);
            pendingBytes += snapshot.byteLength;
          }
          schema = await describe(snapshot ?? source, signal);
        } else {
          schema = await batchQuerySchema(query, signal, limits);
        }
        signal.throwIfAborted();
        const bytes = encodeAny("arrow.flight.protocol.sql.TicketStatementQuery",
          TicketStatementQuery.encode({ statementHandle: Buffer.from(randomUUID()) }));
        const info = FlightInfo.create({
          schema, endpoint: [FlightEndpoint.create({ ticket: ticket(bytes) })],
          totalRecords: -1n, totalBytes: -1n, ordered: true,
        });
        const expires = performance.now() + ticketTtlMs;
        pending.set(Buffer.from(bytes).toString("base64"), snapshot
          ? { snapshot, expires } : { query, fingerprint: fingerprint(schema), expires });
        snapshot = undefined;
        expire();
        return info;
      } finally {
        if (snapshot) { release(snapshot); }
        discovering--;
      }
    },
    async *doGet({ signal }, request) {
      signal.throwIfAborted();
      const result = take(request);
      if ("snapshot" in result) {
        yield* messages(result.snapshot, signal);
        return;
      }
      const output = "arrowStream" in result.query
        ? messages(await awaitWithSignal(result.query.arrowStream({ signal }), signal), signal)
        : batchQueryMessages(result.query, signal, limits);
      let first = true;
      for await (const message of output) {
        if (first && result.fingerprint !== fingerprint(framedHeader(message.dataHeader))) {
          throw failure(status.FAILED_PRECONDITION, "The query schema changed after discovery.");
        }
        first = false;
        yield message;
      }
    },
  }, {
    listActions() {
      return [ActionType.create({ type: "CancelFlightInfo", description: "Release a pending report ticket." })];
    },
    doAction({ signal }, action) {
      signal.throwIfAborted();
      if (action.type !== "CancelFlightInfo") { throw failure(status.UNIMPLEMENTED, "Unknown Flight action."); }
      let info: FlightInfo | undefined;
      try {
        info = CancelFlightInfoRequest.decode(action.body).info;
      } catch {
        throw failure(status.INVALID_ARGUMENT, "Invalid CancelFlightInfo request.");
      }
      const endpoint = info?.endpoint;
      if (endpoint?.length !== 1 || !endpoint[0]?.ticket) {
        throw failure(status.INVALID_ARGUMENT, "Expected one report ticket.");
      }
      take(endpoint[0].ticket);
      return [Result.create({
        body: CancelFlightInfoResult.encode({ status: CancelStatus.CANCEL_STATUS_CANCELLED }),
      })];
    },
  });
}
