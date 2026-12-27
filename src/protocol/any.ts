const encoder = new TextEncoder();
const decoder = new TextDecoder("utf-8", { fatal: true, ignoreBOM: true });

export interface ProtoAny {
  readonly typeUrl: string;
  readonly value: Uint8Array;
}

function varint(value: number): Uint8Array {
  const bytes: number[] = [];
  let remaining = value >>> 0;
  while (remaining > 0x7f) {
    bytes.push((remaining & 0x7f) | 0x80);
    remaining >>>= 7;
  }
  bytes.push(remaining);
  return Uint8Array.from(bytes);
}

function readVarint(bytes: Uint8Array, start: number): { value: number; next: number } {
  let value = 0;
  let shift = 0;
  for (let index = start; index < bytes.length && shift < 35; index++) {
    const byte = bytes[index]!;
    if (shift === 28 && byte > 0x0f) break;
    value |= (byte & 0x7f) << shift;
    if ((byte & 0x80) === 0) return { value: value >>> 0, next: index + 1 };
    shift += 7;
  }
  throw new Error("Invalid protobuf varint in google.protobuf.Any.");
}

function skipVarint(bytes: Uint8Array, start: number): number {
  for (let index = start; index < bytes.length && index < start + 10; index++) {
    const byte = bytes[index]!;
    if (index === start + 9 && byte > 1) break;
    if ((byte & 0x80) === 0) return index + 1;
  }
  throw new Error("Invalid protobuf varint in google.protobuf.Any.");
}

function skipGroup(bytes: Uint8Array, start: number, groupField: number, depth = 0): number {
  if (depth >= 64) throw new Error("Protobuf group nesting is too deep in google.protobuf.Any.");
  let offset = start;
  while (offset < bytes.byteLength) {
    const tag = readVarint(bytes, offset);
    offset = tag.next;
    const field = tag.value >>> 3;
    if (field === 0) throw new Error("Invalid protobuf field in google.protobuf.Any.");
    const wireType = tag.value & 7;

    if (wireType === 4) {
      if (field !== groupField) throw new Error("Mismatched protobuf group in google.protobuf.Any.");
      return offset;
    }
    if (wireType === 0) {
      offset = skipVarint(bytes, offset);
    } else if (wireType === 1) {
      offset += 8;
    } else if (wireType === 2) {
      const length = readVarint(bytes, offset);
      offset = length.next + length.value;
    } else if (wireType === 3) {
      offset = skipGroup(bytes, offset, field, depth + 1);
    } else if (wireType === 5) {
      offset += 4;
    } else {
      throw new Error(`Unsupported protobuf wire type ${wireType} in google.protobuf.Any.`);
    }
    if (offset > bytes.byteLength) throw new Error("Invalid protobuf field in google.protobuf.Any.");
  }
  throw new Error("Unterminated protobuf group in google.protobuf.Any.");
}

function append(...chunks: readonly Uint8Array[]): Uint8Array {
  const result = new Uint8Array(chunks.reduce((length, chunk) => length + chunk.byteLength, 0));
  let offset = 0;
  for (const chunk of chunks) {
    result.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return result;
}

export function encodeAny(typeName: string, value: Uint8Array, typeUrlPrefix = "type.googleapis.com"): Uint8Array {
  const typeUrl = encoder.encode(`${typeUrlPrefix.replace(/\/$/, "")}/${typeName.replace(/^\./, "")}`);
  const urlLength = varint(typeUrl.byteLength);
  return value.byteLength === 0
    ? append(Uint8Array.of(10), urlLength, typeUrl)
    : append(Uint8Array.of(10), urlLength, typeUrl, Uint8Array.of(18), varint(value.byteLength), value);
}

export function decodeAny(bytes: Uint8Array): ProtoAny {
  let typeUrl = "";
  let value: Uint8Array | undefined;
  let offset = 0;

  while (offset < bytes.byteLength) {
    const tag = readVarint(bytes, offset);
    offset = tag.next;
    const field = tag.value >>> 3;
    if (field === 0) throw new Error("Invalid protobuf field in google.protobuf.Any.");
    const wireType = tag.value & 7;

    if (wireType === 2) {
      const length = readVarint(bytes, offset);
      offset = length.next;
      const end = offset + length.value;
      if (end > bytes.byteLength) throw new Error("Invalid protobuf length in google.protobuf.Any.");
      if (field === 1) typeUrl = decoder.decode(bytes.subarray(offset, end));
      else if (field === 2) value = bytes.subarray(offset, end);
      offset = end;
    } else if (wireType === 0) {
      offset = skipVarint(bytes, offset);
    } else if (wireType === 1) {
      offset += 8;
    } else if (wireType === 5) {
      offset += 4;
    } else if (wireType === 3) {
      offset = skipGroup(bytes, offset, field);
    } else {
      throw new Error(`Unsupported protobuf wire type ${wireType} in google.protobuf.Any.`);
    }
    if (offset > bytes.byteLength) throw new Error("Invalid protobuf field in google.protobuf.Any.");
  }

  if (typeUrl.length === 0) throw new Error("google.protobuf.Any is missing its type_url.");
  // Copy only the last value. Buffer.slice() would retain the input frame.
  return { typeUrl, value: value ? new Uint8Array(value) : new Uint8Array(0) };
}

export function anyTypeName(typeUrl: string): string {
  const separator = typeUrl.lastIndexOf("/");
  return typeUrl.slice(separator + 1).replace(/^\./, "");
}
