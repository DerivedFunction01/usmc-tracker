import type { StateSnapshotEnvelope, StorageAdapter, StorageSaveResult } from "../types";

const DB_NAME = "tracker-adapter-storage-v1";
const STORE_NAME = "snapshots";

function openDb(): Promise<IDBDatabase | null> {
  if (typeof indexedDB === "undefined") return Promise.resolve(null);
  return new Promise((resolve) => {
    try {
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => {
        if (!req.result.objectStoreNames.contains(STORE_NAME)) {
          req.result.createObjectStore(STORE_NAME);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

function encodeEnvelope(env: StateSnapshotEnvelope<unknown>): Uint8Array {
  return new TextEncoder().encode(JSON.stringify(env));
}

function decodeEnvelope<T>(raw: Uint8Array | string | null): StateSnapshotEnvelope<T> | null {
  if (!raw) return null;
  try {
    const text = typeof raw === "string" ? raw : new TextDecoder().decode(raw);
    return JSON.parse(text) as StateSnapshotEnvelope<T>;
  } catch {
    return null;
  }
}

export class OfflineFileStorageAdapter implements StorageAdapter {
  readonly kind = "offline-file" as const;
  readonly mosId: string;
  readonly backendLabel = "IndexedDB + session-memory fallback (file://)";
  private readonly mem = new Map<string, Uint8Array>();

  constructor(mosId = "") {
    this.mosId = mosId;
  }

  private nsKey(key: string): string {
    return `${this.mosId}:${key}`;
  }

  async loadSnapshot<TState = Record<string, unknown>>(
    key = "default",
  ): Promise<StateSnapshotEnvelope<TState> | null> {
    const full = this.nsKey(key);
    const db = await openDb();
    if (db) {
      const bytes = await new Promise<Uint8Array | null>((resolve) => {
        try {
          const tx = db.transaction(STORE_NAME, "readonly");
          const req = tx.objectStore(STORE_NAME).get(full);
          req.onsuccess = () => {
            const val = req.result;
            if (val instanceof Uint8Array) resolve(val);
            else if (val instanceof ArrayBuffer) resolve(new Uint8Array(val));
            else resolve(null);
          };
          req.onerror = () => resolve(null);
        } catch {
          resolve(null);
        }
      });
      if (bytes) {
        this.mem.set(full, bytes);
        return decodeEnvelope<TState>(bytes);
      }
    }
    return decodeEnvelope<TState>(this.mem.get(full) ?? null);
  }

  async saveSnapshot<TState = Record<string, unknown>>(
    snapshot: StateSnapshotEnvelope<TState>,
    key = "default",
  ): Promise<StorageSaveResult> {
    const full = this.nsKey(key);
    const bytes = encodeEnvelope(snapshot as StateSnapshotEnvelope<unknown>);
    this.mem.set(full, bytes);
    const db = await openDb();
    let persisted = false;
    if (db) {
      persisted = await new Promise<boolean>((resolve) => {
        try {
          const tx = db.transaction(STORE_NAME, "readwrite");
          tx.objectStore(STORE_NAME).put(bytes, full);
          tx.oncomplete = () => resolve(true);
          tx.onerror = () => resolve(false);
        } catch {
          resolve(false);
        }
      });
    }
    return {
      ok: true,
      baseHash: snapshot.baseHash,
      message: persisted ? "Saved to IndexedDB." : "Saved to session memory.",
    };
  }

  async listKeys(): Promise<string[]> {
    const prefix = `${this.mosId}:`;
    const out = new Set<string>();
    for (const k of this.mem.keys()) {
      if (k.startsWith(prefix)) out.add(k.slice(prefix.length));
    }
    const db = await openDb();
    if (db) {
      const dbKeys = await new Promise<string[]>((resolve) => {
        try {
          const tx = db.transaction(STORE_NAME, "readonly");
          const req = tx.objectStore(STORE_NAME).getAllKeys();
          req.onsuccess = () => resolve((req.result ?? []).map(String));
          req.onerror = () => resolve([]);
        } catch {
          resolve([]);
        }
      });
      for (const k of dbKeys) {
        if (k.startsWith(prefix)) out.add(k.slice(prefix.length));
      }
    }
    return [...out].sort();
  }

  async exportBytes(key = "default"): Promise<Uint8Array | null> {
    const full = this.nsKey(key);
    const hit = this.mem.get(full);
    if (hit) return hit;
    const loaded = await this.loadSnapshot(key);
    return loaded ? encodeEnvelope(loaded) : null;
  }
}
