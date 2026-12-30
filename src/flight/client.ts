import {
  ChannelCredentials,
  Metadata,
  type CallOptions,
  type ChannelOptions,
  type ClientDuplexStream,
  type ClientReadableStream,
  type ClientUnaryCall,
  type ServiceError,
} from "@grpc/grpc-js";
import type { RecordBatch, Schema } from "arrow-typescript";
import {
  Action,
  BasicAuth,
  CancelFlightInfoRequest,
  CancelFlightInfoResult,
  Criteria,
  Empty,
  FlightData,
  FlightDescriptor,
  FlightEndpoint,
  FlightDescriptor_DescriptorType,
  FlightInfo,
  HandshakeRequest,
  HandshakeResponse,
  PollInfo,
  PutResult,
  RenewFlightEndpointRequest,
  Result,
  SchemaResult,
  Ticket,
} from "../generated/Flight_pb.js";
import { FlightError } from "../errors.js";
import { decodeFlightBatches, decodeIpcBatches, encodeFlightBatches, type ArrowIpcReadLimits } from "./ipc.js";
import { FlightGrpcClient } from "./grpc-client.js";
import { DEFAULT_MAX_GRPC_MESSAGE_LENGTH } from "./codec.js";
import { awaitWithSignal, iterateWithSignal } from "./async.js";

export interface FlightTlsOptions {
  readonly rootCerts?: Uint8Array;
  readonly privateKey?: Uint8Array;
  readonly certChain?: Uint8Array;
}

export interface FlightClientOptions {
  readonly credentials?: ChannelCredentials;
  readonly tls?: boolean | FlightTlsOptions;
  readonly channelOptions?: ChannelOptions;
  readonly metadata?: Metadata;
  /** Configure credentials and metadata for a remote endpoint explicitly. */
  readonly endpointOptions?: (uri: string, options: FlightCallOptions) => FlightClientOptions | Promise<FlightClientOptions>;
}

export interface FlightCallOptions {
  readonly metadata?: Metadata;
  /** Receives the initial gRPC response metadata for this call. */
  readonly responseMetadata?: Metadata;
  readonly callOptions?: CallOptions;
  /** Limits used when decoding this call's Arrow schema and result batches. */
  readonly ipcLimits?: ArrowIpcReadLimits;
  readonly signal?: AbortSignal;
}

export interface FlightBatchReadOptions extends FlightCallOptions {
  /** Require every endpoint to return this Arrow schema, including empty endpoints. */
  readonly expectedSchema?: Schema;
}

export interface FlightBatchOptions extends FlightCallOptions {
  readonly schema?: Schema;
  /** Descriptor for the first DoExchange message. */
  readonly descriptor?: FlightDescriptor;
}

const HTTP_ERROR_BODY_LIMIT = 4096;
const HTTP_ERROR_BODY_TIMEOUT_MS = 250;
const ARROW_STREAM = "application/vnd.apache.arrow.stream";
const ARROW_FILE = "application/vnd.apache.arrow.file";
const OCTET_STREAM = "application/octet-stream";
const HTTP_ARROW_ACCEPT = `${ARROW_STREAM}, ${ARROW_FILE};q=0.9, ${OCTET_STREAM};q=0.8`;

// Cleanup may race a disconnected peer. Preserve the original status or decoding error.
async function cancelBody(body: ReadableStream | ReadableStreamDefaultReader | null): Promise<void> {
  try { await body?.cancel(); } catch { /* already closed */ }
}

async function httpErrorBody(response: Response): Promise<string> {
  const reader = response.body?.getReader();
  if (reader === undefined) return "";
  const chunks: Uint8Array[] = [];
  let length = 0;
  const timeout = setTimeout(() => { void cancelBody(reader); }, HTTP_ERROR_BODY_TIMEOUT_MS);
  try {
    while (length < HTTP_ERROR_BODY_LIMIT) {
      const { done, value } = await reader.read();
      if (done) break;
      const chunk = value.subarray(0, HTTP_ERROR_BODY_LIMIT - length);
      chunks.push(chunk);
      length += chunk.byteLength;
    }
  } catch {
    // The status remains useful when the diagnostic body ends early.
  } finally {
    clearTimeout(timeout);
    await cancelBody(reader);
    reader.releaseLock();
  }
  return new TextDecoder().decode(Buffer.concat(chunks, length));
}

