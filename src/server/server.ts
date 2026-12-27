import {
  Server,
  ServerCredentials,
  status,
  type ServerOptions,
  type ServerCredentials as ServerCredentialsType,
  type ServerDuplexStream,
  type ServerUnaryCall,
  type ServerWritableStream,
  type UntypedServiceImplementation,
} from "@grpc/grpc-js";
import {
  Action,
  ActionType,
  Criteria,
  FlightData,
  FlightDescriptor,
  FlightInfo,
  HandshakeRequest,
  HandshakeResponse,
  PollInfo,
  PutResult,
  Result,
  SchemaResult,
  Ticket,
} from "../generated/Flight_pb.js";
import { createFlightServiceDefinition, DEFAULT_MAX_GRPC_MESSAGE_LENGTH } from "../flight/codec.js";
import { awaitWithSignal, iterateWithSignal } from "../flight/async.js";
import type { FlightCallContext, FlightProducer, FlightStream } from "./producer.js";

export interface FlightServerTlsOptions {
  readonly privateKey: Uint8Array;
  readonly certChain: Uint8Array;
  readonly rootCerts?: Uint8Array;
  readonly requireClientCertificate?: boolean;
}

export interface FlightServerOptions {
  readonly credentials?: ServerCredentialsType;
  readonly tls?: FlightServerTlsOptions;
  readonly serverOptions?: ServerOptions;
}

function serverCredentials(options: FlightServerOptions): ServerCredentialsType {
  if (options.credentials !== undefined) return options.credentials;
  if (options.tls === undefined) return ServerCredentials.createInsecure();
  return ServerCredentials.createSsl(
    options.tls.rootCerts === undefined ? null : Buffer.from(options.tls.rootCerts),
    [{ private_key: Buffer.from(options.tls.privateKey), cert_chain: Buffer.from(options.tls.certChain) }],
    options.tls.requireClientCertificate ?? false,
  );
}

function grpcError(error: unknown): Error & { code: number; details: string } {
  if (typeof error === "object" && error !== null && "code" in error && typeof error.code === "number") {
    const value = error as Error & { code: number; details?: string };
    return Object.assign(value, { details: value.details ?? value.message });
  }
  const message = error instanceof Error ? error.message : String(error);
  return Object.assign(new Error(message), { code: status.UNKNOWN, details: message });
}

function contextFor(call: ServerUnaryCall<unknown, unknown> | ServerWritableStream<unknown, unknown> | ServerDuplexStream<unknown, unknown>): FlightCallContext {
  const controller = new AbortController();
  (call as unknown as { on(event: "cancelled", listener: () => void): unknown })
    .on("cancelled", () => controller.abort(new Error("Flight request was cancelled.")));
  return {
    metadata: call.metadata,
    sendMetadata: (metadata) => call.sendMetadata(metadata),
    peer: call.getPeer(),
    deadline: call.getDeadline(),
    signal: controller.signal,
  };
}

function requestMessages<Request, Response>(call: ServerDuplexStream<Request, Response>): AsyncIterable<Request> {
  // Preserve the writable response side after request iteration reaches EOF.
  return call.iterator({ destroyOnReturn: false });
}

function failStream<Request, Response>(
  call: ServerWritableStream<Request, Response> | ServerDuplexStream<Request, Response>,
  error: unknown,
): void {
  if (call.destroyed) return;

  const failure = grpcError(error);
  if (typeof call.emit === "function") call.emit("error", failure);
  else call.destroy(failure);
}

async function waitForDrain<Request, Response>(
  call: ServerWritableStream<Request, Response> | ServerDuplexStream<Request, Response>,
  signal: AbortSignal,
): Promise<void> {
  if (signal.aborted) throw signal.reason ?? new Error("Flight request was cancelled.");
  if (call.destroyed) throw new Error("Flight stream closed before draining.");

  await new Promise<void>((resolve, reject) => {
    let settled = false;
    const cleanup = () => {
      call.removeListener("drain", onDrain);
      call.removeListener("close", onClose);
      call.removeListener("error", onError);
      signal.removeEventListener("abort", onAbort);
    };
    const settle = (error?: unknown) => {
      if (settled) return;
      settled = true;
      cleanup();
      if (error === undefined) resolve();
      else reject(error);
    };
    const onDrain = () => settle();
    const onClose = () => settle(signal.reason ?? new Error("Flight stream closed before draining."));
    const onError = (error: unknown) => settle(error);
    const onAbort = () => settle(signal.reason ?? new Error("Flight request was cancelled."));

    call.once("drain", onDrain);
    call.once("close", onClose);
    call.once("error", onError);
    signal.addEventListener("abort", onAbort, { once: true });

    if (signal.aborted) onAbort();
    else if (call.destroyed) onClose();
  });
}

