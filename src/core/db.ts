/* Database adapter over sqlite-wasm (sql.js inline build). The records pack */
import type { Database } from "sql.js";
import initSqlJs from "sql.js/dist/sql-wasm-inline.js";

export type Row = Record<string, unknown>;

const RECORDS_SCHEMA = `
CREATE TABLE locations (id TEXT PRIMARY KEY, parent_id TEXT, name TEXT);
CREATE TABLE plates (id TEXT PRIMARY KEY, title TEXT, figure_no TEXT);
CREATE TABLE items (
  id TEXT PRIMARY KEY, location_id TEXT, plate_id TEXT, callout_no TEXT,
  qty_on_hand_num REAL, canonical_name TEXT, name_as_written TEXT,
  part_number TEXT, nsn TEXT, cage TEXT, configuration TEXT, system_or_kit TEXT,
  condition_code TEXT, condition_note TEXT
);
CREATE TABLE kit_members (kit_id TEXT, item_id TEXT);
CREATE TABLE kits (id TEXT PRIMARY KEY, name TEXT);
CREATE TABLE requisitions (id TEXT PRIMARY KEY, state TEXT);
CREATE TABLE plate_callouts (plate_id TEXT, callout_no TEXT, item_id TEXT);
CREATE TABLE repair_rows (
  id TEXT PRIMARY KEY, book TEXT, figure TEXT, item_no INTEGER,
  smr TEXT, nsn TEXT, cage TEXT, part_number TEXT, description TEXT,
  usable_on TEXT, qty REAL, xa INTEGER
);
CREATE TABLE shortfalls (
  id TEXT PRIMARY KEY, item_id TEXT, shortfall_class TEXT, qty_short REAL, note TEXT
);
CREATE TABLE count_sessions (
  id TEXT PRIMARY KEY, scope_location_id TEXT, scope_kit_id TEXT, scope_ref TEXT,
  mode TEXT, state TEXT, opened_on TEXT, closed_on TEXT, counter TEXT,
  basis_class TEXT, verification_status TEXT
);
CREATE TABLE count_lines (
  session_id TEXT, item_id TEXT, position INTEGER, expected_qty REAL,
  counted_qty REAL, scan_state TEXT
);
CREATE TABLE count_adjustments (
  id TEXT PRIMARY KEY, session_id TEXT, item_id TEXT, recount_qty REAL,
  reason TEXT, author TEXT, adjusted_on TEXT
);
CREATE TABLE count_line_acts (
  id TEXT PRIMARY KEY, session_id TEXT, item_id TEXT, kind TEXT,
  actor TEXT, counted_qty REAL, damaged_qty REAL, condition_code TEXT,
  reason_code TEXT, found_code TEXT, evidence_asset_id TEXT,
  idempotency_key TEXT UNIQUE, acted_on TEXT, resulting_state TEXT
);
CREATE TABLE receipts (
  id TEXT PRIMARY KEY, requisition_id TEXT, qty_received REAL, received_on TEXT,
  receiver TEXT, location_id TEXT, basis_class TEXT, verification_status TEXT
);
CREATE TABLE assets (
  id TEXT PRIMARY KEY, kind TEXT, scheme TEXT, storage_key TEXT, sha256 TEXT,
  byte_size INTEGER, media_type TEXT, source_artifact TEXT, basis_class TEXT,
  grade TEXT, rendition_state TEXT, rendition_of TEXT, rendition_role TEXT,
  status TEXT, intake_status TEXT, original_filename TEXT, caption TEXT
);
CREATE TABLE media_mappings (
  asset_id TEXT, entity_kind TEXT, entity_id TEXT, coverage_kind TEXT,
  region_kind TEXT, region_value TEXT
);
CREATE TABLE served_derivations (name TEXT PRIMARY KEY, as_of TEXT, payload TEXT);
CREATE TABLE pack_lineage (
  seq INTEGER PRIMARY KEY AUTOINCREMENT, parent_pack_id TEXT, exporter TEXT,
  exported_at TEXT, note TEXT
);
CREATE TABLE tombstones (
  asset_id TEXT PRIMARY KEY, storage_key TEXT, sha256 TEXT,
  byte_size INTEGER, removed_at TEXT, removed_by TEXT, reason TEXT
);
`;

let sqlPromise: Promise<Awaited<ReturnType<typeof initSqlJs>>> | null = null;

function sql() {
  if (!sqlPromise) {
    sqlPromise = initSqlJs();
  }
  return sqlPromise;
}

export class TrackerDb {
  private constructor(private db: Database) {}

  static async open(bytes: Uint8Array): Promise<TrackerDb> {
    const SQL = await sql();
    // RP-407: the open stands as its own stage, yielded around, so
    // the mount path's stages never fuse into one main-thread task.
    await new Promise((resolve) => setTimeout(resolve, 0));
    const opened = new TrackerDb(new SQL.Database(bytes));
    await new Promise((resolve) => setTimeout(resolve, 0));
    return opened;
  }

