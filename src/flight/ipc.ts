import { DataType, RecordBatch, util, type Schema } from "apache-arrow";
import { AsyncByteQueue } from "apache-arrow/io/stream";
import { Message } from "apache-arrow/ipc/metadata/message";
import { RecordBatchReader } from "apache-arrow/ipc/reader";
import { RecordBatchStreamWriter } from "apache-arrow/ipc/writer";
import { _InternalEmptyPlaceholderRecordBatch } from "apache-arrow/recordbatch";
import { FlightData, type FlightDescriptor } from "../generated/Flight_pb.js";
import { closeIterator, iterateWithSignal, nextWithSignal } from "./async.js";
import { validateFlightMessage, validateIpcStream, type ArrowIpcReadLimits } from "./ipc-validation.js";

export type { ArrowIpcReadLimits } from "./ipc-validation.js";

class IpcChunkQueue extends AsyncByteQueue {
  takeChunks(): Uint8Array[] {
    return this._values.splice(0).map((chunk) =>
      new Uint8Array(chunk.buffer, chunk.byteOffset, chunk.byteLength).slice(),
    );
  }
}

interface IpcFrame {
  readonly header: Uint8Array;
  readonly body: Uint8Array;
}

function concat(chunks: readonly Uint8Array[]): Uint8Array {
  const length = chunks.reduce((total, chunk) => total + chunk.byteLength, 0);
  const output = new Uint8Array(length);
  let offset = 0;
  for (const chunk of chunks) {
    output.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return output;
}

function readFrames(input: Uint8Array): IpcFrame[] {
  const frames: IpcFrame[] = [];
  const view = new DataView(input.buffer, input.byteOffset, input.byteLength);
  let offset = 0;

  while (offset + 4 <= input.byteLength) {
    const firstLength = view.getInt32(offset, true);
    const continuation = firstLength === -1;
    const prefixLength = continuation ? 8 : 4;
    if (offset + prefixLength > input.byteLength) break;

    const metadataLength = continuation ? view.getInt32(offset + 4, true) : firstLength;
    if (metadataLength === 0) break;
    if (metadataLength < 0) throw new Error("Arrow IPC metadata length is invalid.");

    const headerEnd = offset + prefixLength + metadataLength;
    if (headerEnd > input.byteLength) break;
    const message = Message.decode(input.subarray(offset + prefixLength, headerEnd));
    const bodyEnd = headerEnd + message.bodyLength;
    if (!Number.isSafeInteger(bodyEnd) || bodyEnd > input.byteLength) break;

    frames.push({
      // FlightData.data_header contains the Message flatbuffer, without the
      // length prefix used by a standalone Arrow IPC stream.
      header: input.slice(offset + prefixLength, headerEnd),
      body: input.slice(headerEnd, bodyEnd),
    });
    offset = bodyEnd;
  }

  return frames;
}

function flightData(frame: IpcFrame, descriptor?: FlightDescriptor): FlightData {
  return FlightData.create({
    ...(descriptor === undefined ? {} : { flightDescriptor: descriptor }),
    dataHeader: frame.header,
    appMetadata: new Uint8Array(0),
    dataBody: frame.body,
  });
}

function canonicalSchema(schema: Schema): Schema {
  const bytes = flightSchemaToIpc(schema);
  const message = Message.decode(bytes.subarray(8));
  if (!message.isSchema()) throw new Error("Arrow IPC message does not contain a schema.");
  return message.header();
}

function matchingDecimalTypes(left: DataType, right: DataType): boolean {
  if (left === right) return true;
  if (DataType.isDecimal(left) || DataType.isDecimal(right)) {
    return DataType.isDecimal(left) && DataType.isDecimal(right) &&
      left.scale === right.scale && left.precision === right.precision && left.bitWidth === right.bitWidth;
  }
  if (DataType.isDictionary(left) || DataType.isDictionary(right)) {
    return DataType.isDictionary(left) && DataType.isDictionary(right) &&
      matchingDecimalTypes(left.dictionary, right.dictionary);
  }
  const leftChildren = left.children ?? [];
  const rightChildren = right.children ?? [];
  return leftChildren.length === rightChildren.length &&
    leftChildren.every((field, index) => matchingDecimalTypes(field.type, rightChildren[index]!.type));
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
  const queue = new IpcChunkQueue();
  const iterator = Symbol.asyncIterator in Object(batches)
    ? (batches as AsyncIterable<RecordBatch>)[Symbol.asyncIterator]()
    : (async function* () { yield* batches as Iterable<RecordBatch>; })()[Symbol.asyncIterator]();
  let firstBatch: RecordBatch | undefined;
  let schema = options.schema;
  let completed = false;
  let failed = false;

  try {
    options.signal?.throwIfAborted();
    if (schema === undefined) {
      const first = await nextWithSignal(iterator, options.signal);
      if (first.done) {
        completed = true;
        throw new Error("A schema is required to encode an empty Flight batch stream.");
      }
      firstBatch = first.value;
      schema = firstBatch.schema;
    }

    const writer = new RecordBatchStreamWriter({ autoDestroy: false }).reset(queue, schema);
    const acceptedSchemas = new WeakSet<Schema>([schema]);
    let canonical: Schema | undefined;
    let descriptor = options.descriptor;
    const initialFrames = readFrames(concat(queue.takeChunks()));
    for (const frame of initialFrames) {
      const message = flightData(frame, descriptor);
      if (options.appMetadata !== undefined) message.appMetadata = options.appMetadata;
      yield message;
      descriptor = undefined;
    }

    const writeBatch = (batch: RecordBatch): FlightData[] => {
      options.signal?.throwIfAborted();
      if (!acceptedSchemas.has(batch.schema)) {
        // Arrow's comparator checks the decimal constructor, but not its scale,
        // precision, or bit width. Those parameters affect the stream layout.
        if (schema!.fields.length !== batch.schema.fields.length ||
          !schema!.fields.every((field, index) => matchingDecimalTypes(field.type, batch.schema.fields[index]!.type))) {
          throw new Error("All Flight batches must use the stream schema.");
        }
        // Arrow's comparator can distinguish a decoded type from its concrete
        // subclass. Compare their IPC representations when needed.
        if (!util.compareSchemas(schema!, batch.schema)) {
          canonical ??= canonicalSchema(schema!);
          if (!util.compareSchemas(canonical, canonicalSchema(batch.schema))) {
            throw new Error("All Flight batches must use the stream schema.");
          }
        }
        acceptedSchemas.add(batch.schema);
      }
      const aligned = batch.schema === schema ? batch : new RecordBatch(schema!, batch.data, batch.metadata);
      writer.write(aligned);
      const frames = readFrames(concat(queue.takeChunks()));
      return frames.map((frame) => flightData(frame));
    };

    if (firstBatch !== undefined) {
      for (const message of writeBatch(firstBatch)) yield message;
    }
    for (;;) {
      options.signal?.throwIfAborted();
      const next = await nextWithSignal(iterator, options.signal);
      if (next.done) {
        completed = true;
        break;
      }
      for (const message of writeBatch(next.value)) yield message;
    }

    writer.finish();
    queue.takeChunks();
  } catch (error) {
    failed = true;
    throw error;
  } finally {
    try {
      if (!completed) await closeIterator(iterator, options.signal, failed);
    } finally {
      queue.close();
    }
  }
}

export function flightSchemaToIpc(schema: Schema): Uint8Array {
  const queue = new IpcChunkQueue();
  const writer = new RecordBatchStreamWriter({ autoDestroy: false }).reset(queue, schema);
  try {
    const frame = readFrames(concat(queue.takeChunks()))[0];
    if (!frame) throw new Error("Arrow IPC writer did not produce a schema frame.");
    const prefix = new Uint8Array(8);
    const view = new DataView(prefix.buffer);
    view.setInt32(0, -1, true);
    view.setInt32(4, frame.header.byteLength, true);
    return concat([prefix, frame.header]);
  } finally {
    writer.finish();
    queue.takeChunks();
    queue.close();
  }
}

async function* decodeRecordBatches(
  chunks: AsyncIterable<Uint8Array> | Iterable<Uint8Array>,
  signal?: AbortSignal,
): AsyncGenerator<RecordBatch, void, unknown> {
  let sourceFailed = false;
  let sourceFailure: unknown;
  const completeChunks = async function* (): AsyncGenerator<Uint8Array> {
    try {
      for await (const chunk of iterateWithSignal(chunks, signal)) {
        signal?.throwIfAborted();
        yield chunk;
      }
    } catch (error) {
      if (signal?.aborted) {
        throw error;
      }
      sourceFailed = true;
      sourceFailure = error;
    }
  };
  let reader: RecordBatchReader;
  try {
    reader = await RecordBatchReader.from(completeChunks());
  } catch (error) {
    if (sourceFailed) {
      throw sourceFailure;
    }
    throw error;
  }
  try {
    for await (const batch of reader) {
      signal?.throwIfAborted();
      if (!(batch instanceof _InternalEmptyPlaceholderRecordBatch)) yield batch;
    }
  } catch (error) {
    if (signal?.aborted || !sourceFailed) {
      throw error;
    }
  } finally {
    await reader.return?.();
  }
  if (sourceFailed) {
    throw sourceFailure;
  }
}

export async function* decodeIpcBatches(
  chunks: AsyncIterable<Uint8Array> | Iterable<Uint8Array>,
  signal?: AbortSignal,
  limits?: ArrowIpcReadLimits,
): AsyncGenerator<RecordBatch, void, unknown> {
  yield* decodeRecordBatches(validateIpcStream(iterateWithSignal(chunks, signal), limits), signal);
}

export async function* decodeFlightBatches(
  messages: AsyncIterable<FlightData> | Iterable<FlightData>,
  signal?: AbortSignal,
  limits?: ArrowIpcReadLimits,
): AsyncGenerator<RecordBatch, void, unknown> {
  const bytes = async function* (): AsyncGenerator<Uint8Array> {
    for await (const message of iterateWithSignal(messages, signal)) {
      const headerLength = message.dataHeader.byteLength;
      const bodyLength = message.dataBody.byteLength;
      if (headerLength === 0 && bodyLength !== 0) {
        throw new Error("Arrow Flight data body requires a message header.");
      }
      if (headerLength > 0) {
        validateFlightMessage(message.dataHeader, message.dataBody, limits);
        const prefix = new Uint8Array(8);
        const view = new DataView(prefix.buffer);
        view.setInt32(0, -1, true);
        view.setInt32(4, headerLength, true);
        yield prefix;
        yield message.dataHeader;
      }
      if (message.dataBody.byteLength > 0) yield message.dataBody;
    }
  };
  yield* decodeRecordBatches(bytes(), signal);
}

export async function flightSchemaFromIpc(
  schemaBytes: Uint8Array, limits?: ArrowIpcReadLimits,
): Promise<Schema> {
  const reader = await RecordBatchReader.from(validateIpcStream(iterateWithSignal([schemaBytes]), limits));
  try {
    await reader.open();
    return reader.schema;
  } finally {
    await reader.cancel();
  }
}
