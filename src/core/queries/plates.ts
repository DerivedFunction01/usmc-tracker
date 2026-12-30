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

export interface PlateRecordStage {
  assetId: string;
  mediaType: string;
  /** Anchored callout regions standing on the records asset, keyed
   * by item: the records store's own copy of the stage's mappings. */
  regions: Array<{ itemId: string; x: number; y: number; w: number; h: number }>;
}

/** A plate's stage as the records store itself carries it: the
 * depicts asset the plate's image resolves from, with the item
 * region mappings standing on that asset. The corpus overlay is
 * the stage's standing source where it stands; where a build
 * carries no corpus payload (the single-file form sheds it), the
 * records store carries the same stage state, and the plate face
 * resolves its rendition claim and its markers from here so the
 * two never disagree (RP-339). The stage asset is the depicts
 * asset carrying the most anchored item regions, ties by asset
 * order, mirroring the corpus stage binding. */
export function listPlateRecordStage(db: TrackerDb, plateId: string): PlateRecordStage | null {
  const assets = db.query(
    `SELECT a.id AS asset_id, a.media_type AS media_type
       FROM media_mappings m
       JOIN assets a ON a.id = m.asset_id
      WHERE m.entity_kind = 'plate' AND m.entity_id = ?
        AND m.coverage_kind = 'depicts'
      ORDER BY a.id`,
    [plateId]
  );
  let best: PlateRecordStage | null = null;
  for (const a of assets) {
    const rows = db.query(
      `SELECT entity_id, region_value FROM media_mappings
        WHERE asset_id = ? AND entity_kind = 'item' AND region_value IS NOT NULL
        ORDER BY entity_id`,
      [String(a.asset_id)]
    );
    const regions: PlateRecordStage["regions"] = [];
    for (const r of rows) {
      try {
        const parsed = JSON.parse(String(r.region_value)) as { x?: unknown; y?: unknown; w?: unknown; h?: unknown };
        const [x, y, w, h] = [parsed.x, parsed.y, parsed.w, parsed.h].map(Number);
        if ([x, y, w, h].every((n) => Number.isFinite(n))) {
          regions.push({ itemId: String(r.entity_id), x, y, w, h });
        }
      } catch {
        // A region that does not parse anchors nothing.
      }
    }
    if (!best || regions.length > best.regions.length) {
      best = { assetId: String(a.asset_id), mediaType: String(a.media_type ?? ""), regions };
    }
  }
  return best;
}

/** Every plate's records-stage anchored count and rendition form,
 * keyed by plate: the index form of listPlateRecordStage for the
 * plate index's rendition lines. */
export function listPlateRecordStageIndex(
  db: TrackerDb
): Map<string, { mediaType: string; anchoredCallouts: number }> {
  const depicts = db.query(
    `SELECT m.entity_id AS plate_id, a.id AS asset_id, a.media_type AS media_type
       FROM media_mappings m
       JOIN assets a ON a.id = m.asset_id
      WHERE m.entity_kind = 'plate' AND m.coverage_kind = 'depicts'
      ORDER BY a.id`
  );
  const counts = new Map<string, number>();
  for (const r of db.query(
    `SELECT asset_id, COUNT(*) AS anchored FROM media_mappings
      WHERE entity_kind = 'item' AND region_value IS NOT NULL
      GROUP BY asset_id`
  )) {
    counts.set(String(r.asset_id), Number(r.anchored ?? 0));
  }
  const index = new Map<string, { mediaType: string; anchoredCallouts: number }>();
  for (const r of depicts) {
    const plateId = String(r.plate_id);
    const anchored = counts.get(String(r.asset_id)) ?? 0;
    const cur = index.get(plateId);
    if (!cur || anchored > cur.anchoredCallouts) {
      index.set(plateId, { mediaType: String(r.media_type ?? ""), anchoredCallouts: anchored });
    }
  }
  return index;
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
