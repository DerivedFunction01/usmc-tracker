/* Storage adapter: the browser-side asset cache. Payloads are */

export interface AssetCache {
  readonly form: string;
  has(key: string): Promise<boolean>;
  get(key: string): Promise<Uint8Array | null>;
  put(key: string, bytes: Uint8Array): Promise<void>;
  keys(): Promise<string[]>;
}

class MemoryCache implements AssetCache {
  readonly form = "session memory (nothing persists between sessions)";
  private map = new Map<string, Uint8Array>();
  async has(key: string) { return this.map.has(key); }
  async get(key: string) { return this.map.get(key) ?? null; }
  async put(key: string, bytes: Uint8Array) { this.map.set(key, bytes); }
  async keys() { return [...this.map.keys()]; }
}

class IndexedDbCache implements AssetCache {
  readonly form = "Local Browser Storage";
  private dbPromise: Promise<IDBDatabase>;

  constructor() {
    this.dbPromise = new Promise((resolve, reject) => {
      const req = indexedDB.open("tracker-asset-cache", 1);
      req.onupgradeneeded = () => {
        req.result.createObjectStore("payloads");
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  private store(mode: IDBTransactionMode): Promise<IDBObjectStore> {
    return this.dbPromise.then((db) =>
      db.transaction("payloads", mode).objectStore("payloads")
    );
  }

  private static request<T>(req: IDBRequest<T>): Promise<T> {
    return new Promise((resolve, reject) => {
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async has(key: string) {
    const store = await this.store("readonly");
    return (await IndexedDbCache.request(store.count(key))) > 0;
  }
  async get(key: string) {
    const store = await this.store("readonly");
    const value = await IndexedDbCache.request(store.get(key));
    return value ? new Uint8Array(value as ArrayBuffer) : null;
  }
  async put(key: string, bytes: Uint8Array) {
    const store = await this.store("readwrite");
    await IndexedDbCache.request(store.put(bytes.slice().buffer, key));
  }
  async keys() {
    const store = await this.store("readonly");
    const keys = await IndexedDbCache.request(store.getAllKeys());
    return keys.map(String);
  }
}

export async function openAssetCache(): Promise<AssetCache> {
  if (typeof indexedDB !== "undefined") {
    try {
      const cache = new IndexedDbCache();
      // A storage mechanism that does not answer is not a cache:
      // fall back rather than hang the surfaces on it.
      await Promise.race([
        cache.keys(),
        new Promise((_, reject) =>
          setTimeout(() => reject(new Error("storage did not answer")), 2000)),
      ]);
      return cache;
    } catch {
      /* fall through to the session-memory form */
    }
  }
  return new MemoryCache();
}
