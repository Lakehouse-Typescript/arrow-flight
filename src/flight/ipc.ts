import {
  createIPCMessageReader, createIPCMessageWriter, DictionaryVector, openIPCFile,
  RecordBatch, schemaEquals, type Schema,
} from "arrow-typescript";
import { FlightData, type FlightDescriptor } from "../generated/Flight_pb.js";
import { iterateWithSignal } from "./async.js";
import { framedHeader, validateFlightMessage, validatedIpcFrames, validateIpcStream, type ArrowIpcReadLimits } from "./ipc-validation.js";

export type { ArrowIpcReadLimits } from "./ipc-validation.js";

export interface DecodeFlightBatchesOptions extends ArrowIpcReadLimits {
  /** Require an Arrow schema even for a result with zero batches. */
  readonly requireSchema?: boolean;
  /** Match the advertised schema before accepting even an empty endpoint. */
  readonly expectedSchema?: Schema;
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
  return framedHeader(header);
}

function checkSchema(actual: Schema | undefined, expected?: Schema) {
  if (expected && !schemaEquals(actual, expected)) {
    throw new Error("Arrow result schema differs from the advertised schema.");
  }
}

export async function* decodeIpcBatches(
  chunks: AsyncIterable<Uint8Array> | Iterable<Uint8Array>,
  signal?: AbortSignal,
  limits?: DecodeFlightBatchesOptions,
): AsyncGenerator<RecordBatch, void, unknown> {
  const reader = createIPCMessageReader(limits);
  for await (const frame of validatedIpcFrames(iterateWithSignal(chunks, signal), limits, "file")) {
    if (frame.kind === "file") {
      const file = openIPCFile(frame.file, limits);
      checkSchema(file.schema, limits?.expectedSchema);
      for (let i = 0; i < file.numRecordBatches; i++) {
        signal?.throwIfAborted();
        yield file.readBatch(i);
      }
      return;
    }
    if (frame.kind === "end") { break; }
    const batch = reader.read(frame.header, frame.body);
    if (frame.type === 1) { checkSchema(reader.schema, limits?.expectedSchema); }
    if (batch) { yield batch; }
  }
  if ((limits?.requireSchema || limits?.expectedSchema) && !reader.schema) {
    throw new Error("Arrow IPC stream ended without a schema.");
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
    const type = validateFlightMessage(dataHeader, dataBody, limits);
    // Buffer.slice aliases the wire bytes. Keep Arrow's Uint8Array.slice copy semantics.
    const body = Buffer.isBuffer(dataBody)
      ? new Uint8Array(dataBody.buffer, dataBody.byteOffset, dataBody.byteLength)
      : dataBody;
    const batch = reader.read(dataHeader, body);
    if (type === 1) { checkSchema(reader.schema, limits?.expectedSchema); }
    if (batch) { yield batch; }
  }
  if ((limits?.requireSchema || limits?.expectedSchema) && !reader.schema) {
    throw new Error("Arrow Flight stream ended without a schema.");
  }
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