function credentials(options: FlightClientOptions): ChannelCredentials {
  if (options.credentials !== undefined) return options.credentials;
  if (options.tls === undefined || options.tls === false) return ChannelCredentials.createInsecure();
  if (options.tls === true) return ChannelCredentials.createSsl();
  const { rootCerts, privateKey, certChain } = options.tls;
  return ChannelCredentials.createSsl(
    rootCerts === undefined ? undefined : Buffer.from(rootCerts),
    privateKey === undefined ? undefined : Buffer.from(privateKey),
    certChain === undefined ? undefined : Buffer.from(certChain),
  );
}

function bindAbort<T extends ClientReadableStream<unknown> | ClientDuplexStream<unknown, unknown>>(
  stream: T,
  signal?: AbortSignal,
): T {
  if (signal === undefined) return stream;
  const cancel = (): void => stream.cancel();
  if (signal.aborted) {
    cancel();
    return stream;
  }
  signal.addEventListener("abort", cancel, { once: true });
  stream.once("close", () => signal.removeEventListener("abort", cancel));
  return stream;
}

function captureResponseMetadata<T extends ClientUnaryCall | ClientReadableStream<unknown>>(
  call: T,
  target?: Metadata,
): T {
  if (target !== undefined) call.once("metadata", (metadata: Metadata) => target.merge(metadata));
  return call;
}

function unaryCall<T>(
  start: (callback: (error: Error | null, response?: T) => void) => ClientUnaryCall,
  responseName: string,
  signal?: AbortSignal,
  responseMetadata?: Metadata,
): Promise<T> {
  return new Promise((resolve, reject) => {
    signal?.throwIfAborted();
    let call: ClientUnaryCall | undefined;
    const onAbort = () => {
      call?.cancel();
      reject(signal?.reason);
    };
    signal?.addEventListener("abort", onAbort, { once: true });
    try {
      call = captureResponseMetadata(start((error, response) => {
        signal?.removeEventListener("abort", onAbort);
        if (error !== null) reject(new FlightError(error as ServiceError));
        else if (response === undefined) reject(new Error(`Flight returned no ${responseName} response.`));
        else resolve(response);
      }), responseMetadata);
      if (signal?.aborted) onAbort();
    } catch (error) {
      signal?.removeEventListener("abort", onAbort);
      reject(error);
    }
  });
}

async function waitForDrain<Request, Response>(
  stream: ClientDuplexStream<Request, Response>,
  signal: AbortSignal,
): Promise<void> {
  signal.throwIfAborted();
  await new Promise<void>((resolve, reject) => {
    const cleanup = () => {
      stream.removeListener("drain", onDrain);
      stream.removeListener("error", onError);
      stream.removeListener("close", onClose);
      signal.removeEventListener("abort", onAbort);
    };
    const onDrain = () => { cleanup(); resolve(); };
    const onError = (error: unknown) => { cleanup(); reject(error); };
    const onClose = () => onError(new Error("Flight stream closed before draining."));
    const onAbort = () => onError(signal.reason);
    stream.once("drain", onDrain);
    stream.once("error", onError);
    stream.once("close", onClose);
    signal.addEventListener("abort", onAbort, { once: true });
    if (signal.aborted) onAbort();
    else if (stream.destroyed) onClose();
  });
}

