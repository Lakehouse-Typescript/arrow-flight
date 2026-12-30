// Arrow IPC metadata is a FlatBuffer. Validate its offsets and sizes before
// passing it to Arrow's reader, which assumes well-formed metadata.

export interface ArrowIpcReadLimits {
  readonly maxMetadataBytes?: number;
  readonly maxBodyBytes?: number;
  readonly maxFileBytes?: number;
  readonly maxRows?: number;
  readonly maxFields?: number;
  readonly maxBuffers?: number;
  readonly maxDepth?: number;
  readonly allowCompressed?: boolean;
}

interface Limits {
  readonly maxMetadataBytes: number;
  readonly maxBodyBytes: number;
  readonly maxFileBytes: number;
  readonly maxRows: number;
  readonly maxFields: number;
  readonly maxBuffers: number;
  readonly maxDepth: number;
  readonly allowCompressed: boolean;
}

const defaults: Limits = {
  maxMetadataBytes: 16 * 1024 * 1024,
  maxBodyBytes: 256 * 1024 * 1024,
  maxFileBytes: 256 * 1024 * 1024,
  maxRows: 16 * 1024 * 1024,
  maxFields: 65_536,
  maxBuffers: 131_072,
  maxDepth: 64,
  allowCompressed: false,
};

function invalid(message: string): never {
  throw new Error("Invalid Arrow IPC " + message + ".");
}

function readLimits(options: ArrowIpcReadLimits = {}): Limits {
  const limits = { ...defaults, ...options };
  for (const name of ["maxMetadataBytes", "maxBodyBytes", "maxFileBytes",
    "maxRows", "maxFields", "maxBuffers", "maxDepth"] as const) {
    if (!Number.isSafeInteger(limits[name]) || limits[name] < 1) {
      throw new RangeError("Arrow IPC " + name + " must be a positive safe integer.");
    }
  }
  if (limits.maxDepth > 256) throw new RangeError("Arrow IPC maxDepth must be at most 256.");
  if (typeof limits.allowCompressed !== "boolean") {
    throw new TypeError("Arrow IPC allowCompressed must be a boolean.");
  }
  return limits;
}

class FlatBuffer {
  readonly view: DataView;
  constructor(readonly bytes: Uint8Array) {
    this.view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  }

  range(offset: number, size: number): number {
    if (!Number.isSafeInteger(offset) || !Number.isSafeInteger(size) ||
      offset < 0 || size < 0 || offset > this.bytes.length - size) {
      return invalid("metadata offset");
    }
    return offset;
  }

  indirect(offset: number): number {
    const relative = this.view.getUint32(this.range(offset, 4), true);
    if (relative < 4) return invalid("metadata reference");
    return this.range(offset + relative, 4);
  }

  root(): Table {
    return new Table(this, this.indirect(0));
  }

  string(offset: number, budget: ValidationBudget, runChild?: "run_ends" | "values"): void {
    if (!offset) {
      if (runChild) invalid("run-end child name");
      return;
    }
    const start = this.indirect(offset);
    const length = this.view.getUint32(start, true);
    this.range(start + 4, length + 1);
    if (this.bytes[start + 4 + length] !== 0) invalid("string terminator");
    budget.stringBytes += length;
    if (budget.stringBytes > this.bytes.length) invalid("string size");
    if (runChild) {
      if (length !== runChild.length) invalid("run-end child name");
      for (let i = 0; i < length; i++) {
        if (this.bytes[start + 4 + i] !== runChild.charCodeAt(i)) invalid("run-end child name");
      }
    }
  }

  vector(offset: number, width: number, limit: number): { start: number; length: number } {
    if (!offset) return { start: 0, length: 0 };
    const start = this.indirect(offset);
    const length = this.view.getUint32(start, true);
    if (length > limit) invalid("vector length");
    this.range(start + 4, length * width);
    return { start: start + 4, length };
  }
}

class Table {
  readonly vtable: number;
  readonly vtableSize: number;
  readonly objectSize: number;

