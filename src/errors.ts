import type { ServiceError } from "@grpc/grpc-js";

export class FlightError extends Error {
  readonly code: number;
  readonly details: string;
  readonly metadata: ServiceError["metadata"];

  constructor(error: ServiceError) {
    super(error.details || error.message, { cause: error });
    this.name = "FlightError";
    this.code = error.code;
    this.details = error.details;
    this.metadata = error.metadata;
  }
}
