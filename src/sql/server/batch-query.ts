import type { RecordBatch, Schema } from "arrow-typescript";
import { awaitWithSignal } from "../../flight/async.js";
import { encodeFlightBatches, flightSchemaToIpc } from "../../flight/ipc.js";
import { validateFlightMessage, type ArrowIpcReadLimits } from "../../flight/ipc-validation.js";

/** A cursor owns its resources from the moment it opens, even before the first pull. */
export interface FlightSqlBatchReader extends AsyncIterable<RecordBatch> {
  readonly schema: Schema;
  /** Closing a reader after iteration or cancellation must be safe. */
  close(): void | PromiseLike<void>;
}

/** A repeatable, schema-first source such as an ADBC statement or database report. */
export interface FlightSqlBatchQuery {
  schema(options: { readonly signal: AbortSignal }): Schema | PromiseLike<Schema>;
  queryStream(options: { readonly signal: AbortSignal }): FlightSqlBatchReader | PromiseLike<FlightSqlBatchReader>;
}

export async function batchQuerySchema(
  query: FlightSqlBatchQuery, signal: AbortSignal, limits?: ArrowIpcReadLimits,
) {
  const schema = await awaitWithSignal(query.schema({ signal }), signal);
  signal.throwIfAborted();
  const bytes = flightSchemaToIpc(schema);
  validateFlightMessage(bytes.subarray(8), new Uint8Array(), limits);
  return bytes;
}

export async function* batchQueryMessages(
  query: FlightSqlBatchQuery, signal: AbortSignal, limits?: ArrowIpcReadLimits,
) {
  const opening = Promise.resolve(query.queryStream({ signal }));
  let reader: FlightSqlBatchReader;
  try {
    reader = await awaitWithSignal(opening, signal);
  } catch (error) {
    // A driver can finish opening after the client has disconnected.
    if (signal.aborted) {
      void opening.then((late) => late.close()).catch(() => undefined);
    }
    throw error;
  }
  try {
    signal.throwIfAborted();
    for await (const message of encodeFlightBatches(reader, { schema: reader.schema, signal })) {
      validateFlightMessage(message.dataHeader, message.dataBody, limits);
      yield message;
    }
  } finally {
    // The first message is the schema. A rejected schema can precede iterator creation.
    await awaitWithSignal(reader.close(), signal);
  }
}