async function* duplexResponses<Request, Response, Output>(
  stream: ClientDuplexStream<Request, Response>,
  requests: (signal: AbortSignal) => AsyncIterable<Request>,
  read: (signal: AbortSignal) => AsyncIterable<Output>,
  signal?: AbortSignal,
): AsyncGenerator<Output, void, unknown> {
  const controller = new AbortController();
  const combined = signal === undefined ? controller.signal : AbortSignal.any([signal, controller.signal]);
  let writeComplete = false;
  let writeFailed = false;
  let writeFailure: unknown;
  let responseFailed = false;
  let responseFailure: unknown;
  let cancelledByWrite = false;
  const onStreamError = (error: unknown) => {
    if (!cancelledByWrite && !responseFailed) {
      responseFailed = true;
      responseFailure = error;
    }
  };
  stream.on("error", onStreamError);
  const writing = (async () => {
    for await (const request of iterateWithSignal(requests(combined), combined)) {
      combined.throwIfAborted();
      if (!stream.write(request)) await waitForDrain(stream, combined);
    }
    combined.throwIfAborted();
    writeComplete = true;
    stream.end();
  })().catch((error: unknown) => {
    if (controller.signal.aborted) return;
    writeFailed = true;
    writeFailure = error;
    cancelledByWrite = true;
    stream.cancel();
  });
  try {
    yield* read(combined);
    if (!writeComplete && !writeFailed) {
      controller.abort(new Error("Flight response closed before the request completed."));
    }
    await writing;
    if (signal?.aborted) throw signal.reason;
    if (writeFailed) throw writeFailure;
    if (!writeComplete) throw controller.signal.reason;
  } catch (error) {
    controller.abort(error);
    stream.cancel();
    await writing;
    if (signal?.aborted) throw signal.reason;
    if (responseFailed && !cancelledByWrite) throw responseFailure;
    if (writeFailed) throw writeFailure;
    throw error;
  } finally {
    controller.abort(new Error("Flight stream closed."));
    stream.cancel();
    await writing;
    stream.removeListener("error", onStreamError);
  }
}

export function pathDescriptor(...path: string[]): FlightDescriptor {
  return FlightDescriptor.create({ type: FlightDescriptor_DescriptorType.PATH, path });
}

export function commandDescriptor(command: Uint8Array): FlightDescriptor {
  return FlightDescriptor.create({ type: FlightDescriptor_DescriptorType.CMD, cmd: command });
}

export function ticket(value: Uint8Array | string): Ticket {
  return Ticket.create({ ticket: typeof value === "string" ? Buffer.from(value) : value });
}

export class FlightClient {
  private readonly grpc: FlightGrpcClient;
  private readonly defaultMetadata: Metadata;
  private readonly clientOptions: FlightClientOptions;

  constructor(address: string, options: FlightClientOptions = {}) {
    this.clientOptions = options;
    this.grpc = new FlightGrpcClient(address, credentials(options), {
      "grpc.max_receive_message_length": DEFAULT_MAX_GRPC_MESSAGE_LENGTH,
      "grpc.max_send_message_length": DEFAULT_MAX_GRPC_MESSAGE_LENGTH,
      ...options.channelOptions,
    });
    this.defaultMetadata = options.metadata?.clone() ?? new Metadata();
  }

  setBearerToken(token: string | Uint8Array): this {
    const value = typeof token === "string" ? token : Buffer.from(token).toString("utf8");
    this.defaultMetadata.set("authorization", `Bearer ${value}`);
    return this;
  }

  setMetadata(key: string, value: string | Buffer): this {
    this.defaultMetadata.set(key, value);
    return this;
  }

  private metadata(options: FlightCallOptions): Metadata {
    const metadata = this.defaultMetadata.clone();
    if (options.metadata !== undefined) {
      for (const key of Object.keys(options.metadata.getMap())) metadata.remove(key);
      metadata.merge(options.metadata);
    }
    return metadata;
  }

  private stream<T extends ClientReadableStream<unknown> | ClientDuplexStream<unknown, unknown>>(
    value: T,
    options: FlightCallOptions,
  ): T {
    // Cancel the RPC when the reader closes the response stream early.
    value.once("close", () => {
      if (!value.readableEnded) value.cancel();
    });
    return captureResponseMetadata(bindAbort(value, options.signal), options.responseMetadata);
  }

  getFlightInfo(descriptor: FlightDescriptor, options: FlightCallOptions = {}): Promise<FlightInfo> {
    return unaryCall((callback) => this.grpc.getFlightInfo(descriptor, this.metadata(options), options.callOptions, callback),
      "FlightInfo", options.signal, options.responseMetadata);
  }

