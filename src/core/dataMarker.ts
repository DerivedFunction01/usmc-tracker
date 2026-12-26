/** The per-destination split's marker form (RP-308): a virtual
 * data module on the hosted face carries only this marker, naming
 * the served data file the destination's port fetches on first
 * use. This module is the marker's one reader; it carries no
 * runtime dependency, so any layer may read the marker through
 * it. The fetch and cache machinery stands in lazyPackData.ts. */

export interface LazyPackDataMarker {
  __lazyPackDataKey: string;
}

export function lazyPackDataKey(raw: unknown): string | null {
  if (raw !== null && typeof raw === "object" && !Array.isArray(raw)) {
    const key = (raw as LazyPackDataMarker).__lazyPackDataKey;
    if (typeof key === "string" && key) return key;
  }
  return null;
}

export function lazyDataFilePath(key: string): string {
  return `data/${key.replace(/\//g, "__")}.json`;
}
