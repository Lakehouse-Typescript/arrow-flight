import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { awaitWithSignal, closeIterator, iterateWithSignal } from "../dist/flight/async.js";

describe("Flight iterator cancellation", () => {
  it("handles a rejected operation when the signal is already aborted", async () => {
    const reason = new Error("cancelled");
    const signal = AbortSignal.abort(reason);
    const operation = Promise.reject(new Error("operation failed"));
    assert.throws(() => awaitWithSignal(operation, signal), (error) => error === reason);
    await new Promise((resolve) => setImmediate(resolve));
  });

  it("preserves the original failure when iterator cleanup rejects or throws", async () => {
    const failure = new Error("source failed");
    for (const cleanup of [
      () => Promise.reject(new Error("cleanup failed")),
      () => { throw new Error("cleanup failed"); },
    ]) {
      let closed = false;
      const source = {
        [Symbol.asyncIterator]() { return this; },
        async next() { throw failure; },
        return() { closed = true; return cleanup(); },
      };
      await assert.rejects(async () => {
        for await (const _value of iterateWithSignal(source)) { /* consume */ }
      }, (error) => error === failure);
      assert.equal(closed, true);
    }
    await new Promise((resolve) => setImmediate(resolve));
  });

  it("reports cleanup errors when iteration ends normally", async () => {
    const failure = new Error("cleanup failed");
    await assert.rejects(closeIterator({ async return() { throw failure; } }), (error) => error === failure);
  });
});
