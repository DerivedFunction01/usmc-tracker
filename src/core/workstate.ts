/* Working-state storage: a Composite over member stores. */
export interface Sentinel {
  packId: string;
  parentPackId: string | null;
  lineage: string[];
  exporter: string;
  exportedAt: string;
  population: string;
  lastExportPackId: string | null;
  lastExportAt: string | null;
  dirty: boolean;
}

export interface WorkingState {
  dbBytes: Uint8Array;
  sentinel: Sentinel;
}

export interface WorkingStateStore {
  readonly form: string;
  save(state: WorkingState): Promise<void>;
  load(): Promise<WorkingState | null>;
  /** Remove the held state entire: after a clear, a load stands
   * empty, as on a fresh profile. */
  clear(): Promise<void>;
}

/** One member's attempt at open, as recorded by the composite:
 * the selection evidence the status surface displays. */
export interface MemberAttempt {
  member: string;
  ok: boolean;
  reason: string | null;
}

export interface MemberSelection {
  selected: string;
  attempts: MemberAttempt[];
}

/** A composite member: a named backend whose open() probes its
 * substrate with a real round trip and resolves to a working
 * store, or rejects with the reason it cannot serve. */
export interface WorkingStateMember {
  readonly name: string;
  open(): Promise<WorkingStateStore>;
}

const OPEN_TIMEOUT_MS = 2000;

function withTimeout<T>(promise: Promise<T>, label: string): Promise<T> {
  return Promise.race([
    promise,
    new Promise<T>((_, reject) =>
      setTimeout(
        () => reject(new Error(`${label} did not answer within ${OPEN_TIMEOUT_MS} ms`)),
        OPEN_TIMEOUT_MS)),
  ]);
}

function reasonOf(error: unknown): string {
  if (error instanceof Error) {
    return error.name && error.name !== "Error"
      ? `${error.name}: ${error.message}`
      : error.message;
  }
  return String(error);
}

/** The composite: an ordered member list presented as one
 * store. Constructed with its members so tests can inject
 * member lists; the app builds it through openWorkingState(). */
export class CompositeWorkingState implements WorkingStateStore {
  private selected: WorkingStateStore | null = null;
  readonly selection: MemberSelection = { selected: "", attempts: [] };

  constructor(private members: WorkingStateMember[]) {}

  async open(): Promise<this> {
    for (const member of this.members) {
      try {
        const store = await member.open();
        this.selected = store;
        this.selection.selected = member.name;
        this.selection.attempts.push({ member: member.name, ok: true, reason: null });
        return this;
      } catch (error) {
        this.selection.attempts.push(
          { member: member.name, ok: false, reason: reasonOf(error) });
      }
    }
    throw new Error("no working-state member could open");
  }

  get form(): string {
    if (!this.selected) return "Local Workspace (not opened)";
    return this.selected.form;
  }

  private store(): WorkingStateStore {
    if (!this.selected) throw new Error("working state used before open");
    return this.selected;
  }

  async save(state: WorkingState): Promise<void> {
    return this.store().save(state);
  }

  async load(): Promise<WorkingState | null> {
    return this.store().load();
  }

  async clear(): Promise<void> {
    return this.store().clear();
  }
}

/* ------------------------- OPFS member ------------------------- */

const OPFS_DIR = "tracker-working-state";
const OPFS_DB_FILE = "tracker.db";
const OPFS_SENTINEL_FILE = "sentinel.json";

interface OpfsDir {
  getDirectoryHandle(name: string, options?: { create?: boolean }): Promise<OpfsDir>;
  getFileHandle(name: string, options?: { create?: boolean }): Promise<OpfsFile>;
}
interface OpfsFile {
  getFile(): Promise<{ arrayBuffer(): Promise<ArrayBuffer>; text(): Promise<string> }>;
  createWritable(): Promise<{
    write(data: Uint8Array | string): Promise<void>;
    close(): Promise<void>;
  }>;
}

/** The member's directory: the OPFS root's child named by the
 * OPFS_DIR constant. Resolves null where the OPFS surface is
 * not present at all; rejects where the surface errors. */
async function opfsDirectory(): Promise<OpfsDir | null> {
  const storage = (globalThis as {
    navigator?: { storage?: { getDirectory?: () => Promise<OpfsDir> } };
  }).navigator?.storage;
  if (!storage?.getDirectory) return null;
  const root = await storage.getDirectory();
  return root.getDirectoryHandle(OPFS_DIR, { create: true });
}

class OpfsWorkingState implements WorkingStateStore {
  readonly form = "OPFS (database file in the origin private file system)";

  constructor(private dir: OpfsDir) {}

  private async file(name: string): Promise<OpfsFile> {
    return this.dir.getFileHandle(name, { create: true });
  }

  async save(state: WorkingState): Promise<void> {
    const db = await this.file(OPFS_DB_FILE);
    const dbWrite = await db.createWritable();
    await dbWrite.write(state.dbBytes);
    await dbWrite.close();
    // The sentinel is the commit marker: written after the
    // database bytes, and a load stands only when both stand.
    const sentinel = await this.file(OPFS_SENTINEL_FILE);
    const sentinelWrite = await sentinel.createWritable();
    await sentinelWrite.write(JSON.stringify(state.sentinel));
    await sentinelWrite.close();
  }

