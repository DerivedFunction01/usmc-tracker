/** Shared query forms over the served register data. One home
 * per query shape: a form the surfaces and the act layer both
 * need is written here once and imported, never copied. All SQL
 * reads for the headless ports live here (G1 zero-SQL views). */
import type { Row, TrackerDb } from "./db";

export { naturalCompare } from "./utils/naturalCompare";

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

/** The plate's callout list with each callout's item resolved: the
 * one list the index count, the detail count, and the parts table
 * all read, so the three can never disagree. */
export function listPlateCalloutRows(db: TrackerDb, plateId: string): Row[] {
  const cols = tableColumns(db, "items");
  const partNumber = cols.has("part_number") ? "i.part_number" : "NULL AS part_number";
  const repairCols = tableColumns(db, "repair_rows");
  if (repairCols.size === 0) {
    return db.query(
      `SELECT c.plate_id, c.callout_no, c.item_id,
              i.canonical_name, i.name_as_written, ${partNumber},
              NULL AS nsn, NULL AS cage, NULL AS smr, NULL AS usable_on, NULL AS qty
         FROM plate_callouts c
         LEFT JOIN items i ON i.id = c.item_id
        WHERE c.plate_id = ? ORDER BY c.callout_no, c.item_id`,
      [plateId]
    );
  }
  return db.query(
    `SELECT c.plate_id, c.callout_no, c.item_id,
            COALESCE(i.canonical_name, rr.description) AS canonical_name,
            i.name_as_written,
            COALESCE(${partNumber}, rr.part_number) AS part_number,
            rr.nsn, rr.cage, rr.smr, rr.usable_on, rr.qty
       FROM plate_callouts c
       LEFT JOIN items i ON i.id = c.item_id
       LEFT JOIN repair_rows rr ON rr.id = c.item_id
      WHERE c.plate_id = ? ORDER BY CAST(c.callout_no AS INTEGER), c.item_id`,
    [plateId]
  );
}

/* Reverse keying for decomposed figures: a part identifier (part number, NSN, or
   description fragment) names its figure's plate and callout. */
export function findFigureRowsByIdentifier(db: TrackerDb, fragment: string, limit = 50): Row[] {
  if (tableColumns(db, "repair_rows").size === 0) return [];
  const like = `%${fragment.replace(/[%_]/g, "")}%`;
  return db.query(
    `SELECT rr.*, c.plate_id, c.callout_no
       FROM repair_rows rr
       JOIN plate_callouts c ON c.item_id = rr.id
      WHERE rr.part_number LIKE ? OR rr.nsn LIKE ? OR rr.description LIKE ?
      ORDER BY c.plate_id, CAST(c.callout_no AS INTEGER) LIMIT ?`,
    [like, like, like, limit]
  );
}

/* ---- Record containment and history ---- */

export function getItemContainment(
  db: TrackerDb, itemId: string
): { locationName: string | null; kits: string[] } {
  const item = getItemById(db, itemId);
  const locationName =
    item && item.location_id ? getLocationName(db, String(item.location_id)) : null;
  let kits: string[];
  try {
    kits = db
      .query("SELECT kit_id FROM kit_members WHERE item_id = ? ORDER BY kit_id", [itemId])
      .map((r) => String(r.kit_id));
  } catch {
    kits = [];
  }
  return { locationName, kits };
}

