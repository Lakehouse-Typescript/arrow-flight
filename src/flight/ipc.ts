import { util, type RecordBatch, type Schema } from "apache-arrow";
import { AsyncByteQueue } from "apache-arrow/io/stream";
import { Message } from "apache-arrow/ipc/metadata/message";
import { RecordBatchReader } from "apache-arrow/ipc/reader";
import { RecordBatchStreamWriter } from "apache-arrow/ipc/writer";
import { FlightData, type FlightDescriptor } from "../generated/Flight_pb.js";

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

  try {
    if (schema === undefined) {
      const first = await iterator.next();
      if (first.done) throw new Error("A schema is required to encode an empty Flight batch stream.");
      firstBatch = first.value;
      schema = firstBatch.schema;
    }

    const writer = new RecordBatchStreamWriter({ autoDestroy: false }).reset(queue, schema);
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
      if (!util.compareSchemas(batch.schema, schema!)) throw new Error("All Flight batches must use the stream schema.");
      writer.write(batch);
      const frames = readFrames(concat(queue.takeChunks()));
      return frames.map((frame) => flightData(frame));
    };

    if (firstBatch !== undefined) {
      for (const message of writeBatch(firstBatch)) yield message;
    }
    for (;;) {
      options.signal?.throwIfAborted();
      const next = await iterator.next();
      if (next.done) break;
      for (const message of writeBatch(next.value)) yield message;
    }

    writer.finish();
    queue.takeChunks();
  } finally {
    await iterator.return?.();
    queue.close();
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
      for await (const chunk of chunks) {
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
      yield batch;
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
): AsyncGenerator<RecordBatch, void, unknown> {
  yield* decodeRecordBatches(chunks, signal);
}

export async function* decodeFlightBatches(
  messages: AsyncIterable<FlightData> | Iterable<FlightData>,
  signal?: AbortSignal,
): AsyncGenerator<RecordBatch, void, unknown> {
  const bytes = async function* (): AsyncGenerator<Uint8Array> {
    for await (const message of messages) {
      const headerLength = message.dataHeader.byteLength;
      if (headerLength > 0) {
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

export async function flightSchemaFromIpc(schemaBytes: Uint8Array): Promise<Schema> {
  const reader = await RecordBatchReader.from(schemaBytes);
  await reader.open();
  return reader.schema;
}