  async load(): Promise<WorkingState | null> {
    let sentinelText: string;
    let dbBytes: Uint8Array;
    try {
      const sentinel = await this.file(OPFS_SENTINEL_FILE);
      sentinelText = await (await sentinel.getFile()).text();
      const db = await this.file(OPFS_DB_FILE);
      dbBytes = new Uint8Array(await (await db.getFile()).arrayBuffer());
    } catch {
      return null;
    }
    if (!sentinelText || !dbBytes.length) return null;
    return { dbBytes, sentinel: JSON.parse(sentinelText) as Sentinel };
  }

  async clear(): Promise<void> {
    // The sentinel is the commit marker: an empty sentinel and an
    // empty database file are a load that stands empty.
    const sentinel = await this.file(OPFS_SENTINEL_FILE);
    const sentinelWrite = await sentinel.createWritable();
    await sentinelWrite.write("");
    await sentinelWrite.close();
    const db = await this.file(OPFS_DB_FILE);
    const dbWrite = await db.createWritable();
    await dbWrite.write(new Uint8Array(0));
    await dbWrite.close();
  }
}

export class OpfsMember implements WorkingStateMember {
  readonly name = "opfs";

  async open(): Promise<WorkingStateStore> {
    const dir = await withTimeout(opfsDirectory(), "OPFS open");
    if (!dir) throw new Error("navigator.storage.getDirectory is not present");
    const store = new OpfsWorkingState(dir);
    // The probe is a real round trip: a state the member cannot
    // read back is a member that cannot serve.
    await withTimeout(store.load(), "OPFS probe");
    return store;
  }
}

/* ----------------------- IndexedDB member ---------------------- */

const DB_NAME = "tracker-working-state";
const STORE = "working";

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => {
      request.result.createObjectStore(STORE);
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

function idbGet<T>(db: IDBDatabase, key: string): Promise<T | undefined> {
  return new Promise((resolve, reject) => {
    const request = db.transaction(STORE).objectStore(STORE).get(key);
    request.onsuccess = () => resolve(request.result as T | undefined);
    request.onerror = () => reject(request.error);
  });
}

function idbPut(db: IDBDatabase, key: string, value: unknown): Promise<void> {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, "readwrite");
    tx.objectStore(STORE).put(value, key);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

function idbDelete(db: IDBDatabase, key: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, "readwrite");
    tx.objectStore(STORE).delete(key);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

class IndexedDbWorkingState implements WorkingStateStore {
  readonly form = "Local Browser Storage";
  private dbPromise: Promise<IDBDatabase> | null = null;

  private db(): Promise<IDBDatabase> {
    if (!this.dbPromise) this.dbPromise = openDb();
    return this.dbPromise;
  }

  async save(state: WorkingState): Promise<void> {
    const db = await this.db();
    await idbPut(db, "db", state.dbBytes);
    await idbPut(db, "sentinel", state.sentinel);
  }

  async load(): Promise<WorkingState | null> {
    const db = await this.db();
    const dbBytes = await idbGet<Uint8Array>(db, "db");
    const sentinel = await idbGet<Sentinel>(db, "sentinel");
    if (!dbBytes || !sentinel) return null;
    return { dbBytes, sentinel };
  }

  async clear(): Promise<void> {
    const db = await this.db();
    await idbDelete(db, "db");
    await idbDelete(db, "sentinel");
  }
}

export class IndexedDbMember implements WorkingStateMember {
  readonly name = "indexeddb";

  async open(): Promise<WorkingStateStore> {
    if (typeof indexedDB === "undefined") {
      throw new Error("Local storage is unavailable in this browser.");
    }
    const store = new IndexedDbWorkingState();
    await withTimeout(store.load(), "Local storage open");
    return store;
  }
}

/* ------------------------ Memory member ------------------------ */

class MemoryWorkingState implements WorkingStateStore {
  readonly form = "session memory (nothing persists between sessions)";
  private state: WorkingState | null = null;

  async save(state: WorkingState): Promise<void> {
    this.state = state;
  }

  async load(): Promise<WorkingState | null> {
    return this.state;
  }

  async clear(): Promise<void> {
    this.state = null;
  }
}

export class MemoryMember implements WorkingStateMember {
  readonly name = "memory";

  async open(): Promise<WorkingStateStore> {
    return new MemoryWorkingState();
  }
}

/* --------------------------- The seam -------------------------- */

/** The member list, in selection order: the OPFS member first,
 * the IndexedDB floor second, session memory last. */
export function defaultMembers(): WorkingStateMember[] {
  return [new OpfsMember(), new IndexedDbMember(), new MemoryMember()];
}

export async function openWorkingState(
  members: WorkingStateMember[] = defaultMembers(),
): Promise<CompositeWorkingState> {
  return new CompositeWorkingState(members).open();
}
