export function awaitWithSignal<T>(value: T | PromiseLike<T>, signal?: AbortSignal): Promise<T> {
  const pending = Promise.resolve(value);
  if (signal === undefined) return pending;
  if (signal.aborted) {
    void pending.catch(() => undefined);
    throw signal.reason;
  }
  return new Promise((resolve, reject) => {
    const onAbort = () => {
      signal.removeEventListener("abort", onAbort);
      reject(signal.reason);
    };
    signal.addEventListener("abort", onAbort, { once: true });
    pending.then(resolve, reject).finally(() => signal.removeEventListener("abort", onAbort));
  });
}

export function nextWithSignal<T>(iterator: AsyncIterator<T> | Iterator<T>, signal?: AbortSignal): Promise<IteratorResult<T>> {
  signal?.throwIfAborted();
  return awaitWithSignal(Promise.resolve().then(() => {
    signal?.throwIfAborted();
    return iterator.next();
  }), signal);
}

export async function closeIterator<T>(
  iterator: AsyncIterator<T> | Iterator<T>,
  signal?: AbortSignal,
  failed = false,
): Promise<void> {
  if (iterator.return === undefined) return;
  if (signal?.aborted || failed) {
    // An iterator can be blocked inside next(). Its return may wait for that
    // operation indefinitely, so request cleanup without holding up cancellation.
    try { void Promise.resolve(iterator.return()).catch(() => undefined); } catch { /* cleanup is best effort */ }
    return;
  }
  await awaitWithSignal(iterator.return(), signal);
}

export async function* iterateWithSignal<T>(
  source: AsyncIterable<T> | Iterable<T>,
  signal?: AbortSignal,
): AsyncGenerator<T, void, unknown> {
  const iterator = Symbol.asyncIterator in Object(source)
    ? (source as AsyncIterable<T>)[Symbol.asyncIterator]()
    : (source as Iterable<T>)[Symbol.iterator]();
  let completed = false;
  let failed = false;
  try {
    for (;;) {
      const next = await nextWithSignal(iterator, signal);
      if (next.done) {
        completed = true;
        return;
      }
      yield next.value;
    }
  } catch (error) {
    failed = true;
    throw error;
  } finally {
    if (!completed) await closeIterator(iterator, signal, failed);
  }
}
