/**
 * Working-state storage: a Composite over member stores.
 *
 * One working-state store interface; the composite holds the
 * member backends and presents them as one store. Members, in
 * selection order:
 *
 *   1. OPFS: the records database as a file in the origin
 *      private file system, the sentinel as a JSON file beside
 *      it. The form follows the stateful_mcp prototype, which
 *      holds a SQLite database in OPFS from the browser; the
 *      member stores the database file itself (the app opens
 *      the bytes in memory, as it does for every member), so
 *      the member's difference from the floor is where the
 *      bytes rest, not how they are read.
 *   2. IndexedDB: the database as a blob, the sentinel beside
 *      it. The floor: no header or Worker requirement, and the
 *      form the settling test has already proven on file://.
 *   3. Session memory: the terminal member. Nothing persists
 *      between sessions; the pack round trip is unaffected.
 *
 * Selection is by probed availability at open, per artifact
 * install, never a build-time commitment: each member's open
 * performs a real round trip against its substrate, and a
 * member that fails at open falls to the next member rather
 * than failing the app. The composite records every attempt
 * (member, outcome, reason) as selection evidence; the
 * storage-status surface displays the selected member and the
 * evidence. Write-back and sentinel semantics are the member
 * contract, identical whichever member serves: save points are
 * the store's, the sentinel is written after the database
 * bytes, and a load returns a state only when both stand.
 * Surfaces and pack logic address the composite only. A later
 * member (the SAHPool VFS form, if the settling test proves it
 * on the target class) joins as another member of this
 * composite, not as a redesign.
 *
 * Naming discipline: the OPFS directory and file names and the
 * IndexedDB database and store names below are constants fixed
 * for all artifact versions (R4's discipline, applied to every
 * member): a change orphans the working state held under the
 * old names and is a defect on its face.
 */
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
    if (!this.selected) return "composite working state (not opened)";
    const declined = this.selection.attempts
      .filter((a) => !a.ok)
      .map((a) => `${a.member} declined: ${a.reason}`);
    return (
      `composite: ${this.selected.form} selected at open` +
      (declined.length ? `; ${declined.join("; ")}` : "; first member probed serves")
    );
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

class IndexedDbWorkingState implements WorkingStateStore {
  readonly form = "IndexedDB";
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
}

export class IndexedDbMember implements WorkingStateMember {
  readonly name = "indexeddb";

  async open(): Promise<WorkingStateStore> {
    if (typeof indexedDB === "undefined") {
      throw new Error("IndexedDB is not present");
    }
    const store = new IndexedDbWorkingState();
    await withTimeout(store.load(), "IndexedDB open");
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