export function listItemHistory(
  db: TrackerDb, itemId: string
): { adjustments: Row[]; shortfalls: Row[] } {
  let adjustments: Row[];
  let shortfalls: Row[];
  try {
    adjustments = db.query(
      "SELECT * FROM count_adjustments WHERE item_id = ? ORDER BY adjusted_on, id",
      [itemId]
    );
  } catch {
    adjustments = [];
  }
  try {
    shortfalls = db.query(
      "SELECT * FROM shortfalls WHERE item_id = ? ORDER BY id",
      [itemId]
    );
  } catch {
    shortfalls = [];
  }
  return { adjustments, shortfalls };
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
  const itemCols = new Set<string>();
  try {
    for (const r of db.query("PRAGMA table_info(items)")) {
      if (r.name) itemCols.add(String(r.name));
    }
  } catch {
    // Ignore pragma errors on minimal adapters
  }
  if (!itemCols.has("system_or_kit")) {
    return system === null ? db.query("SELECT * FROM items ORDER BY id") : [];
  }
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

/** The plates an item stands on, with its callout number on each:
 * the reverse of listPlateCallouts, for the identify and media
 * landings that open an item on its plate at its callout. */
export function listPlatesForItem(db: TrackerDb, itemId: string): Row[] {
  return db.query(
    "SELECT plate_id, callout_no, item_id FROM plate_callouts WHERE item_id = ? ORDER BY plate_id, CAST(callout_no AS INTEGER)",
    [itemId]
  );
}

/** A held asset's depiction mappings in the records store: the
 * named-subject bindings a photograph carries (region_kind 'subject'
 * names the depicted item; coordinate regions stand in the corpus
 * overlay, not in this table). */
export function listAssetMappings(db: TrackerDb, assetId: string): Row[] {
  return db.query(
    "SELECT asset_id, entity_kind, entity_id, coverage_kind, region_kind, region_value FROM media_mappings WHERE asset_id = ? ORDER BY entity_kind, entity_id",
    [assetId]
  );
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

const IDENTIFY_SEARCH_COLUMNS = [
  "id",
  "canonical_name",
  "name_as_written",
  "part_number",
  "nsn",
  "commercial_equivalent",
  "local_control_number",
  "notes",
] as const;

/** The columns the items table actually carries: packs are built
 * to different schema vintages, so a served query names only the
 * columns that stand in the opened database. */
export function tableColumns(db: TrackerDb, table: string): Set<string> {
  const cols = new Set<string>();
  try {
    for (const r of db.query(`PRAGMA table_info(${table})`)) {
      if (r.name) cols.add(String(r.name));
    }
  } catch {
    // A table that cannot be described carries no columns.
  }
  return cols;
}

export function searchIdentifyCandidates(db: TrackerDb, fragment: string, limit = 50): Row[] {
  const cols = tableColumns(db, "items");
  const present = IDENTIFY_SEARCH_COLUMNS.filter((c) => cols.has(c));
  if (present.length === 0) return [];
  const like = `%${fragment.replace(/[%_]/g, "")}%`;
  const where = present.map((c) => `${c} LIKE ?`).join(" OR ");
  return db.query(
    `SELECT * FROM items WHERE ${where} ORDER BY id LIMIT ?`,
    [...present.map(() => like), limit]
  );
}

export function findOpenSessionForLocation(db: TrackerDb, locationId: string): Row | null {
  return db.queryOne(
    "SELECT * FROM count_sessions WHERE state = 'open' AND scope_location_id = ? ORDER BY opened_on DESC, id DESC",
    [locationId]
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
  return db.query("SELECT id, name FROM locations ORDER BY name");
}

export function listKits(db: TrackerDb): Row[] {
  return db.query("SELECT id FROM kits ORDER BY id");
}

export function listRequisitions(db: TrackerDb): Row[] {
  return db.query("SELECT id FROM requisitions ORDER BY id");
}

/* ---- CB-SF9: Pure served kit-split derivation ---- */

export interface KitSplitSummary {
  kitId: string;
  memberCount: number;
  distinctLocations: number;
  splitStanding: "intact" | "split" | "unlocated";
  childLocations: Array<{ locationId: string | null; itemCount: number }>;
}

export function deriveKitSplits(db: TrackerDb): KitSplitSummary[] {
  let rows: Row[];
  try {
    rows = db.query(
      `SELECT km.kit_id AS kit_id, i.location_id AS location_id, COUNT(*) AS n
         FROM kit_members km
         JOIN items i ON i.id = km.item_id
        GROUP BY km.kit_id, i.location_id
        ORDER BY km.kit_id, n DESC`
    );
  } catch {
    return [];
  }
  const byKit = new Map<string, Array<{ locationId: string | null; itemCount: number }>>();
  for (const r of rows) {
    const kitId = String(r.kit_id);
    const loc = r.location_id === null || r.location_id === undefined ? null : String(r.location_id);
    const list = byKit.get(kitId) ?? [];
    list.push({ locationId: loc, itemCount: Number(r.n ?? 0) });
    byKit.set(kitId, list);
  }
  return Array.from(byKit.entries()).map(([kitId, childLocations]) => {
    const memberCount = childLocations.reduce((acc, c) => acc + c.itemCount, 0);
    const nonNullLocs = new Set(childLocations.map((c) => c.locationId).filter((l) => l !== null));
    const hasNull = childLocations.some((c) => c.locationId === null);
    let splitStanding: KitSplitSummary["splitStanding"] = "intact";
    if (nonNullLocs.size === 0 && hasNull) splitStanding = "unlocated";
    else if (nonNullLocs.size > 1 || (nonNullLocs.size >= 1 && hasNull)) splitStanding = "split";
    return {
      kitId,
      memberCount,
      distinctLocations: nonNullLocs.size,
      splitStanding,
      childLocations,
    };
  });
}

/* ---- CB-SF11: Programme-to-record linkage summary ---- */

export function getProgrammeExposureSummary(db: TrackerDb): {
  linkageStatus: "linked" | "unlinked_register_weight";
  disclosure: string;
  programmes: Array<{ programmeId: string; itemCount: number }>;
  unlinkedCount: number;
} {
  const total = countItems(db);
  if (!hasColumn(db, "items", "programme_id")) {
    return {
      linkageStatus: "unlinked_register_weight",
      disclosure:
        "No programme_id column is served by this register pack; counts reflect register weight only.",
      programmes: [],
      unlinkedCount: total,
    };
  }
  const rows = db.query(
    `SELECT programme_id, COUNT(*) AS n FROM items
      GROUP BY programme_id ORDER BY n DESC`
  );
  const programmes: Array<{ programmeId: string; itemCount: number }> = [];
  let unlinkedCount = 0;
  for (const r of rows) {
    const pid = r.programme_id ? String(r.programme_id).trim() : "";
    const n = Number(r.n ?? 0);
    if (!pid) unlinkedCount += n;
    else programmes.push({ programmeId: pid, itemCount: n });
  }
  return {
    linkageStatus: programmes.length > 0 ? "linked" : "unlinked_register_weight",
    disclosure:
      programmes.length > 0
        ? "Exposure partitioned by served programme_id column."
        : "No populated programme_id values found; counts reflect register weight only.",
    programmes,
    unlinkedCount,
  };
}

/* ---- CP-11 / SF13: Per-location levels as a served derivation ----
 * Levels derive from the quantities the register itself stands on:
 * per location, the items standing there, their summed on-hand, and
 * the shortfall weight standing against them (shortfall rows joined
 * through their items). No per-location min/max setting stands in any
 * pack's data; the level basis is stated on the derivation's face so
 * no surface presents it as a configured par. */

export interface LocationLevel {
  locationId: string;
  locationName: string | null;
  itemCount: number;
  onHandTotal: number;
  shortfallItemCount: number;
  shortQtyTotal: number;
  lowStockItemIds: string[];
}

export function deriveLocationLevels(db: TrackerDb): LocationLevel[] {
  let itemRows: Row[];
  try {
    itemRows = db.query(
      `SELECT location_id, COUNT(*) AS n, COALESCE(SUM(qty_on_hand_num), 0) AS oh
         FROM items
        WHERE location_id IS NOT NULL
        GROUP BY location_id
        ORDER BY location_id`
    );
  } catch {
    return [];
  }
  const nameById = new Map<string, string>();
  try {
    for (const r of db.query("SELECT id, name FROM locations")) {
      nameById.set(String(r.id), String(r.name ?? r.id));
    }
  } catch {
    /* names are a courtesy; ids carry the level */
  }
  const shortByLoc = new Map<string, { items: Set<string>; qty: number }>();
  try {
    const shortRows = db.query(
      `SELECT i.location_id AS location_id, s.item_id AS item_id,
              COALESCE(s.qty_short, 0) AS qty_short
         FROM shortfalls s
         JOIN items i ON i.id = s.item_id
        WHERE i.location_id IS NOT NULL`
    );
    for (const r of shortRows) {
      const loc = String(r.location_id);
      const entry = shortByLoc.get(loc) ?? { items: new Set<string>(), qty: 0 };
      entry.items.add(String(r.item_id));
      entry.qty += Number(r.qty_short ?? 0);
      shortByLoc.set(loc, entry);
    }
  } catch {
    /* a pack without shortfalls carries levels without shortfall weight */
  }
  return itemRows.map((r) => {
    const locationId = String(r.location_id);
    const short = shortByLoc.get(locationId);
    return {
      locationId,
      locationName: nameById.get(locationId) ?? null,
      itemCount: Number(r.n ?? 0),
      onHandTotal: Number(r.oh ?? 0),
      shortfallItemCount: short ? short.items.size : 0,
      shortQtyTotal: short ? short.qty : 0,
      lowStockItemIds: short ? [...short.items].sort() : [],
    };
  });
}