async function writeStream<Request, Response>(
  call: ServerWritableStream<Request, Response> | ServerDuplexStream<Request, Response>,
  result: FlightStream<Response> | Promise<FlightStream<Response>>,
  context: FlightCallContext,
): Promise<void> {
  try {
    const stream = await awaitWithSignal(result, context.signal);
    for await (const value of iterateWithSignal(stream, context.signal)) {
      context.signal.throwIfAborted();
      if (!call.write(value)) await waitForDrain(call, context.signal);
    }
    call.end();
  } catch (error) {
    if (context.signal.aborted || call.destroyed || call.writableEnded) return;
    failStream(call, error);
  }
}

function unary<Request, Response>(
  call: ServerUnaryCall<Request, Response>,
  callback: (error: Error | null, value?: Response) => void,
  run: (context: FlightCallContext, request: Request) => Response | Promise<Response>,
): void {
  const context = contextFor(call);
  Promise.resolve()
    .then(() => run(context, call.request))
    .then((value) => callback(null, value), (error: unknown) => callback(grpcError(error)));
}

export class FlightServer {
  readonly producer: FlightProducer;
  private readonly server: Server;
  private readonly credentials: ServerCredentialsType;
  private boundAddress: string | undefined;
  private starting: Promise<number> | undefined;
  private closing: Promise<void> | undefined;
  private closed = false;

  constructor(producer: FlightProducer, options: FlightServerOptions = {}) {
    this.producer = producer;
    this.credentials = serverCredentials(options);
    this.server = new Server({
      "grpc.max_receive_message_length": DEFAULT_MAX_GRPC_MESSAGE_LENGTH,
      "grpc.max_send_message_length": DEFAULT_MAX_GRPC_MESSAGE_LENGTH,
      ...options.serverOptions,
    });
    const receiveLength = options.serverOptions?.["grpc.max_receive_message_length"] ?? DEFAULT_MAX_GRPC_MESSAGE_LENGTH;
    this.server.addService(createFlightServiceDefinition(receiveLength), this.implementation() as UntypedServiceImplementation);
  }