  pollFlightInfo(descriptor: FlightDescriptor, options: FlightCallOptions = {}): Promise<PollInfo> {
    return unaryCall((callback) => this.grpc.pollFlightInfo(descriptor, this.metadata(options), options.callOptions, callback),
      "PollInfo", options.signal, options.responseMetadata);
  }

  getSchema(descriptor: FlightDescriptor, options: FlightCallOptions = {}): Promise<SchemaResult> {
    return unaryCall((callback) => this.grpc.getSchema(descriptor, this.metadata(options), options.callOptions, callback),
      "SchemaResult", options.signal, options.responseMetadata);
  }

  listFlights(criteria: Criteria = Criteria.create(), options: FlightCallOptions = {}): AsyncIterable<FlightInfo> {
    return this.stream(this.grpc.listFlights(criteria, this.metadata(options), options.callOptions), options);
  }

  doGet(request: Ticket, options: FlightCallOptions = {}): AsyncIterable<FlightData> {
    return this.stream(this.grpc.doGet(request, this.metadata(options), options.callOptions), options);
  }

  doGetBatches(request: Ticket, options: FlightBatchReadOptions = {}): AsyncIterable<RecordBatch> {
    return decodeFlightBatches(this.doGet(request, options), options.signal, {
      ...options.ipcLimits, requireSchema: true, ...(options.expectedSchema && { expectedSchema: options.expectedSchema }),
    });
  }

  async *doGetEndpointBatches(endpoint: FlightEndpoint, options: FlightBatchReadOptions = {}): AsyncGenerator<RecordBatch, void, unknown> {
    const locations = endpoint.location?.length ? endpoint.location : [{ uri: "" }];
    for (const [index, { uri }] of locations.entries()) {
      options.signal?.throwIfAborted();
      const last = index === locations.length - 1;
      // Keep headers from a failed attempt out of the selected replica's response.
      const pending = !last && options.responseMetadata ? new Metadata() : undefined;
      const attempt = pending ? { ...options, responseMetadata: pending } : options;
      let delivered = false;
      try {
        for await (const batch of this.locationBatches(uri, endpoint.ticket, attempt)) {
          if (!delivered && pending) options.responseMetadata!.merge(pending);
          delivered = true;
          yield batch;
        }
        if (!delivered && pending) options.responseMetadata!.merge(pending);
        return;
      } catch (error) {
        options.signal?.throwIfAborted();
        // Each location serves the whole result. A retry after delivery would replay rows.
        if (delivered || last) throw error;
      }
    }
  }

  private async *locationBatches(uri: string, request: Ticket | undefined, options: FlightBatchReadOptions): AsyncGenerator<RecordBatch, void, unknown> {
    if (uri === "" || uri.startsWith("arrow-flight-reuse-connection://")) {
      if (request === undefined) throw new Error("Flight endpoint has no ticket for gRPC DoGet.");
      yield* this.doGetBatches(request, options);
      return;
    }
    const endpointOptions = await awaitWithSignal(this.clientOptions.endpointOptions?.(uri, options) ?? {}, options.signal);
    if (/^https?:\/\//i.test(uri)) {
      yield* this.httpEndpointBatches(uri, options, endpointOptions.metadata);
      return;
    }

    const { target, tls } = grpcLocation(uri);
    if (request === undefined) throw new Error("Flight endpoint has no ticket for gRPC DoGet.");
    const remote = new FlightClient(target, {
      ...endpointOptions,
      tls: endpointOptions.tls ?? tls,
    });
    try {
      const { metadata: _metadata, callOptions, ...remaining } = options;
      const { credentials: _credentials, ...safeCallOptions } = callOptions ?? {};
      yield* remote.doGetBatches(request, {
        ...remaining,
        ...(callOptions === undefined ? {} : { callOptions: safeCallOptions }),
      });
    } finally {
      remote.close();
    }
  }

