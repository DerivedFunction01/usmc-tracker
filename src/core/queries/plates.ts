/** Plate query forms: the plates, their callouts, and the
 * reverse keying from a part identifier to its figure. */
import type { Row, TrackerDb } from "../db";
import { guardedExpr, tableColumns } from "./schema";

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

/** Every plate's callout item ids, keyed by plate: the membership
 * index the plate surfaces read in one pass when a plate's callouts
 * must be matched against what its assets carry. */
export function listPlateCalloutIndex(db: TrackerDb): Map<string, Set<string>> {
  const rows = db.query("SELECT plate_id, item_id FROM plate_callouts");
  const index = new Map<string, Set<string>>();
  for (const r of rows) {
    if (!r.plate_id || !r.item_id) continue;
    const key = String(r.plate_id);
    const set = index.get(key) ?? new Set<string>();
    set.add(String(r.item_id));
    index.set(key, set);
  }
  return index;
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
  const partNumber = guardedExpr(cols, "i", "part_number");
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