  private implementation(): Record<string, (...args: never[]) => void> {
    const producer = this.producer;
    return {
      handshake: (call: ServerDuplexStream<HandshakeRequest, HandshakeResponse>) => {
        const context = contextFor(call);
        if (producer.handshake === undefined) {
          failStream(call, { code: status.UNIMPLEMENTED, message: "Handshake is not implemented." });
          return;
        }
        void writeStream(call, Promise.resolve().then(() => producer.handshake!(context, requestMessages(call))), context);
      },
      listFlights: (call: ServerWritableStream<Criteria, FlightInfo>) => {
        const context = contextFor(call);
        if (producer.listFlights === undefined) {
          failStream(call, { code: status.UNIMPLEMENTED, message: "ListFlights is not implemented." });
          return;
        }
        void writeStream(call, Promise.resolve().then(() => producer.listFlights!(context, call.request)), context);
      },
      getFlightInfo: (call: ServerUnaryCall<FlightDescriptor, FlightInfo>, callback: (error: Error | null, value?: FlightInfo) => void) => {
        if (producer.getFlightInfo === undefined) {
          callback(grpcError({ code: status.UNIMPLEMENTED, message: "GetFlightInfo is not implemented." }));
          return;
        }
        unary(call, callback, producer.getFlightInfo.bind(producer));
      },
      pollFlightInfo: (call: ServerUnaryCall<FlightDescriptor, PollInfo>, callback: (error: Error | null, value?: PollInfo) => void) => {
        if (producer.pollFlightInfo === undefined) {
          callback(grpcError({ code: status.UNIMPLEMENTED, message: "PollFlightInfo is not implemented." }));
          return;
        }
        unary(call, callback, producer.pollFlightInfo.bind(producer));
      },
      getSchema: (call: ServerUnaryCall<FlightDescriptor, SchemaResult>, callback: (error: Error | null, value?: SchemaResult) => void) => {
        if (producer.getSchema === undefined) {
          callback(grpcError({ code: status.UNIMPLEMENTED, message: "GetSchema is not implemented." }));
          return;
        }
        unary(call, callback, producer.getSchema.bind(producer));
      },
      doGet: (call: ServerWritableStream<Ticket, FlightData>) => {
        const context = contextFor(call);
        if (producer.doGet === undefined) {
          failStream(call, { code: status.UNIMPLEMENTED, message: "DoGet is not implemented." });
          return;
        }
        void writeStream(call, Promise.resolve().then(() => producer.doGet!(context, call.request)), context);
      },
      doPut: (call: ServerDuplexStream<FlightData, PutResult>) => {
        const context = contextFor(call);
        if (producer.doPut === undefined) {
          failStream(call, { code: status.UNIMPLEMENTED, message: "DoPut is not implemented." });
          return;
        }
        void writeStream(call, Promise.resolve().then(() => producer.doPut!(context, requestMessages(call))), context);
      },
      doExchange: (call: ServerDuplexStream<FlightData, FlightData>) => {
        const context = contextFor(call);
        if (producer.doExchange === undefined) {
          failStream(call, { code: status.UNIMPLEMENTED, message: "DoExchange is not implemented." });
          return;
        }
        void writeStream(call, Promise.resolve().then(() => producer.doExchange!(context, requestMessages(call))), context);
      },
      doAction: (call: ServerWritableStream<Action, Result>) => {
        const context = contextFor(call);
        if (producer.doAction === undefined) {
          failStream(call, { code: status.UNIMPLEMENTED, message: "DoAction is not implemented." });
          return;
        }
        void writeStream(call, Promise.resolve().then(() => producer.doAction!(context, call.request)), context);
      },
      listActions: (call: ServerWritableStream<import("../generated/Flight_pb.js").Empty, ActionType>) => {
        const context = contextFor(call);
        if (producer.listActions === undefined) {
          failStream(call, { code: status.UNIMPLEMENTED, message: "ListActions is not implemented." });
          return;
        }
        void writeStream(call, Promise.resolve().then(() => producer.listActions!(context)), context);
      },
    } as unknown as Record<string, (...args: never[]) => void>;
  }

  start(address: string): Promise<number> {
    if (this.closed || this.closing !== undefined) return Promise.reject(new Error("Flight server is closed."));
    if (this.boundAddress !== undefined || this.starting !== undefined) {
      return Promise.reject(new Error("Flight server has already started."));
    }
    const starting = new Promise<number>((resolve, reject) => {
      this.server.bindAsync(address, this.credentials, (error, port) => {
        if (error !== null) {
          reject(error);
          return;
        }
        if (this.closed) {
          this.server.forceShutdown();
          reject(new Error("Flight server is closed."));
          return;
        }
        this.boundAddress = address;
        resolve(port);
      });
    });
    this.starting = starting.finally(() => { this.starting = undefined; });
    return this.starting;
  }

  /** Calls `close()` at the end of an `await using` scope. */
  [Symbol.asyncDispose](): Promise<void> {
    return this.close();
  }

  close(): Promise<void> {
    if (this.closing !== undefined) return this.closing;
    if (this.closed) return Promise.resolve();
    this.closing = (async () => {
      if (this.starting !== undefined) await this.starting.catch(() => undefined);
      try {
        await new Promise<void>((resolve, reject) => {
          this.server.tryShutdown((error) => {
            if (error !== undefined) {
              this.server.forceShutdown();
              reject(error);
            } else resolve();
          });
        });
      } finally {
        this.closed = true;
      }
    })();
    return this.closing;
  }

  forceShutdown(): void {
    this.closed = true;
    this.server.forceShutdown();
  }
}