  constructor(readonly buffer: FlatBuffer, readonly offset: number) {
    const view = buffer.view;
    buffer.range(offset, 4);
    this.vtable = offset - view.getInt32(offset, true);
    buffer.range(this.vtable, 4);
    this.vtableSize = view.getUint16(this.vtable, true);
    this.objectSize = view.getUint16(this.vtable + 2, true);
    if (this.vtableSize < 4 || this.vtableSize % 2 || this.objectSize < 4) {
      invalid("table");
    }
    buffer.range(this.vtable, this.vtableSize);
    buffer.range(offset, this.objectSize);
  }

  field(index: number, width: number): number {
    const entry = 4 + index * 2;
    if (entry + 2 > this.vtableSize) return 0;
    const relative = this.buffer.view.getUint16(this.vtable + entry, true);
    if (!relative) return 0;
    if (relative < 4 || relative + width > this.objectSize) invalid("table field");
    return this.offset + relative;
  }

  table(index: number, required = false): Table | undefined {
    const field = this.field(index, 4);
    if (!field) {
      if (required) invalid("missing table");
      return undefined;
    }
    return new Table(this.buffer, this.buffer.indirect(field));
  }

  vector(index: number, width: number, limit: number) {
    return this.buffer.vector(this.field(index, 4), width, limit);
  }

  int8(index: number, fallback = 0): number {
    const field = this.field(index, 1);
    return field ? this.buffer.view.getUint8(field) : fallback;
  }

  int16(index: number, fallback = 0): number {
    const field = this.field(index, 2);
    return field ? this.buffer.view.getInt16(field, true) : fallback;
  }

  int32(index: number, fallback = 0): number {
    const field = this.field(index, 4);
    return field ? this.buffer.view.getInt32(field, true) : fallback;
  }

  int64(index: number, fallback = 0): number {
    const field = this.field(index, 8);
    return field ? safeInt64(this.buffer.view, field) : fallback;
  }
}

function safeInt64(view: DataView, offset: number): number {
  const value = view.getBigInt64(offset, true);
  if (value < BigInt(Number.MIN_SAFE_INTEGER) || value > BigInt(Number.MAX_SAFE_INTEGER)) {
    return invalid("64-bit value");
  }
  return Number(value);
}

interface ValidationBudget {
  readonly limits: Limits;
  fields: number;
  metadataEntries: number;
  stringBytes: number;
}

function validateMetadata(table: Table, index: number, budget: ValidationBudget): void {
  const entries = table.vector(index, 4, budget.limits.maxFields);
  budget.metadataEntries += entries.length;
  if (budget.metadataEntries > budget.limits.maxFields) invalid("metadata entry count");
  for (let i = 0; i < entries.length; i++) {
    const entry = new Table(table.buffer, table.buffer.indirect(entries.start + i * 4));
    table.buffer.string(entry.field(0, 4), budget);
    table.buffer.string(entry.field(1, 4), budget);
  }
}

function validateIntType(type: Table): void {
  if (![8, 16, 32, 64].includes(type.int32(0))) invalid("integer width");
  type.int8(1);
}

