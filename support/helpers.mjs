import { tableFromArrays, tableToIPC } from "arrow-typescript";

export const sampleTable = tableFromArrays({
  id: new Int32Array([1, 2]),
  label: ["first", "second"],
});
export const sampleBatches = sampleTable.batches;
export const sampleSchema = sampleTable.schema;
export const sampleIpc = tableToIPC(sampleTable, "stream");

export async function collect(iterable) {
  const values = [];
  for await (const value of iterable) values.push(value);
  return values;
}

export async function* asAsync(values) {
  yield* values;
}

export function bytes(...values) {
  return Uint8Array.from(values);
}

