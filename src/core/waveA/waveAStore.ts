/** Companion IndexedDB store (`eaf-wave-a-v1`, v3) strictly scoped by packSha256.
 * D2 freeze: zero mutation of tracker.db schema. Falls back to memory if IDB is blocked. */
import type {
  CustodyEventRecord,
  TriageDecisionRecord,
  TurnoverSnapshotRecord,
} from "./types";

const DB_NAME = "eaf-wave-a-v1";
const DB_VERSION = 3;
const STORE_TRIAGE = "triage_decisions";
const STORE_CUSTODY = "custody_events";
const STORE_TURNOVER = "turnover_snapshots";

const memTriage = new Map<string, TriageDecisionRecord>();
const memCustody = new Map<string, CustodyEventRecord>();
const memTurnover = new Map<string, TurnoverSnapshotRecord>();

function ensureIndex(store: IDBObjectStore, name: string, keyPath: string | string[]): void {
  if (!store.indexNames.contains(name)) {
    store.createIndex(name, keyPath, { unique: false });
  }
}

function openWaveADb(): Promise<IDBDatabase | null> {
  if (typeof indexedDB === "undefined") return Promise.resolve(null);
  return new Promise((resolve) => {
    try {
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        const tx = req.transaction;
        const triage = db.objectStoreNames.contains(STORE_TRIAGE)
          ? tx?.objectStore(STORE_TRIAGE)
          : db.createObjectStore(STORE_TRIAGE, { keyPath: "id" });
        if (triage) {
          ensureIndex(triage, "by_pack", "packSha256");
          ensureIndex(triage, "by_pack_status", ["packSha256", "status"]);
        }

        const custody = db.objectStoreNames.contains(STORE_CUSTODY)
          ? tx?.objectStore(STORE_CUSTODY)
          : db.createObjectStore(STORE_CUSTODY, { keyPath: "eventId" });
        if (custody) {
          ensureIndex(custody, "by_pack", "packSha256");
          ensureIndex(custody, "by_pack_item", ["packSha256", "itemId"]);
          ensureIndex(custody, "by_pack_kind", ["packSha256", "kind"]);
        }

        const turnover = db.objectStoreNames.contains(STORE_TURNOVER)
          ? tx?.objectStore(STORE_TURNOVER)
          : db.createObjectStore(STORE_TURNOVER, { keyPath: "snapshotId" });
        if (turnover) {
          ensureIndex(turnover, "by_pack", "packSha256");
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

function getAllByPack<T>(
  storeName: string,
  packSha256: string,
  memFallback: Map<string, T & { packSha256: string }>
): Promise<T[]> {
  if (!packSha256) return Promise.resolve([]);
  return openWaveADb().then((db) => {
    if (!db) {
      return Array.from(memFallback.values()).filter((r) => r.packSha256 === packSha256);
    }
    return new Promise<T[]>((resolve) => {
      try {
        const tx = db.transaction(storeName, "readonly");
        const store = tx.objectStore(storeName);
        if (store.indexNames.contains("by_pack")) {
          const req = store.index("by_pack").getAll(packSha256);
          req.onsuccess = () => resolve((req.result as T[]) ?? []);
          req.onerror = () => resolve([]);
        } else {
          const req = store.getAll();
          req.onsuccess = () => {
            const rows = (req.result as Array<T & { packSha256?: string }>) ?? [];
            resolve(rows.filter((r) => r.packSha256 === packSha256));
          };
          req.onerror = () => resolve([]);
        }
      } catch {
        resolve([]);
      } finally {
        db.close();
      }
    });
  });
}

function putRecord<T>(storeName: string, key: string, rec: T, memMap: Map<string, T>): Promise<void> {
  memMap.set(key, rec);
  return openWaveADb().then((db) => {
    if (!db) return;
    return new Promise<void>((resolve) => {
      try {
        const tx = db.transaction(storeName, "readwrite");
        tx.objectStore(storeName).put(rec);
        tx.oncomplete = () => {
          db.close();
          resolve();
        };
        tx.onerror = () => {
          db.close();
          resolve();
        };
      } catch {
        db.close();
        resolve();
      }
    });
  });
}

function deleteRecord<T>(storeName: string, key: string, memMap: Map<string, T>): Promise<void> {
  memMap.delete(key);
  return openWaveADb().then((db) => {
    if (!db) return;
    return new Promise<void>((resolve) => {
      try {
        const tx = db.transaction(storeName, "readwrite");
        tx.objectStore(storeName).delete(key);
        tx.oncomplete = () => {
          db.close();
          resolve();
        };
        tx.onerror = () => {
          db.close();
          resolve();
        };
      } catch {
        db.close();
        resolve();
      }
    });
  });
}

export function listTriageDecisions(packSha256: string): Promise<TriageDecisionRecord[]> {
  return getAllByPack<TriageDecisionRecord>(STORE_TRIAGE, packSha256, memTriage);
}

export function putTriageDecision(rec: TriageDecisionRecord): Promise<void> {
  return putRecord(STORE_TRIAGE, rec.id, rec, memTriage);
}

export function deleteTriageDecision(id: string): Promise<void> {
  return deleteRecord(STORE_TRIAGE, id, memTriage);
}

export function listCustodyEvents(packSha256: string): Promise<CustodyEventRecord[]> {
  return getAllByPack<CustodyEventRecord>(STORE_CUSTODY, packSha256, memCustody);
}

export function putCustodyEvent(rec: CustodyEventRecord): Promise<void> {
  return putRecord(STORE_CUSTODY, rec.eventId, rec, memCustody);
}

export function listTurnoverSnapshots(packSha256: string): Promise<TurnoverSnapshotRecord[]> {
  return getAllByPack<TurnoverSnapshotRecord>(STORE_TURNOVER, packSha256, memTurnover);
}

export function putTurnoverSnapshot(rec: TurnoverSnapshotRecord): Promise<void> {
  return putRecord(STORE_TURNOVER, rec.snapshotId, rec, memTurnover);
}

export async function probeWaveABackend(): Promise<"IndexedDB" | "Memory fallback"> {
  const db = await openWaveADb();
  if (!db) return "Memory fallback";
  db.close();
  return "IndexedDB";
}
