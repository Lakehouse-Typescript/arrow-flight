import type { RecordBatch, Schema } from "arrow-typescript";
import type { FlightCallOptions } from "../flight/client.js";
import { flightSchemaFromIpc } from "../flight/ipc.js";
import type { FlightSqlClient } from "./client.js";

/** One query result. The first pull opens DoGet and close releases unused tickets. */
export interface FlightSqlQueryStream extends AsyncIterableIterator<RecordBatch>, AsyncDisposable {
  readonly schema: Schema;
  close(): Promise<void>;
  return(): Promise<IteratorReturnResult<undefined>>;
}

export async function openQueryStream(
  client: FlightSqlClient, query: string, transactionId: Uint8Array | undefined, options: FlightCallOptions,
): Promise<FlightSqlQueryStream> {
  const info = await client.execute(query, transactionId, options);
  async function cancel() {
    if (!info.endpoint.length) { return; }
    // CancelFlightInfo is optional. Use a fresh, bounded call after caller cancellation.
    await client.cancelFlightInfo(info, {
      ...(options.metadata && { metadata: options.metadata }),
      ...(options.callOptions && { callOptions: options.callOptions }),
      signal: AbortSignal.timeout(1000),
    }).catch(() => undefined);
  }
  let schema: Schema;
  try {
    schema = info.schema.byteLength
      ? await flightSchemaFromIpc(info.schema, options.ipcLimits)
      : await client.getQuerySchema(query, transactionId, options);
    options.signal?.throwIfAborted();
  } catch (error) {
    await cancel();
    throw error;
  }

  const stop = new AbortController();
  const signal = options.signal ? AbortSignal.any([options.signal, stop.signal]) : stop.signal;
  const batches = client.queryBatches(info, { ...options, expectedSchema: schema, signal });
  let started = false;
  let finished = false;
  let closing: Promise<void> | undefined;

  async function finish() {
    options.signal?.removeEventListener("abort", onAbort);
    stop.abort();
    await batches.return();
    if (!finished && (!started || info.endpoint.length > 1)) { await cancel(); }
  }

  function close() { return closing ??= finish(); }
  function onAbort() { void close().catch(() => undefined); }
  options.signal?.addEventListener("abort", onAbort, { once: true });

  const stream: FlightSqlQueryStream = {
    schema, close, [Symbol.asyncDispose]: close,
    [Symbol.asyncIterator]() { return this; },
    async next() {
      options.signal?.throwIfAborted();
      if (closing) { return { done: true, value: undefined }; }
      started = true;
      try {
        const result = await batches.next();
        if (result.done) {
          finished = true;
          await close();
        }
        return result;
      } catch (error) {
        await close();
        throw error;
      }
    },
    async return() {
      await close();
      return { done: true, value: undefined };
    },
  };
  return stream;
}