function validateField(field: Table, budget: ValidationBudget, depth: number, runChild?: "run_ends" | "values"): void {
  const { limits } = budget;
  if (depth > limits.maxDepth || ++budget.fields > limits.maxFields) invalid("schema size");
  const buffer = field.buffer;
  buffer.string(field.field(0, 4), budget, runChild);
  const nullable = field.int8(1);
  const kind = field.int8(2);
  const type = field.table(3, true)!;
  const dictionary = field.table(4);
  if (runChild === "run_ends" && (kind !== 2 || nullable || dictionary ||
    type.int8(1) !== 1 || ![16, 32, 64].includes(type.int32(0)))) {
    invalid("run-end index type");
  }
  if (dictionary) {
    dictionary.int64(0);
    const indexType = dictionary.table(1);
    if (indexType) validateIntType(indexType);
    dictionary.int8(2);
    dictionary.int16(3);
  }

  switch (kind) {
    case 1: case 4: case 5: case 6: case 12: case 13: case 19: case 20: case 21:
    case 22: case 23: case 24: case 25: case 26:
      break;
    case 2:
      validateIntType(type);
      break;
    case 3:
      if (type.int16(0) > 2) invalid("floating point precision");
      break;
    case 7:
      if (![32, 64, 128, 256].includes(type.int32(2, 128)) || type.int32(0) < 1) {
        invalid("decimal type");
      }
      type.int32(1);
      break;
    case 8: case 18:
      type.int16(0);
      break;
    case 11:
      if (![0, 1, 2].includes(type.int16(0))) invalid("interval unit");
      break;
    case 9: {
      // Arrow Time defaults to milliseconds and 32 bits when these slots are omitted.
      const unit = type.int16(0, 1);
      if (unit < 0 || unit > 3) invalid("time unit");
      if (type.int32(1, 32) !== (unit < 2 ? 32 : 64)) invalid("time width");
      break;
    }
    case 10:
      type.int16(0);
      buffer.string(type.field(1, 4), budget);
      break;
    case 14:
      type.int16(0);
      break;
    case 15:
      if (type.int32(0) < 0 || type.int32(0) > limits.maxBodyBytes) invalid("fixed binary width");
      break;
    case 16:
      if (type.int32(0) < 0 || type.int32(0) > limits.maxRows) invalid("fixed list size");
      break;
    case 17:
      type.int8(0);
      break;
    default:
      invalid("field type");
  }

  const children = field.vector(5, 4, limits.maxFields);
  if ([12, 16, 17, 21, 25, 26].includes(kind)) {
    if (children.length !== 1) invalid("list children");
  } else if (kind === 22) {
    if (children.length !== 2) invalid("run-end children");
  } else if (kind !== 13 && kind !== 14 && children.length !== 0) invalid("primitive children");
  if (kind === 14) {
    const ids = type.vector(1, 4, limits.maxFields);
    if (ids.length !== 0 && ids.length !== children.length) invalid("union type ids");
  }
  for (let i = 0; i < children.length; i++) {
    const child = new Table(buffer, buffer.indirect(children.start + i * 4));
    validateField(child, budget, depth + 1, kind === 22 ? (i === 0 ? "run_ends" : "values") : undefined);
  }
  validateMetadata(field, 6, budget);
}

function validateSchema(schema: Table, budget: ValidationBudget): void {
  if (![0, 1].includes(schema.int16(0))) invalid("endianness");
  const fields = schema.vector(1, 4, budget.limits.maxFields);
  for (let i = 0; i < fields.length; i++) {
    validateField(new Table(schema.buffer, schema.buffer.indirect(fields.start + i * 4)), budget, 1);
  }
  validateMetadata(schema, 2, budget);
  schema.vector(3, 8, budget.limits.maxFields);
}

interface BufferRegion {
  readonly offset: number;
  readonly length: number;
}

interface ValidatedMessage {
  readonly type: number;
  readonly bodyLength: number;
  readonly compressed: boolean;
  readonly buffers: readonly BufferRegion[];
}

function validateBatch(batch: Table, bodyLength: number, budget: ValidationBudget): {
  compressed: boolean; buffers: BufferRegion[];
} {
  const { limits } = budget;
  const rows = batch.int64(0);
  if (rows < 0 || rows > limits.maxRows) invalid("row count");
  const nodes = batch.vector(1, 16, limits.maxFields);
  const view = batch.buffer.view;
  for (let i = 0; i < nodes.length; i++) {
    const length = safeInt64(view, nodes.start + i * 16);
    const nullCount = safeInt64(view, nodes.start + i * 16 + 8);
    if (length < 0 || length > limits.maxRows || nullCount < 0 || nullCount > length) {
      invalid("field node");
    }
  }
  const regions = batch.vector(2, 16, limits.maxBuffers);
  const buffers: BufferRegion[] = [];
  for (let i = 0; i < regions.length; i++) {
    const offset = safeInt64(view, regions.start + i * 16);
    const length = safeInt64(view, regions.start + i * 16 + 8);
    if (offset < 0 || length < 0 || offset > bodyLength - length) invalid("buffer region");
    buffers.push({ offset, length });
  }
  const compression = batch.table(3);
  if (compression) {
    if (!limits.allowCompressed) invalid("compression is disabled");
    if (![0, 1].includes(compression.int8(0)) || compression.int8(1) !== 0) invalid("compression");
  }
  const counts = batch.vector(4, 8, limits.maxBuffers);
  // Each binary or UTF-8 view has one field node and two fixed buffers
  // (validity and descriptors) in addition to its variable payload buffers.
  if (counts.length > nodes.length) invalid("variadic buffer count");
  let required = counts.length * 2;
  for (let i = 0; i < counts.length; i++) {
    const count = safeInt64(view, counts.start + i * 8);
    if (count < 0 || count > regions.length - required) invalid("variadic buffer count");
    required += count;
  }
  return { compressed: !!compression, buffers };
}

