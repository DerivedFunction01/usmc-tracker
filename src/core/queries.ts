/** Shared query forms over the served register data. One home
 * per query shape: a form the surfaces and the act layer both
 * need is written here once and imported, never copied. All SQL
 * reads for the headless ports live here (G1 zero-SQL views). */
import type { Row, TrackerDb } from "./db";

/** Natural alphanumeric comparator for part numbers, locations, and kit IDs. */
const NATURAL_COLLATOR = new Intl.Collator(undefined, { numeric: true, sensitivity: "base" });
export function naturalCompare(a: string, b: string): number {
  return NATURAL_COLLATOR.compare(a, b);
}

/** Items standing in a location subtree: the recursive descent
 * over the location tree from the named node, the named item
 * columns, and an optional ordering or limit tail. */
export function itemsInLocationSubtree(
  db: TrackerDb, rootId: string, columns: string, tail = ""
): Row[] {
  return db.query(
    `WITH RECURSIVE sub(id) AS (
       SELECT id FROM locations WHERE id = ?
       UNION ALL SELECT l.id FROM locations l JOIN sub ON l.parent_id = sub.id)
     SELECT ${columns} FROM items i
      WHERE i.location_id IN (SELECT id FROM sub) ${tail}`,
    [rootId]
  );
}

export function countItems(db: TrackerDb): number {
  const row = db.queryOne("SELECT COUNT(*) AS n FROM items");
  return Number(row?.n ?? 0);
}

/* ---- Place / location tree queries ---- */

export function listLocations(db: TrackerDb): Row[] {
  return db.query("SELECT * FROM locations ORDER BY name");
}

export function getLocationById(db: TrackerDb, locationId: string): Row | null {
  return db.queryOne("SELECT * FROM locations WHERE id = ?", [locationId]);
}

export function getLocationName(db: TrackerDb, locationId: string): string {
  const row = db.queryOne("SELECT name FROM locations WHERE id = ?", [locationId]);
  return String(row?.name ?? locationId);
}

export function countNoLocationTray(db: TrackerDb): number {
  const row = db.queryOne("SELECT COUNT(*) AS n FROM items WHERE location_id IS NULL");
  return Number(row?.n ?? 0);
}

export function listNoLocationTray(db: TrackerDb, limit = 300): Row[] {
  return db.query(
    `SELECT id, name_as_written, canonical_name FROM items
      WHERE location_id IS NULL ORDER BY id LIMIT ?`,
    [limit]
  );
}

/* ---- Plates queries ---- */

export function listPlatesWithCalloutCounts(db: TrackerDb): Row[] {
  return db.query(
    `SELECT p.*, (SELECT COUNT(*) FROM plate_callouts c WHERE c.plate_id = p.id)
       AS anchored FROM plates p ORDER BY p.id`
  );
}

export function listPlateIdsWithImages(db: TrackerDb): string[] {
  const rows = db.query(
    `SELECT DISTINCT m.entity_id AS plate_id
       FROM media_mappings m
       JOIN assets a ON a.id = m.asset_id
      WHERE m.entity_kind = 'plate'
        AND m.coverage_kind = 'depicts'
      ORDER BY m.entity_id`
  );
  return rows.map((r) => String(r.plate_id));
}

export function getPlateById(db: TrackerDb, plateId: string): Row | null {
  return db.queryOne("SELECT * FROM plates WHERE id = ?", [plateId]);
}

export function listPlateParts(db: TrackerDb, plateId: string): Row[] {
  return db.query(
    "SELECT * FROM items WHERE plate_id = ? ORDER BY callout_no, id",
    [plateId]
  );
}

export function listPlateCallouts(db: TrackerDb, plateId: string): Row[] {
  return db.query(
    "SELECT * FROM plate_callouts WHERE plate_id = ? ORDER BY callout_no",
    [plateId]
  );
}

/* ---- Persistent SQLite condition_code + condition_note (Backport #6) ---- */

function hasColumn(db: TrackerDb, table: string, column: string): boolean {
  const cols = db.query(`PRAGMA table_info(${table})`);
  return cols.some((c) => String(c.name) === column);
}

export function hasConditionColumns(db: TrackerDb): boolean {
  return hasColumn(db, "items", "condition_code") && hasColumn(db, "items", "condition_note");
}

