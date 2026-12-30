import { FlightData, type FlightDescriptor } from "../generated/Flight_pb.js";
import { iterateWithSignal } from "./async.js";
import { framedHeader, type ArrowIpcReadLimits, validateFlightMessage, validatedIpcFrames } from "./ipc-validation.js";

export interface FlightIpcStreamOptions {
  readonly signal?: AbortSignal;
  readonly limits?: ArrowIpcReadLimits;
}

export interface IpcStreamToFlightOptions extends FlightIpcStreamOptions {
  /** Sent once with the schema, including for an empty result. */
  readonly descriptor?: FlightDescriptor;
  readonly appMetadata?: Uint8Array;
}

function checkSchema(type: number, started: boolean): void {
  if (!started && type !== 1) throw new Error("An Arrow IPC stream must start with a schema.");
  if (started && type === 1) throw new Error("An Arrow IPC stream must contain only one schema.");
}

/**
 * Send an Arrow IPC stream as Flight messages. Chunks may split or combine
 * frames. Dictionary updates and record batches keep their encoded buffers.
 */
export function ipcStreamToFlightData(
  chunks: FlightIpcSource, options: IpcStreamToFlightOptions = {},
): AsyncGenerator<FlightData, void, unknown> {
  return flightMessages(chunks, options, "reject");
}

export type FlightIpcSource = Uint8Array | AsyncIterable<Uint8Array> | Iterable<Uint8Array>;

/** Forward an IPC stream as it arrives, or validate a complete IPC file and forward its indexed messages. */
export function ipcToFlightData(
  chunks: FlightIpcSource, options: IpcStreamToFlightOptions = {},
): AsyncGenerator<FlightData, void, unknown> {
  return flightMessages(chunks, options, "messages");
}

async function* flightMessages(
  chunks: FlightIpcSource, options: IpcStreamToFlightOptions, fileMode: "reject" | "messages",
): AsyncGenerator<FlightData, void, unknown> {
  options.signal?.throwIfAborted();
  const source = iterateWithSignal(chunks instanceof Uint8Array ? [chunks] : chunks, options.signal);
  let started = false;
  for await (const frame of validatedIpcFrames(source, options.limits, fileMode)) {
    options.signal?.throwIfAborted();
    if (frame.kind !== "message") break;
    checkSchema(frame.type, started);
    yield FlightData.create({
      dataHeader: frame.header,
      dataBody: frame.body,
      ...(!started && options.descriptor && { flightDescriptor: options.descriptor }),
      ...(!started && options.appMetadata && { appMetadata: options.appMetadata }),
    });
    started = true;
  }
  if (!started) throw new Error("Arrow IPC stream ended without a schema.");
}

/**
 * Reframe one Flight result as Arrow IPC stream bytes. Transport metadata stays
 * in Flight. The reader receives the header first, then the original body.
 */
export async function* flightDataToIpcStream(
  messages: AsyncIterable<FlightData> | Iterable<FlightData>,
  options: FlightIpcStreamOptions = {},
): AsyncGenerator<Uint8Array, void, unknown> {
  options.signal?.throwIfAborted();
  let started = false;
  for await (const { dataHeader, dataBody } of iterateWithSignal(messages, options.signal)) {
    if (!dataHeader.length) {
      if (dataBody.length) throw new Error("Arrow Flight data body requires a message header.");
      continue;
    }
    const type = validateFlightMessage(dataHeader, dataBody, options.limits);
    checkSchema(type, started);
    started = true;
    yield framedHeader(dataHeader);
    options.signal?.throwIfAborted();
    if (dataBody.length) yield dataBody;
  }
  if (!started) throw new Error("Arrow Flight stream ended without a schema.");
  yield Uint8Array.of(255, 255, 255, 255, 0, 0, 0, 0);
}
