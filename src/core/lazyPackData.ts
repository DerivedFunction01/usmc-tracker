/** Per-destination carriage for the hosted face (RP-308): a data
 * family the hosted document used to embed as eagerly decoded
 * base64 stands instead as a served data file beside the document
 * (dist-hosted/data/<key>.json), and its virtual module carries
 * only a marker naming the file. The destination's port resolves
 * the marker on first use through this module: the file is fetched
 * once, cached at module scope, and subscribers re-render when it
 * lands, in the documents port's lazy-texts form. The offline and
 * folder builds embed or chunk the same modules in their own
 * forms and never produce a marker, so every consumer reads the
 * standing value there with no fetch. */
import { useEffect, useSyncExternalStore } from "react";
import { lazyDataFilePath, lazyPackDataKey } from "./domain/dataMarker";

export { lazyDataFilePath, lazyPackDataKey, type LazyPackDataMarker } from "./domain/dataMarker";

type Entry =
  | { status: "loading"; promise: Promise<unknown | null> }
  | { status: "ready"; value: unknown }
  | { status: "failed" };

const entries = new Map<string, Entry>();
const listeners = new Set<() => void>();
let version = 0;

function emit(): void {
  version += 1;
  for (const listener of [...listeners]) listener();
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getVersion(): number {
  return version;
}

export function loadLazyPackData(key: string): Promise<unknown | null> {
  const standing = entries.get(key);
  if (standing?.status === "ready") return Promise.resolve(standing.value);
  if (standing?.status === "loading") return standing.promise;
  if (standing?.status === "failed") return Promise.resolve(null);
  const promise = (async (): Promise<unknown | null> => {
    try {
      const res = await fetch(lazyDataFilePath(key));
      if (!res.ok) throw new Error(`lazy pack data ${key}: ${res.status}`);
      const value: unknown = await res.json();
      entries.set(key, { status: "ready", value });
      emit();
      return value;
    } catch {
      entries.set(key, { status: "failed" });
      emit();
      return null;
    }
  })();
  entries.set(key, { status: "loading", promise });
  return promise;
}

/** Resolve a virtual data module's value inside a hook: the
 * standing value where the build embedded it, the fetched value
 * once a hosted marker's file lands, and `empty` while it is in
 * flight or where it does not stand. */
export function useLazyPackData<T>(raw: T, empty: T): T {
  const key = lazyPackDataKey(raw);
  useSyncExternalStore(subscribe, getVersion, getVersion);
  useEffect(() => {
    if (key) void loadLazyPackData(key);
  }, [key]);
  if (!key) return raw;
  const entry = entries.get(key);
  return entry?.status === "ready" ? (entry.value as T) : empty;
}

/** Resolve a virtual data module's value from an async act (the
 * store's records mount, the MMP board's seed): the standing value
 * where embedded, the fetched value where the hosted marker's
 * file carries it, null where neither stands. */
export async function resolveLazyPackData<T>(raw: T): Promise<T | null> {
  const key = lazyPackDataKey(raw);
  if (!key) return raw;
  const value = await loadLazyPackData(key);
  return (value as T | null) ?? null;
}
