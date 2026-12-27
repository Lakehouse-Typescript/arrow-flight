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

/** Match FlightError and optionally narrow its code. */
export function isFlightError<
  Value extends FlightError["code"],
>(
  error: unknown, code: Value, ...others: Value[]
): error is FlightError & { readonly code: Value };
export function isFlightError(
  error: unknown, ...codes: FlightError["code"][]
): error is FlightError;
export function isFlightError(
  error: unknown, ...codes: FlightError["code"][]
): error is FlightError {
  return error instanceof FlightError &&
    (codes.length === 0 || codes.includes(error.code));
}