  private async *httpEndpointBatches(uri: string, options: FlightBatchReadOptions, metadata?: Metadata): AsyncGenerator<RecordBatch, void, unknown> {
    const headers = new Headers({ accept: HTTP_ARROW_ACCEPT });
    for (const [key, rawValue] of Object.entries(metadata?.getMap() ?? {})) {
      headers.set(key, Buffer.isBuffer(rawValue) ? rawValue.toString("base64") : rawValue);
    }
    const response = await fetch(uri, {
      headers,
      redirect: "error",
      ...(options.signal === undefined ? {} : { signal: options.signal }),
    });
    if (!response.ok) {
      const body = await httpErrorBody(response);
      throw new Error(`Flight HTTP endpoint returned ${response.status} ${response.statusText}${body ? `: ${body}` : ""}`);
    }
    // This GET requests the entire stream. A byte range can end at a valid batch boundary.
    if (response.status === 206) {
      await cancelBody(response.body);
      throw new Error("Flight HTTP endpoint returned 206 Partial Content for a full stream.");
    }
    const contentType = response.headers.get("content-type")?.split(";")[0]?.trim().toLowerCase();
    if (contentType !== undefined && ![ARROW_STREAM, ARROW_FILE, OCTET_STREAM].includes(contentType)) {
      await cancelBody(response.body);
      throw new Error(`Flight HTTP endpoint returned unsupported content type ${contentType}.`);
    }
    if (response.body === null) throw new Error("Flight HTTP endpoint returned an empty response body.");

    const reader = response.body.getReader();
    const chunks = async function* (): AsyncGenerator<Uint8Array, void, unknown> {
      for (;;) {
        const { done, value } = await reader.read();
        if (done) return;
        yield value;
      }
    };
    try {
      yield* decodeIpcBatches(chunks(), options.signal, {
        ...options.ipcLimits, requireSchema: true, ...(options.expectedSchema && { expectedSchema: options.expectedSchema }),
      });
      // The IPC end marker can arrive before the HTTP response finishes.
      while (!(await reader.read()).done) options.signal?.throwIfAborted();
    } finally {
      if (options.signal?.aborted !== true) await cancelBody(reader);
      reader.releaseLock();
    }
  }

  doPut(options: FlightCallOptions = {}): ClientDuplexStream<FlightData, PutResult> {
    return this.stream(this.grpc.doPut(this.metadata(options), options.callOptions), options);
  }

  async *doPutBatches(
    descriptor: FlightDescriptor,
    batches: AsyncIterable<RecordBatch> | Iterable<RecordBatch>,
    options: FlightBatchOptions = {},
  ): AsyncGenerator<PutResult, void, unknown> {
    const stream = this.doPut(options);
    yield* duplexResponses(stream, (signal) => encodeFlightBatches(batches, {
      descriptor,
      signal,
      ...(options.schema === undefined ? {} : { schema: options.schema }),
    }), () => stream, options.signal);
  }

  doExchange(options: FlightCallOptions = {}): ClientDuplexStream<FlightData, FlightData> {
    return this.stream(this.grpc.doExchange(this.metadata(options), options.callOptions), options);
  }

  async *doExchangeBatches(
    batches: AsyncIterable<RecordBatch> | Iterable<RecordBatch>,
    options: FlightBatchOptions = {},
  ): AsyncGenerator<RecordBatch, void, unknown> {
    const stream = this.doExchange(options);
    yield* duplexResponses(stream, (signal) => encodeFlightBatches(batches, {
      signal,
      ...(options.schema === undefined ? {} : { schema: options.schema }),
      ...(options.descriptor === undefined ? {} : { descriptor: options.descriptor }),
    }), (signal) => decodeFlightBatches(stream, signal, options.ipcLimits), options.signal);
  }

  doAction(action: Action, options: FlightCallOptions = {}): AsyncIterable<Result> {
    return this.stream(this.grpc.doAction(action, this.metadata(options), options.callOptions), options);
  }

  listActions(options: FlightCallOptions = {}): AsyncIterable<import("../generated/Flight_pb.js").ActionType> {
    return this.stream(this.grpc.listActions(Empty.create(), this.metadata(options), options.callOptions), options);
  }

