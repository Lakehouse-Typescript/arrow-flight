import {
  createIPCMessageReader, createIPCMessageWriter, DictionaryVector, openIPCFile,
  readIPCStream, RecordBatch, schemaEquals, type Schema,
} from "arrow-typescript";
import { FlightData, type FlightDescriptor } from "../generated/Flight_pb.js";
import { iterateWithSignal } from "./async.js";
import { validateFlightMessage, validateIpcStream, type ArrowIpcReadLimits } from "./ipc-validation.js";

export type { ArrowIpcReadLimits } from "./ipc-validation.js";

export interface DecodeFlightBatchesOptions extends ArrowIpcReadLimits {
  /** Require an Arrow schema even for a result with zero batches. */
  readonly requireSchema?: boolean;
}

export interface EncodeFlightBatchesOptions {
  readonly schema?: Schema;
  readonly descriptor?: FlightDescriptor;
  readonly appMetadata?: Uint8Array;
  readonly signal?: AbortSignal;
}

export async function* encodeFlightBatches(
  batches: AsyncIterable<RecordBatch> | Iterable<RecordBatch>,
  options: EncodeFlightBatchesOptions = {},
): AsyncGenerator<FlightData, void, unknown> {
  const input = iterateWithSignal(batches, options.signal);
  try {
    options.signal?.throwIfAborted();
    // A supplied schema must be sent before waiting for the first input batch.
    const first = options.schema ? undefined : (await input.next()).value;
    const schema = options.schema ?? first?.schema;
    if (!schema) throw new Error("A schema is required to encode an empty Flight batch stream.");
    const dictionaryColumns = schema.fields.filter((f, i) =>
      f.type === "utf8" && first && first.columns[i] instanceof DictionaryVector).map(f => f.name);
    const writer = createIPCMessageWriter(schema, { dictionaryColumns });
    yield FlightData.create({
      ...(options.descriptor && { flightDescriptor: options.descriptor }),
      dataHeader: writer.schema.header,
      appMetadata: options.appMetadata ?? new Uint8Array(),
    });
    let batch = first;
    for (;;) {
      options.signal?.throwIfAborted();
      if (!batch) {
        const next = await input.next();
        if (next.done) return;
        batch = next.value;
      }
      // Application metadata can come from the advertised Flight schema.
      if (batch.schema !== schema) {
        const fields = batch.schema.fields;
        if (fields.length !== schema.fields.length || schema.fields.some((f, i) =>
          f.name !== fields[i]!.name || f.nullable !== fields[i]!.nullable || !schemaEquals(f.type, fields[i]!.type))) {
          throw new Error("All Flight batches must use the stream schema.");
        }
        batch = new RecordBatch(schema, batch.columns, batch.numRows, batch.metadata);
      }
      for (const { header, body } of writer.write(batch)) {
        options.signal?.throwIfAborted();
        yield FlightData.create({ dataHeader: header, dataBody: body });
      }
      batch = undefined;
    }
  } finally {
    await input.return();
  }
}

export function flightSchemaToIpc(schema: Schema): Uint8Array {
  const { header } = createIPCMessageWriter(schema).schema;
  const bytes = new Uint8Array(8 + header.length);
  const view = new DataView(bytes.buffer);
  view.setInt32(0, -1, true);
  view.setInt32(4, header.length, true);
  bytes.set(header, 8);
  return bytes;
}

export async function* decodeIpcBatches(
  chunks: AsyncIterable<Uint8Array> | Iterable<Uint8Array>,
  signal?: AbortSignal,
  limits?: DecodeFlightBatchesOptions,
): AsyncGenerator<RecordBatch, void, unknown> {
  const input = validateIpcStream(iterateWithSignal(chunks, signal), limits);
  try {
    const first = await input.next();
    if (first.done) {
      if (limits?.requireSchema) throw new Error("Arrow IPC stream ended without a schema.");
      return;
    }
    // The validator yields a complete file or a stream prefix followed by frames.
    if (first.value[0] === 65 && first.value[1] === 82 && first.value.length > 8) {
      const file = openIPCFile(first.value, limits);
      for (let i = 0; i < file.numRecordBatches; i++) {
        signal?.throwIfAborted();
        yield file.readBatch(i);
      }
      return;
    }
    const prefix = first.value;
    async function* stream() {
      yield prefix;
      yield* input;
    }
    for await (const batch of readIPCStream(stream(), limits)) yield batch;
  } finally {
    await input.return(undefined);
  }
}

export async function* decodeFlightBatches(
  messages: AsyncIterable<FlightData> | Iterable<FlightData>,
  signal?: AbortSignal,
  limits?: DecodeFlightBatchesOptions,
): AsyncGenerator<RecordBatch, void, unknown> {
  const reader = createIPCMessageReader(limits);
  for await (const { dataHeader, dataBody } of iterateWithSignal(messages, signal)) {
    if (!dataHeader.length) {
      if (dataBody.length) throw new Error("Arrow Flight data body requires a message header.");
      continue;
    }
    validateFlightMessage(dataHeader, dataBody, limits);
    const batch = reader.read(dataHeader, dataBody);
    if (batch) yield batch;
  }
  if (limits?.requireSchema && !reader.schema) throw new Error("Arrow Flight stream ended without a schema.");
}

export async function flightSchemaFromIpc(
  schemaBytes: Uint8Array, limits?: ArrowIpcReadLimits,
): Promise<Schema> {
  const input = validateIpcStream(iterateWithSignal([schemaBytes]), limits);
  try {
    const first = await input.next();
    if (!first.done && first.value.length > 8) return openIPCFile(first.value, limits).schema;
    const header = await input.next();
    if (!header.done) {
      const reader = createIPCMessageReader(limits);
      reader.read(header.value, new Uint8Array());
      if (reader.schema) return reader.schema;
    }
    throw new Error("Invalid Arrow IPC schema.");
  } finally {
    await input.return(undefined);
  }
}
