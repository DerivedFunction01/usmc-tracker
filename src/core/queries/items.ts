/** Item query forms: containment and history, the persistent
 * condition record, and the register's item reads. */
import type { Row, TrackerDb } from "../db";
import { getLocationName } from "./locations";
import { hasColumn, tableColumns } from "./schema";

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
  const itemCols = tableColumns(db, "items");
  if (!itemCols.has("system_or_kit")) {
    // A schema vintage with no system column: every row stands
    // system-less, and the population reads as the one system-less
    // group, the same form the GROUP BY returns for NULL systems.
    const row = db.queryOne("SELECT COUNT(*) AS n FROM items");
    return [{ system: null, n: Number(row?.n ?? 0) }];
  }
  return db.query(
    `SELECT system_or_kit AS system, COUNT(*) AS n FROM items
      GROUP BY system_or_kit ORDER BY system_or_kit`
  );
}

export function listItemsBySystem(db: TrackerDb, system: string | null): Row[] {
  const itemCols = tableColumns(db, "items");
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