  async *handshake(
    requests: AsyncIterable<HandshakeRequest>,
    options: FlightCallOptions = {},
  ): AsyncGenerator<HandshakeResponse, void, unknown> {
    const stream = this.stream(this.grpc.handshake(this.metadata(options), options.callOptions), options);
    yield* duplexResponses(stream, () => requests, () => stream, options.signal);
  }

  async authenticateBasic(username: string, password: string, options: FlightCallOptions = {}): Promise<HandshakeResponse> {
    const request = HandshakeRequest.create({
      protocolVersion: 0n,
      payload: BasicAuth.encode({ username, password }),
    });
    const metadata = this.metadata(options);
    metadata.set("authorization", `Basic ${Buffer.from(`${username}:${password}`, "utf8").toString("base64")}`);
    const stream = this.grpc.handshake(metadata, options.callOptions);
    let initial: Metadata | undefined;
    let trailing: Metadata | undefined;
    stream.once("metadata", (value: Metadata) => { initial = value; });
    stream.once("status", (value: { metadata: Metadata }) => { trailing = value.metadata; });
    let response: HandshakeResponse | undefined;
    for await (const value of duplexResponses(this.stream(stream, options),
      () => (async function* () { yield request; })(), (signal) => iterateWithSignal(stream, signal), options.signal)) {
      response ??= value;
    }
    const authorization = trailing?.get("authorization")[0] ?? initial?.get("authorization")[0];
    if (typeof authorization === "string" && /^Bearer\s+\S+/i.test(authorization)) {
      this.setMetadata("authorization", authorization);
      return HandshakeResponse.create({ protocolVersion: 0n, payload: Buffer.from(authorization.replace(/^Bearer\s+/i, "")) });
    }
    if (response === undefined) throw new Error("Flight authentication completed without a handshake response.");
    if (response.payload.byteLength > 0) this.setBearerToken(response.payload);
    return response;
  }

  async cancelFlightInfo(info: FlightInfo, options: FlightCallOptions = {}): Promise<CancelFlightInfoResult> {
    const action = Action.create({ type: "CancelFlightInfo", body: CancelFlightInfoRequest.encode({ info }) });
    return firstActionResult(this.doAction(action, options), CancelFlightInfoResult.decode, "CancelFlightInfoResult");
  }

  async renewFlightEndpoint(endpoint: FlightEndpoint, options: FlightCallOptions = {}): Promise<FlightEndpoint> {
    const action = Action.create({ type: "RenewFlightEndpoint", body: RenewFlightEndpointRequest.encode({ endpoint }) });
    return firstActionResult(this.doAction(action, options), FlightEndpoint.decode, "FlightEndpoint");
  }

  /** Calls `close()` at the end of a `using` scope. */
  [Symbol.dispose](): void {
    this.close();
  }

  close(): void {
    this.grpc.close();
  }
}

async function firstActionResult<T>(
  results: AsyncIterable<Result>,
  decode: (bytes: Uint8Array) => T,
  name: string,
): Promise<T> {
  let result: Result | undefined;
  for await (const value of results) result ??= value;
  if (result === undefined) throw new Error(`Flight did not return ${name}.`);
  return decode(result.body);
}

function grpcLocation(uri: string): { target: string; tls: boolean } {
  let parsed: URL;
  try {
    parsed = new URL(uri);
  } catch {
    throw new Error(`Invalid Flight endpoint location: ${uri}`);
  }

  if (parsed.protocol === "grpc+unix:") {
    if (parsed.pathname.length === 0) throw new Error(`Invalid Unix Flight endpoint location: ${uri}`);
    return { target: `unix://${decodeURIComponent(parsed.pathname)}`, tls: false };
  }
  if (parsed.protocol === "grpc:" || parsed.protocol === "grpc+tcp:") {
    if (parsed.host.length === 0) throw new Error(`Flight endpoint location has no host: ${uri}`);
    return { target: parsed.host, tls: false };
  }
  if (parsed.protocol === "grpc+tls:") {
    if (parsed.host.length === 0) throw new Error(`Flight endpoint location has no host: ${uri}`);
    return { target: parsed.host, tls: true };
  }
  throw new Error(`Unsupported Flight endpoint location scheme: ${parsed.protocol}`);
}
