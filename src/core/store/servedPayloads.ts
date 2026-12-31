/* The carriage index and served-payload resolution for the
 * standing population (payload carriage design D-2, act M1),
 * extracted from the store along its own seam (RP-418): on the
 * hosted face the API serves each in-scope pack's carriage index
 * (storage key to object URL in the content-addressed form, and
 * the manifest's declared hash), derived server-side from the
 * pack's asset manifest. Resolution is cache-first: a payload the
 * AssetCache holds is never fetched; a miss resolves through the
 * index, is fetched per payload from its object URL, and is
 * verified against its declared hash on use before it is cached
 * or returned. The index is read once, on first payload use,
 * never at mount. A pack outside the carriage scope has no index
 * and contributes no served payloads; anywhere the API cannot be
 * reached, payloads stand by the import act alone. */
import type { AssetCache } from "../assets";
import { sha256Hex } from "../hash";
import {
  getAllowedPackIds,
  getPackDescriptor,
  normalizePackKey,
} from "../packIsolation";

export interface ServedPayloadDeps {
  getCache: () => AssetCache | null;
  getPopulation: () => string;
  sessionBytes: (storageKey: string) => Uint8Array | null;
}

type ServedIndex = Map<string, { url: string; sha256: string }> | null;
type ServedIndexLoad = Promise<Map<string, { url: string; sha256: string }>> | null;

export class ServedPayloadResolver {
  private servedIndex: ServedIndex = null;
  private servedIndexLoad: ServedIndexLoad = null;
  private payloadFetches = new Map<string, Promise<Uint8Array | null>>();

  constructor(private deps: ServedPayloadDeps) {}

  standing(): boolean {
    return (
      typeof window !== "undefined" &&
      typeof fetch !== "undefined" &&
      /^https?:$/.test(window.location.protocol)
    );
  }

  reset(): void {
    this.servedIndex = null;
    this.servedIndexLoad = null;
  }

  /** Whether any required payload is held through the index: the
   * store's missing-assets read consults this standing form. */
  async indexHas(storageKey: string): Promise<boolean> {
    const index = await this.loadIndex();
    return index.has(storageKey);
  }

  async loadIndex(): Promise<Map<string, { url: string; sha256: string }>> {
    if (this.servedIndex) return this.servedIndex;
    if (this.servedIndexLoad) return this.servedIndexLoad;
    const index = new Map<string, { url: string; sha256: string }>();
    this.servedIndexLoad = (async () => {
      const hosted =
        typeof __BUILD_TARGET__ !== "undefined" && __BUILD_TARGET__ === "hosted-web";
      const apiBase = typeof __API_BASE_URL__ !== "undefined" ? __API_BASE_URL__ : "";
      const activeKey = normalizePackKey(this.deps.getPopulation());
      if (hosted && activeKey) {
        for (const packId of getAllowedPackIds(activeKey)) {
          const desc = getPackDescriptor(packId);
          if (!desc?.has_asset_pack) continue;
          try {
            const res = await fetch(
              `${apiBase}/carriage?pack_id=${encodeURIComponent(packId)}`
            );
            if (!res.ok) continue;
            const parsed = (await res.json()) as {
              entries?: Record<string, { url?: unknown; sha256?: unknown }>;
            };
            for (const [key, entry] of Object.entries(parsed.entries ?? {})) {
              if (
                entry &&
                typeof entry.url === "string" &&
                typeof entry.sha256 === "string" &&
                !index.has(key)
              ) {
                index.set(key, { url: entry.url, sha256: entry.sha256 });
              }
            }
          } catch {
            // A pack whose index cannot be reached (or which
            // stands outside the carriage scope) contributes no
            // served payloads; its payloads stand by import.
          }
        }
      }
      this.servedIndex = index;
      return index;
    })();
    return this.servedIndexLoad;
  }

  /** Fetch one payload from its object URL, on use: the bytes are
   * verified against the index's declared hash before they are
   * cached or returned; a payload that does not match its declared
   * hash is refused, never cached, and the surface states the
   * absence. */
  async fetchServedPayload(storageKey: string): Promise<Uint8Array | null> {
    if (!this.standing()) return null;
    const inFlight = this.payloadFetches.get(storageKey);
    if (inFlight) return inFlight;
    const run = (async () => {
      const index = await this.loadIndex();
      const entry = index.get(storageKey);
      if (!entry) return null;
      try {
        const res = await fetch(entry.url);
        if (!res.ok) return null;
        const bytes = new Uint8Array(await res.arrayBuffer());
        const digest = await sha256Hex(bytes);
        if (digest !== entry.sha256) return null;
        const cache = this.deps.getCache();
        if (cache) await cache.put(storageKey, bytes);
        return bytes;
      } catch {
        return null;
      }
    })();
    this.payloadFetches.set(storageKey, run);
    try {
      return await run;
    } finally {
      this.payloadFetches.delete(storageKey);
    }
  }

  async payloadFor(storageKey: string): Promise<Uint8Array | null> {
    const session = this.deps.sessionBytes(storageKey);
    if (session) return session;
    const cache = this.deps.getCache();
    if (cache) {
      const held = await cache.get(storageKey);
      if (held) return held;
    }
    // A corpus view key can carry the asset pack's member path
    // ("assets/<storage_key>") where the payloads stand keyed by
    // storage_key alone; the two spellings name one payload, and a
    // miss under the member spelling reads under the storage key.
    if (storageKey.startsWith("assets/")) {
      return this.payloadFor(storageKey.slice("assets/".length));
    }
    return this.fetchServedPayload(storageKey);
  }
}
