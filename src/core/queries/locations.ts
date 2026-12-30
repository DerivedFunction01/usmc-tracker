/** Location-tree query forms: the subtree descent and the
 * location reads of the served register. */
import type { Row, TrackerDb } from "../db";
import { displayLocationName } from "../domain/labels/humanLabels";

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
  return db
    .query("SELECT * FROM locations ORDER BY name")
    .map((r) => ({ ...r, name: displayLocationName(r.name) }));
}

export function getLocationById(db: TrackerDb, locationId: string): Row | null {
  const row = db.queryOne("SELECT * FROM locations WHERE id = ?", [locationId]);
  return row ? { ...row, name: displayLocationName(row.name) } : null;
}

export function getLocationName(db: TrackerDb, locationId: string): string {
  const row = db.queryOne("SELECT name FROM locations WHERE id = ?", [locationId]);
  return row ? displayLocationName(row.name) : locationId;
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
