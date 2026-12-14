import {
  ChannelCredentials,
  Metadata,
  type CallOptions,
  type ChannelOptions,
  type ClientDuplexStream,
  type ClientReadableStream,
} from "@grpc/grpc-js";
import { once } from "node:events";
import type { RecordBatch, Schema } from "apache-arrow";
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
import { decodeFlightBatches, decodeIpcBatches, encodeFlightBatches } from "./ipc.js";
import { FlightGrpcClient } from "./grpc-client.js";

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
}

export interface FlightCallOptions {
  readonly metadata?: Metadata;
  readonly callOptions?: CallOptions;
  readonly signal?: AbortSignal;
}

export interface FlightBatchOptions extends FlightCallOptions {
  readonly schema?: Schema;
}

const DEFAULT_MAX_GRPC_MESSAGE_LENGTH = 64 * 1024 * 1024;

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

async function writeRequests<Request>(
  stream: ClientDuplexStream<Request, unknown>,
  requests: AsyncIterable<Request>,
  signal?: AbortSignal,
): Promise<void> {
  for await (const request of requests) {
    signal?.throwIfAborted();
    if (!stream.write(request)) await once(stream, "drain");
  }
  stream.end();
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
    if (options.metadata !== undefined) metadata.merge(options.metadata);
    return metadata;
  }

  private stream<T extends ClientReadableStream<unknown> | ClientDuplexStream<unknown, unknown>>(
    value: T,
    options: FlightCallOptions,
  ): T {
    return bindAbort(value, options.signal);
  }

  getFlightInfo(descriptor: FlightDescriptor, options: FlightCallOptions = {}): Promise<FlightInfo> {
    return new Promise((resolve, reject) => {
      this.grpc.getFlightInfo(descriptor, this.metadata(options), options.callOptions, (error, response) => {
        if (error !== null) reject(new FlightError(error as import("@grpc/grpc-js").ServiceError));
        else if (response === undefined) reject(new Error("Flight returned no FlightInfo response."));
        else resolve(response);
      });
    });
  }

  pollFlightInfo(descriptor: FlightDescriptor, options: FlightCallOptions = {}): Promise<PollInfo> {
    return new Promise((resolve, reject) => {
      this.grpc.pollFlightInfo(descriptor, this.metadata(options), options.callOptions, (error, response) => {
        if (error !== null) reject(new FlightError(error as import("@grpc/grpc-js").ServiceError));
        else if (response === undefined) reject(new Error("Flight returned no PollInfo response."));
        else resolve(response);
      });
    });
  }

  getSchema(descriptor: FlightDescriptor, options: FlightCallOptions = {}): Promise<SchemaResult> {
    return new Promise((resolve, reject) => {
      this.grpc.getSchema(descriptor, this.metadata(options), options.callOptions, (error, response) => {
        if (error !== null) reject(new FlightError(error as import("@grpc/grpc-js").ServiceError));
        else if (response === undefined) reject(new Error("Flight returned no SchemaResult response."));
        else resolve(response);
      });
    });
  }

  listFlights(criteria: Criteria = Criteria.create(), options: FlightCallOptions = {}): AsyncIterable<FlightInfo> {
    return this.stream(this.grpc.listFlights(criteria, this.metadata(options), options.callOptions), options);
  }

  doGet(request: Ticket, options: FlightCallOptions = {}): AsyncIterable<FlightData> {
    return this.stream(this.grpc.doGet(request, this.metadata(options), options.callOptions), options);
  }

  doGetBatches(request: Ticket, options: FlightCallOptions = {}): AsyncIterable<RecordBatch> {
    return decodeFlightBatches(this.doGet(request, options), options.signal);
  }

  async *doGetEndpointBatches(endpoint: FlightEndpoint, options: FlightCallOptions = {}): AsyncGenerator<RecordBatch, void, unknown> {
    const ticketValue = endpoint.ticket;
    const locations = endpoint.location ?? [];
    const reusable = locations.some(({ uri }) => uri === "" || uri.startsWith("arrow-flight-reuse-connection://"));
    let delivered = false;
    let lastError: unknown;

    const local = async function* (client: FlightClient): AsyncGenerator<RecordBatch, void, unknown> {
      if (ticketValue === undefined) throw new Error("Flight endpoint has no ticket for gRPC DoGet.");
      for await (const batch of client.doGetBatches(ticketValue, options)) {
        delivered = true;
        yield batch;
      }
    };

    for (const { uri } of locations) {
      if (uri === "" || uri.startsWith("arrow-flight-reuse-connection://")) continue;
      try {
        if (/^https?:\/\//i.test(uri)) {
          for await (const batch of this.httpEndpointBatches(uri, options)) {
            delivered = true;
            yield batch;
          }
          return;
        }

        const { target, tls } = grpcLocation(uri);
        const remoteTls = tls && typeof this.clientOptions.tls === "object"
          ? this.clientOptions.tls
          : tls;
        const remote = new FlightClient(target, {
          ...(this.clientOptions.credentials === undefined ? {} : { credentials: this.clientOptions.credentials }),
          ...(this.clientOptions.channelOptions === undefined ? {} : { channelOptions: this.clientOptions.channelOptions }),
          ...(this.clientOptions.credentials === undefined ? { tls: remoteTls } : {}),
          metadata: this.defaultMetadata,
        });
        try {
          yield* local(remote);
          return;
        } finally {
          remote.close();
        }
      } catch (error) {
        lastError = error;
        if (delivered) throw error;
      }
    }

    if (reusable || locations.length === 0) {
      yield* local(this);
      return;
    }
    if (lastError !== undefined) throw lastError;
    throw new Error("Flight endpoint does not contain a supported location.");
  }

  private async *httpEndpointBatches(uri: string, options: FlightCallOptions): AsyncGenerator<RecordBatch, void, unknown> {
    const headers = new Headers({ accept: "application/vnd.apache.arrow.stream, application/octet-stream;q=0.9" });
    for (const [key, rawValue] of Object.entries(this.metadata(options).getMap())) {
      headers.set(key, Buffer.isBuffer(rawValue) ? rawValue.toString("base64") : rawValue);
    }
    const response = await fetch(uri, {
      headers,
      ...(options.signal === undefined ? {} : { signal: options.signal }),
    });
    if (!response.ok) {
      const body = await response.text().catch(() => "");
      throw new Error(`Flight HTTP endpoint returned ${response.status} ${response.statusText}${body ? `: ${body}` : ""}`);
    }
    const contentType = response.headers.get("content-type")?.split(";")[0]?.trim().toLowerCase();
    if (contentType !== undefined && contentType !== "application/vnd.apache.arrow.stream" && contentType !== "application/octet-stream") {
      throw new Error(`Flight HTTP endpoint returned unsupported content type ${contentType}.`);
    }
    if (response.body === null) throw new Error("Flight HTTP endpoint returned an empty response body.");

    const reader = response.body.getReader();
    const chunks = async function* (): AsyncGenerator<Uint8Array, void, unknown> {
      try {
        for (;;) {
          const { done, value } = await reader.read();
          if (done) return;
          yield value;
        }
      } finally {
        if (options.signal?.aborted !== true) await reader.cancel().catch(() => undefined);
        reader.releaseLock();
      }
    };
    yield* decodeIpcBatches(chunks(), options.signal);
  }

  doPut(options: FlightCallOptions = {}): ClientDuplexStream<FlightData, PutResult> {
    return this.stream(this.grpc.doPut(this.metadata(options), options.callOptions), options);
  }

  doPutBatches(
    descriptor: FlightDescriptor,
    batches: AsyncIterable<RecordBatch> | Iterable<RecordBatch>,
    options: FlightBatchOptions = {},
  ): AsyncIterable<PutResult> {
    const stream = this.doPut(options);
    const write = async (): Promise<void> => {
      for await (const data of encodeFlightBatches(batches, {
        descriptor,
        ...(options.signal === undefined ? {} : { signal: options.signal }),
        ...(options.schema === undefined ? {} : { schema: options.schema }),
      })) {
        if (!stream.write(data)) await once(stream, "drain");
      }
      stream.end();
    };
    let writeFailed = false;
    let writeFailure: unknown;
    let cancelledByWrite = false;
    let responseFailed = false;
    let responseFailure: unknown;
    const onStreamError = (error: unknown): void => {
      if (cancelledByWrite || responseFailed) return;
      responseFailed = true;
      responseFailure = error;
    };
    stream.on("error", onStreamError);
    const writing = write().catch((error: unknown) => {
      writeFailed = true;
      writeFailure = error;
      cancelledByWrite = true;
      stream.cancel();
    });
    return (async function* () {
      try {
        for await (const result of stream) yield result;
        await writing;
        if (writeFailed) throw writeFailure;
      } catch (error) {
        const responseFailedBeforeCancel = responseFailed;
        const responseFailureBeforeCancel = responseFailure;
        const writeFailedBeforeCancel = writeFailed;
        const writeFailureBeforeCancel = writeFailure;
        stream.cancel();
        await writing;
        if (responseFailedBeforeCancel) throw responseFailureBeforeCancel;
        if (writeFailedBeforeCancel) throw writeFailureBeforeCancel;
        throw error;
      } finally {
        stream.cancel();
        await writing;
        stream.removeListener("error", onStreamError);
      }
    })();
  }

  doExchange(options: FlightCallOptions = {}): ClientDuplexStream<FlightData, FlightData> {
    return this.stream(this.grpc.doExchange(this.metadata(options), options.callOptions), options);
  }

  doExchangeBatches(
    batches: AsyncIterable<RecordBatch> | Iterable<RecordBatch>,
    options: FlightBatchOptions = {},
  ): AsyncIterable<RecordBatch> {
    const client = this;
    return (async function* (): AsyncGenerator<RecordBatch, void, unknown> {
      const stream = client.doExchange(options);
      const write = async (): Promise<void> => {
        for await (const data of encodeFlightBatches(batches, {
          ...(options.signal === undefined ? {} : { signal: options.signal }),
          ...(options.schema === undefined ? {} : { schema: options.schema }),
        })) {
          if (!stream.write(data)) await once(stream, "drain");
        }
        stream.end();
      };
      let writeFailed = false;
      let writeFailure: unknown;
      let cancelledByWrite = false;
      let responseFailed = false;
      let responseFailure: unknown;
      const onStreamError = (error: unknown): void => {
        if (cancelledByWrite || responseFailed) return;
        responseFailed = true;
        responseFailure = error;
      };
      stream.on("error", onStreamError);
      const writing = write().catch((error: unknown) => {
        writeFailed = true;
        writeFailure = error;
        cancelledByWrite = true;
        stream.cancel();
      });
      try {
        for await (const batch of decodeFlightBatches(stream, options.signal)) yield batch;
        await writing;
        if (writeFailed) throw writeFailure;
      } catch (error) {
        const responseFailedBeforeCancel = responseFailed;
        const responseFailureBeforeCancel = responseFailure;
        const writeFailedBeforeCancel = writeFailed;
        const writeFailureBeforeCancel = writeFailure;
        stream.cancel();
        await writing;
        if (responseFailedBeforeCancel) throw responseFailureBeforeCancel;
        if (writeFailedBeforeCancel) throw writeFailureBeforeCancel;
        throw error;
      } finally {
        stream.cancel();
        await writing;
        stream.removeListener("error", onStreamError);
      }
    })();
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
    let writeFailed = false;
    let writeFailure: unknown;
    let cancelledByWrite = false;
    let responseFailed = false;
    let responseFailure: unknown;
    const onStreamError = (error: unknown): void => {
      if (cancelledByWrite || responseFailed) return;
      responseFailed = true;
      responseFailure = error;
    };
    stream.on("error", onStreamError);
    const writing = writeRequests(stream, requests, options.signal).catch((error: unknown) => {
      writeFailed = true;
      writeFailure = error;
      cancelledByWrite = true;
      stream.cancel();
    });
    try {
      for await (const response of stream) yield response;
      await writing;
      if (writeFailed) throw writeFailure;
    } catch (error) {
      const responseFailedBeforeCancel = responseFailed;
      const responseFailureBeforeCancel = responseFailure;
      const writeFailedBeforeCancel = writeFailed;
      const writeFailureBeforeCancel = writeFailure;
      stream.cancel();
      await writing;
      if (responseFailedBeforeCancel) throw responseFailureBeforeCancel;
      if (writeFailedBeforeCancel) throw writeFailureBeforeCancel;
      throw error;
    } finally {
      stream.cancel();
      await writing;
      stream.removeListener("error", onStreamError);
    }
  }

  async authenticateBasic(username: string, password: string, options: FlightCallOptions = {}): Promise<HandshakeResponse> {
    const request = HandshakeRequest.create({
      protocolVersion: 0n,
      payload: BasicAuth.encode({ username, password }),
    });
    for await (const response of this.handshake((async function* () { yield request; })(), options)) {
      if (response.payload.byteLength > 0) this.setBearerToken(response.payload);
      return response;
    }
    throw new Error("Flight authentication completed without a handshake response.");
  }

  async cancelFlightInfo(info: FlightInfo, options: FlightCallOptions = {}): Promise<CancelFlightInfoResult> {
    const action = Action.create({ type: "CancelFlightInfo", body: CancelFlightInfoRequest.encode({ info }) });
    return firstActionResult(this.doAction(action, options), CancelFlightInfoResult.decode, "CancelFlightInfoResult");
  }

  async renewFlightEndpoint(endpoint: FlightEndpoint, options: FlightCallOptions = {}): Promise<FlightEndpoint> {
    const action = Action.create({ type: "RenewFlightEndpoint", body: RenewFlightEndpointRequest.encode({ endpoint }) });
    return firstActionResult(this.doAction(action, options), FlightEndpoint.decode, "FlightEndpoint");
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
  for await (const result of results) return decode(result.body);
  throw new Error(`Flight did not return ${name}.`);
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