function validateMessage(header: Uint8Array, limits: Limits): ValidatedMessage {
  if (header.length > limits.maxMetadataBytes) invalid("metadata size");
  const buffer = new FlatBuffer(header);
  const message = buffer.root();
  const version = message.int16(0);
  if (version < 3 || version > 4) invalid("metadata version");
  const type = message.int8(1);
  const content = message.table(2, true)!;
  const bodyLength = message.int64(3);
  if (bodyLength < 0 || bodyLength > limits.maxBodyBytes) invalid("body length");
  const budget: ValidationBudget = { limits, fields: 0, metadataEntries: 0, stringBytes: 0 };
  validateMetadata(message, 4, budget);
  if (type === 1) {
    if (bodyLength !== 0) invalid("schema body");
    validateSchema(content, budget);
    return { type, bodyLength, compressed: false, buffers: [] };
  }
  if (type === 2) {
    content.int64(0);
    content.int8(2);
    const batch = content.table(1, true)!;
    return { type, bodyLength, ...validateBatch(batch, bodyLength, budget) };
  }
  if (type === 3) return { type, bodyLength, ...validateBatch(content, bodyLength, budget) };
  return invalid("message type");
}

function validateBody(message: ValidatedMessage, body: Uint8Array, limits: Limits): void {
  if (body.length !== message.bodyLength) invalid("body length");
  if (!message.compressed) return;
  const view = new DataView(body.buffer, body.byteOffset, body.byteLength);
  let expanded = 0;
  for (const region of message.buffers) {
    if (!region.length) continue;
    if (region.length < 8) invalid("compressed buffer");
    const length = safeInt64(view, region.offset);
    if (length < -1) invalid("compressed buffer length");
    expanded += length === -1 ? region.length - 8 : length;
    if (expanded > limits.maxBodyBytes) invalid("expanded body size");
  }
}

export function validateFlightMessage(
  header: Uint8Array, body: Uint8Array, options?: ArrowIpcReadLimits,
): number {
  const limits = readLimits(options);
  const message = validateMessage(header, limits);
  validateBody(message, body, limits);
  return message.type;
}

interface FileBlock {
  readonly start: number;
  readonly header: number;
  readonly body: number;
  readonly end: number;
  readonly type: number;
}

function validateFile(file: Uint8Array, limits: Limits) {
  if (file.length < 18) invalid("file length");
  const magic = [65, 82, 82, 79, 87, 49];
  if (!magic.every((byte, i) => file[i] === byte && file[file.length - 6 + i] === byte)) {
    invalid("file magic");
  }
  const view = new DataView(file.buffer, file.byteOffset, file.byteLength);
  const footerLength = view.getInt32(file.length - 10, true);
  if (footerLength < 1 || footerLength > limits.maxMetadataBytes) invalid("file footer length");
  const footerOffset = file.length - 10 - footerLength;
  if (footerOffset < 8) invalid("file footer offset");
  const buffer = new FlatBuffer(file.subarray(footerOffset, footerOffset + footerLength));
  const footer = buffer.root();
  if (![3, 4].includes(footer.int16(0))) invalid("file metadata version");
  const budget: ValidationBudget = { limits, fields: 0, metadataEntries: 0, stringBytes: 0 };
  validateSchema(footer.table(1, true)!, budget);
  validateMetadata(footer, 4, budget);
  const blocks: FileBlock[] = [];
  for (const [index, type] of [[2, 2], [3, 3]] as const) {
    const vector = footer.vector(index, 24, limits.maxBuffers);
    for (let i = 0; i < vector.length; i++) {
      const entry = vector.start + i * 24;
      const offset = safeInt64(buffer.view, entry);
      const metadataLength = buffer.view.getInt32(entry + 8, true);
      const bodyLength = safeInt64(buffer.view, entry + 16);
      if (offset < 8 || metadataLength < 4 || metadataLength > limits.maxMetadataBytes + 8 ||
        bodyLength < 0 || bodyLength > limits.maxBodyBytes ||
        offset > footerOffset - metadataLength - bodyLength) invalid("file block");
      const first = view.getInt32(offset, true);
      const prefix = first === -1 ? 8 : 4;
      if (metadataLength < prefix) invalid("file block metadata");
      const length = first === -1 ? view.getInt32(offset + 4, true) : first;
      if (length < 1 || length > metadataLength - prefix) invalid("file block metadata");
      const message = validateMessage(file.subarray(offset + prefix, offset + prefix + length), limits);
      if (message.type !== type || message.bodyLength !== bodyLength) invalid("file block type or length");
      const bodyOffset = offset + prefix + length;
      if (bodyOffset !== offset + metadataLength) invalid("file block alignment");
      validateBody(message, file.subarray(bodyOffset, bodyOffset + bodyLength), limits);
      blocks.push({ start: offset, header: offset + prefix, body: bodyOffset, end: bodyOffset + bodyLength, type });
    }
  }
  // Physical order is useful for overlap checks. Flight readers need every
  // dictionary before the record blocks, in the order given by the footer.
  const physical = blocks.slice().sort((a, b) => a.start - b.start);
  for (let i = 1; i < physical.length; i++) {
    if (physical[i]!.start < physical[i - 1]!.end) { invalid("overlapping file blocks"); }
  }
  return { blocks, schemaEnd: physical[0]?.start ?? footerOffset };
}