export function ensureConditionColumns(db: TrackerDb): void {
  if (!hasColumn(db, "items", "condition_code")) {
    db.run("ALTER TABLE items ADD COLUMN condition_code TEXT");
  }
  if (!hasColumn(db, "items", "condition_note")) {
    db.run("ALTER TABLE items ADD COLUMN condition_note TEXT");
  }
}

export function getItemCondition(
  db: TrackerDb, itemId: string
): { conditionCode: string; conditionNote: string } {
  if (!hasConditionColumns(db)) {
    return { conditionCode: "", conditionNote: "" };
  }
  const row = db.queryOne(
    "SELECT condition_code, condition_note FROM items WHERE id = ?",
    [itemId]
  );
  return {
    conditionCode: String(row?.condition_code ?? ""),
    conditionNote: String(row?.condition_note ?? ""),
  };
}

export function setItemCondition(
  db: TrackerDb, itemId: string, conditionCode: string, conditionNote: string
): void {
  ensureConditionColumns(db);
  const code = conditionCode.trim() || null;
  const note = conditionNote.trim() || null;
  db.run(
    "UPDATE items SET condition_code = ?, condition_note = ? WHERE id = ?",
    [code, note, itemId]
  );
}

/* ---- Register queries ---- */

export function listSystems(db: TrackerDb): Row[] {
  return db.query(
    `SELECT system_or_kit AS system, COUNT(*) AS n FROM items
      GROUP BY system_or_kit ORDER BY system_or_kit`
  );
}

export function listItemsBySystem(db: TrackerDb, system: string | null): Row[] {
  return system === null
    ? db.query("SELECT * FROM items WHERE system_or_kit IS NULL ORDER BY id")
    : db.query("SELECT * FROM items WHERE system_or_kit = ? ORDER BY id", [system]);
}

export function listAllItems(db: TrackerDb): Row[] {
  return db.query("SELECT * FROM items ORDER BY id");
}

export function listAllShortfalls(db: TrackerDb): Row[] {
  return db.query("SELECT * FROM shortfalls ORDER BY id");
}

export function getItemById(db: TrackerDb, itemId: string): Row | null {
  return db.queryOne("SELECT * FROM items WHERE id = ?", [itemId]);
}

export function listItemPhotos(db: TrackerDb, itemId: string): Row[] {
  return db.query(
    `SELECT a.id, a.storage_key, a.media_type, a.caption FROM media_mappings m
       JOIN assets a ON a.id = m.asset_id
      WHERE m.entity_kind = 'item' AND m.entity_id = ? AND m.coverage_kind = 'depicts'`,
    [itemId]
  );
}

/* ---- Identify queries ---- */

export function searchIdentifyCandidates(db: TrackerDb, fragment: string, limit = 50): Row[] {
  const like = `%${fragment}%`;
  return db.query(
    `SELECT * FROM items
      WHERE canonical_name LIKE ? OR name_as_written LIKE ?
         OR part_number LIKE ? OR nsn LIKE ?
         OR commercial_equivalent LIKE ? OR local_control_number LIKE ?
         OR notes LIKE ?
      ORDER BY id LIMIT ?`,
    [like, like, like, like, like, like, like, limit]
  );
}

/* ---- Sessions queries ---- */

export function listCountSessions(db: TrackerDb): Row[] {
  return db.query("SELECT * FROM count_sessions ORDER BY opened_on DESC, id DESC");
}

export function getCountSessionById(db: TrackerDb, sessionId: string): Row | null {
  return db.queryOne("SELECT * FROM count_sessions WHERE id = ?", [sessionId]);
}

export function listCountLines(db: TrackerDb, sessionId: string): Row[] {
  return db.query(
    `SELECT cl.*, i.canonical_name, i.name_as_written FROM count_lines cl
       JOIN items i ON i.id = cl.item_id
      WHERE cl.session_id = ? ORDER BY cl.position`,
    [sessionId]
  );
}

export function countAdjustmentsForSession(db: TrackerDb, sessionId: string): number {
  const row = db.queryOne(
    "SELECT COUNT(*) AS n FROM count_adjustments WHERE session_id = ?",
    [sessionId]
  );
  return Number(row?.n ?? 0);
}

export function listLocationScopes(db: TrackerDb): Row[] {
  return db.query("SELECT id, name FROM locations WHERE id LIKE 'LOC-%' ORDER BY name");
}

export function listKits(db: TrackerDb): Row[] {
  return db.query("SELECT id FROM kits ORDER BY id");
}

export function listRequisitions(db: TrackerDb): Row[] {
  return db.query("SELECT id FROM requisitions ORDER BY id");
}