  static async empty(): Promise<TrackerDb> {
    const SQL = await sql();
    return new TrackerDb(new SQL.Database());
  }

  /** An empty database carrying the records schema: the standing
   * form of a pack whose served record is an asset library with no
   * records of its own. */
  static async emptyWithRecordsSchema(): Promise<TrackerDb> {
    const db = await TrackerDb.empty();
    db.db.exec(RECORDS_SCHEMA);
    return db;
  }

  /** Union-merge another pack's database into this one, table by
   * table: rows whose identity already stands here win, mounted
   * rows fill the rest. Identity is the table's `id` column, or
   * `name` for served_derivations. Tables with no identity column
   * are not merged. Returns the per-table counts merged. */
  mergeFrom(other: TrackerDb): Record<string, number> {
    const merged: Record<string, number> = {};
    const tables = other
      .query("SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%'")
      .map((r) => String(r.name));
    for (const table of tables) {
      const otherCols = other
        .query(`PRAGMA table_info(${table})`)
        .map((r) => String(r.name));
      const myCols = new Set(
        this.query(`PRAGMA table_info(${table})`).map((r) => String(r.name))
      );
      if (myCols.size === 0) continue;
      const identity = otherCols.includes("id")
        ? "id"
        : table === "served_derivations" && otherCols.includes("name")
          ? "name"
          : table === "tombstones" && otherCols.includes("asset_id")
            ? "asset_id"
            : null;
      if (!identity || !myCols.has(identity)) continue;
      const shared = otherCols.filter((c) => myCols.has(c));
      if (shared.length === 0) continue;
      const existing = new Set(
        this.query(`SELECT ${identity} AS k FROM ${table}`).map((r) => String(r.k))
      );
      const rows = other.query(`SELECT ${shared.join(", ")} FROM ${table}`);
      let added = 0;
      for (const row of rows) {
        const key = String(row[identity]);
        if (existing.has(key)) continue;
        const placeholders = shared.map(() => "?").join(", ");
        try {
          this.db.run(
            `INSERT INTO ${table} (${shared.join(", ")}) VALUES (${placeholders})`,
            shared.map((c) => row[c]) as never[]
          );
          existing.add(key);
          added += 1;
        } catch {
          // A row the standing schema refuses does not merge; the
          // active pack's own rows are never displaced by one.
        }
      }
      if (added > 0) merged[table] = added;
    }
    return merged;
  }

  /** Record an asset removal as a tombstone (CP-27) and mark the
   * asset row removed, in one act: the tombstone carries the
   * payload's content address and the removing act's signature
   * (serialized), so the removal stands proven in the pack. */
  recordTombstone(tombstone: {
    assetId: string; storageKey: string; sha256: string; byteSize: number;
    removedAt: string; removedBy: unknown; reason: string;
  }): void {
    this.ensureTombstones();
    this.db.run(
      `INSERT OR REPLACE INTO tombstones
         (asset_id, storage_key, sha256, byte_size, removed_at, removed_by, reason)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [tombstone.assetId, tombstone.storageKey, tombstone.sha256,
       tombstone.byteSize, tombstone.removedAt,
       JSON.stringify(tombstone.removedBy), tombstone.reason] as never[],
    );
    this.db.run(
      "UPDATE assets SET status = 'payload_removed' WHERE id = ?",
      [tombstone.assetId] as never[],
    );
  }

  private ensureTombstones(): void {
    this.db.exec(
      `CREATE TABLE IF NOT EXISTS tombstones (
         asset_id TEXT PRIMARY KEY, storage_key TEXT, sha256 TEXT,
         byte_size INTEGER, removed_at TEXT, removed_by TEXT, reason TEXT
       )`,
    );
  }

  tombstoneRows(): Row[] {
    this.ensureTombstones();
    return this.query(
      "SELECT asset_id, storage_key, sha256, byte_size, removed_at, removed_by, reason FROM tombstones ORDER BY asset_id",
    );
  }

  query(sqlText: string, params: unknown[] = []): Row[] {
    const result = this.db.exec(sqlText, params as never[]);
    if (!result.length) return [];
    const { columns, values } = result[0];
    return values.map((vals) =>
      Object.fromEntries(columns.map((c, i) => [c, vals[i]]))
    );
  }

  queryOne(sqlText: string, params: unknown[] = []): Row | null {
    const rows = this.query(sqlText, params);
    return rows.length ? rows[0] : null;
  }

  run(sqlText: string, params: unknown[] = []): void {
    this.db.run(sqlText, params as never[]);
  }

  exportBytes(): Uint8Array {
    return this.db.export();
  }

  close(): void {
    this.db.close();
  }
}