/** Reuse the embedded schema message, including its original dictionary IDs. */
function* fileMessages(file: Uint8Array, limits: Limits, { blocks, schemaEnd }: ReturnType<typeof validateFile>): Generator<IpcFrame> {
  const view = new DataView(file.buffer, file.byteOffset, file.byteLength);
  if (schemaEnd < 12) { invalid("file schema"); }
  const start = view.getInt32(8, true) === -1 ? 16 : 12;
  if (start > schemaEnd) { invalid("file schema prefix"); }
  const length = view.getInt32(start - 4, true);
  if (length < 1 || length > schemaEnd - start) { invalid("file schema length"); }
  const header = file.subarray(start, start + length);
  if (validateMessage(header, limits).type !== 1) { invalid("file schema message"); }
  yield { kind: "message", type: 1, prefix: file.subarray(8, start), header, body: new Uint8Array() };
  for (const block of blocks) {
    yield {
      kind: "message", type: block.type, prefix: file.subarray(block.start, block.header),
      header: file.subarray(block.header, block.body), body: file.subarray(block.body, block.end),
    };
  }
}

class ByteCursor {
  private chunk: Uint8Array = new Uint8Array(0);
  private offset = 0;
  private done = false;
  constructor(private readonly iterator: AsyncIterator<Uint8Array>) {}

  private async available(): Promise<boolean> {
    while (this.offset === this.chunk.length && !this.done) {
      const next = await this.iterator.next();
      this.done = !!next.done;
      this.chunk = next.done ? new Uint8Array(0) : next.value;
      this.offset = 0;
    }
    return this.offset < this.chunk.length;
  }

  async read(size: number, optional = false): Promise<Uint8Array | undefined> {
    if (size === 0) return new Uint8Array(0);
    if (!await this.available()) {
      if (optional) return undefined;
      return invalid("truncated stream");
    }
    const output = new Uint8Array(size);
    let written = 0;
    while (written < size) {
      if (!await this.available()) return invalid("truncated stream");
      const count = Math.min(size - written, this.chunk.length - this.offset);
      output.set(this.chunk.subarray(this.offset, this.offset + count), written);
      this.offset += count;
      written += count;
    }
    return output;
  }

  async remaining(prefix: Uint8Array, limit: number): Promise<Uint8Array> {
    const parts: Uint8Array[] = [];
    let size = prefix.length;
    let current = prefix;
    let used = size;
    while (await this.available()) {
      const chunk = this.chunk.subarray(this.offset);
      if (chunk.length > limit - size) invalid("file size");
      if (current === prefix) {
        // Include the prefix so a single-chunk file needs just one allocation.
        current = new Uint8Array(size + chunk.length);
        current.set(prefix);
      } else if (chunk.length > current.length - used) {
        parts.push(current.subarray(0, used));
        current = new Uint8Array(Math.min(limit - size, Math.max(64 * 1024, chunk.length)));
        used = 0;
      }
      // A Node Buffer slice shares storage that the producer can refill on its next read.
      current.set(chunk, used);
      used += chunk.length;
      size += chunk.length;
      this.offset = this.chunk.length;
    }
    if (!parts.length) return current;
    parts.push(current.subarray(0, used));
    return Buffer.concat(parts, size);
  }
}

