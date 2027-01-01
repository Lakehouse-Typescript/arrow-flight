import { flightDecoder, Ticket, type FlightData, type FlightMessages, type MessageCodec } from "arrow-flight";

export const codec: MessageCodec<Ticket> = Ticket;
export function decode(bytes: Uint8Array) {
  const ticket: FlightMessages["Ticket"] = flightDecoder("Ticket")(bytes);
  const body: Uint8Array = flightDecoder("FlightData")(bytes).dataBody;
  const explicit: FlightData = flightDecoder<FlightData>("FlightData")(bytes);
  // @ts-expect-error Ticket messages only have ticket bytes.
  void ticket.dataBody;
  return { ticket, body, explicit };
}

const dynamic = flightDecoder("other");
// @ts-expect-error A dynamic message name needs an explicit result type.
export const decodeUnknown: (bytes: Uint8Array) => Ticket = dynamic;