export async function* validateIpcStream(
  chunks: AsyncIterable<Uint8Array>, options?: ArrowIpcReadLimits,
): AsyncGenerator<Uint8Array> {
  for await (const frame of validatedIpcFrames(chunks, options, "file")) {
    if (frame.kind === "file") yield frame.file;
    else {
      yield frame.prefix;
      if (frame.kind === "message") {
        yield frame.header;
        if (frame.body.length) yield frame.body;
      }
    }
  }
}

type IpcFrame =
  | { kind: "file"; file: Uint8Array }
  | { kind: "end"; prefix: Uint8Array }
  | { kind: "message"; prefix: Uint8Array; header: Uint8Array; body: Uint8Array; type: number };

/** Keep message boundaries even for an empty record body or a split prefix. */
export async function* validatedIpcFrames(
  chunks: AsyncIterable<Uint8Array>, options?: ArrowIpcReadLimits, fileMode: "reject" | "file" | "messages" = "reject",
): AsyncGenerator<IpcFrame> {
  const limits = readLimits(options);
  const iterator = chunks[Symbol.asyncIterator]();
  const cursor = new ByteCursor(iterator);
  let complete = false;
  let failed = false;
  try {
    let prefix = await cursor.read(4, true);
    if (!prefix) {
      complete = true;
      return;
    }
    if (prefix[0] === 65 && prefix[1] === 82 && prefix[2] === 82 && prefix[3] === 79) {
      if (fileMode === "reject") { throw new Error("Expected an Arrow IPC stream, received an Arrow file."); }
      const rest = (await cursor.read(4))!;
      const start = new Uint8Array(8);
      start.set(prefix);
      start.set(rest, 4);
      const file = await cursor.remaining(start, limits.maxFileBytes);
      const index = validateFile(file, limits);
      complete = true;
      if (fileMode === "messages") { yield* fileMessages(file, limits, index); }
      else { yield { kind: "file", file }; }
      return;
    }
    for (;;) {
      const first = new DataView(prefix.buffer, prefix.byteOffset, 4).getInt32(0, true);
      let length = first;
      if (first === -1) {
        const suffix = (await cursor.read(4))!;
        const combined = new Uint8Array(8);
        combined.set(prefix);
        combined.set(suffix, 4);
        prefix = combined;
        length = new DataView(suffix.buffer, suffix.byteOffset, 4).getInt32(0, true);
      }
      if (length === 0) {
        yield { kind: "end", prefix };
        complete = true;
        return;
      }
      if (length < 0 || length > limits.maxMetadataBytes) invalid("metadata size");
      const header = (await cursor.read(length))!;
      const message = validateMessage(header, limits);
      const body = (await cursor.read(message.bodyLength))!;
      validateBody(message, body, limits);
      yield { kind: "message", prefix, header, body, type: message.type };
      const next = await cursor.read(4, true);
      if (!next) {
        complete = true;
        return;
      }
      prefix = next;
    }
  } catch (error) {
    failed = true;
    throw error;
  } finally {
    if (!complete && iterator.return) {
      if (failed) {
        try { void Promise.resolve(iterator.return()).catch(() => undefined); } catch { /* best effort */ }
      } else {
        await iterator.return();
      }
    } else if (complete && iterator.return) {
      await iterator.return();
    }
  }
}

/** IPC continuation marker, padded metadata length and FlatBuffer header. */
export function framedHeader(header: Uint8Array): Uint8Array {
  const length = Math.ceil(header.length / 8) * 8;
  const bytes = new Uint8Array(8 + length);
  const view = new DataView(bytes.buffer);
  view.setInt32(0, -1, true);
  view.setInt32(4, length, true);
  bytes.set(header, 8);
  return bytes;
}
