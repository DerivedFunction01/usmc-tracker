/** Shared query forms over the served register data. One home
 * per query shape: a form the surfaces and the act layer both
 * need is written here once and imported, never copied. All SQL
 * reads for the headless ports live here (G1 zero-SQL views). */
import type { Row, TrackerDb } from "./db";
import {
  COUNT_LINE_STATE_LABELS,
  DEFAULT_COUNT_POLICY,
  type CountLineState,
  type CountPolicy,
} from "./domain/governance/countContracts";
import { formatDisplayDateTime } from "./utils/dates";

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
  return tableColumns(db, table).has(column);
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

/** The guarded column expression: a served query names a column
 * only when the opened database carries it, and reads NULL under
 * the column's own name otherwise, so one query form serves every
 * schema vintage. `table` is the query's qualifier for the column
 * ("" when the query names the column bare). */
export function guardedExpr(cols: Set<string>, table: string, column: string): string {
  const qualified = table ? `${table}.${column}` : column;
  return cols.has(column) ? qualified : `NULL AS ${column}`;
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
  const cols = tableColumns(db, "items");
  const partNumber = guardedExpr(cols, "i", "part_number");
  const nsn = guardedExpr(cols, "i", "nsn");
  return db.query(
    `SELECT cl.*, i.canonical_name, i.name_as_written, ${partNumber}, ${nsn}
       FROM count_lines cl
       LEFT JOIN items i ON i.id = cl.item_id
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

/** Register items as scope and scan options: served identity only,
 * the identifier a separate element, never the whole label. */
export function listRegisterItemOptions(db: TrackerDb): Row[] {
  const cols = tableColumns(db, "items");
  const partNumber = guardedExpr(cols, "", "part_number");
  return db.query(
    `SELECT id, canonical_name, name_as_written, ${partNumber} FROM items
      ORDER BY canonical_name, id`
  );
}

/* ---- C9 / OH-07: the served count policy, line states, and the
 * cycle programme. The policy stands as data: a pack may carry an
 * override in served_derivations under count_policy; what stands
 * otherwise is the domain default, served whole either way so no
 * surface hard-codes a tolerance or a cadence. */

export function getCountPolicy(db: TrackerDb): CountPolicy {
  let override: Partial<CountPolicy> = {};
  if (tableColumns(db, "served_derivations").size > 0) {
    const row = db.queryOne(
      "SELECT payload FROM served_derivations WHERE name = 'count_policy'");
    if (row?.payload) {
      try {
        override = JSON.parse(String(row.payload)) as Partial<CountPolicy>;
      } catch {
        override = {};
      }
    }
  }
  return {
    blindDefault: override.blindDefault ?? DEFAULT_COUNT_POLICY.blindDefault,
    toleranceAbsFloor: override.toleranceAbsFloor ?? DEFAULT_COUNT_POLICY.toleranceAbsFloor,
    tolerancePct: override.tolerancePct ?? DEFAULT_COUNT_POLICY.tolerancePct,
    cadenceDays: { ...DEFAULT_COUNT_POLICY.cadenceDays, ...(override.cadenceDays ?? {}) },
    defaultClass: override.defaultClass ?? DEFAULT_COUNT_POLICY.defaultClass,
    scopeClasses: { ...(override.scopeClasses ?? {}) },
  };
}

export function listCountLineActs(db: TrackerDb, sessionId: string): Row[] {
  if (tableColumns(db, "count_line_acts").size === 0) return [];
  return db.query(
    "SELECT * FROM count_line_acts WHERE session_id = ? ORDER BY rowid",
    [sessionId]
  );
}

export interface CountLineStanding {
  itemId: string;
  state: CountLineState;
  stateLabel: string;
  countedQty: number | null;
  damagedQty: number | null;
  conditionCode: string | null;
  evidenceAssetId: string | null;
}

/** Each line's standing in the variance machine, derived from the
 * append-only acts (the latest act governs) with the legacy capture
 * summary as the fall-back for a line no act has touched. The label
 * is served display-ready; no surface renders the stored enum. */
export function deriveCountLineStates(
  db: TrackerDb, sessionId: string
): Map<string, CountLineStanding> {
  const out = new Map<string, CountLineStanding>();
  const lines = listCountLines(db, sessionId);
  const acts = listCountLineActs(db, sessionId);
  const latest = new Map<string, Row>();
  for (const act of acts) latest.set(String(act.item_id), act);
  for (const line of lines) {
    const itemId = String(line.item_id);
    const act = latest.get(itemId);
    let state: CountLineState;
    if (act) {
      state = String(act.resulting_state) as CountLineState;
    } else if (line.counted_qty !== null && line.counted_qty !== undefined) {
      state = line.scan_state === "unexpected" ? "pending_review" : "counted";
    } else {
      state = "uncounted";
    }
    out.set(itemId, {
      itemId,
      state,
      stateLabel: COUNT_LINE_STATE_LABELS[state],
      countedQty: (line.counted_qty as number | null) ?? null,
      damagedQty: act ? ((act.damaged_qty as number | null) ?? null) : null,
      conditionCode: act ? ((act.condition_code as string | null) ?? null) : null,
      evidenceAssetId: act ? ((act.evidence_asset_id as string | null) ?? null) : null,
    });
  }
  return out;
}

export function listCountAdjustments(db: TrackerDb, sessionId: string): Row[] {
  return db.query(
    "SELECT * FROM count_adjustments WHERE session_id = ? ORDER BY adjusted_on, id",
    [sessionId]
  );
}

export interface CycleScopeStanding {
  scopeRef: string;
  scopeKind: "location" | "kit";
  scopeId: string;
  label: string;
  className: string;
  cadenceDays: number;
  lastCountedOn: string | null;
  due: boolean;
}

/** The cycle programme as a served derivation: every location and
 * kit scope with its class, its cadence, its last closed count, and
 * whether it stands due under the policy. */
export function deriveCycleProgramme(
  db: TrackerDb, policy: CountPolicy, todayIso: string
): CycleScopeStanding[] {
  const lastByScope = new Map<string, string>();
  for (const s of db.query(
    "SELECT scope_ref, MAX(closed_on) AS last_closed FROM count_sessions WHERE state = 'closed' GROUP BY scope_ref"
  )) {
    if (s.scope_ref && s.last_closed) lastByScope.set(String(s.scope_ref), String(s.last_closed));
  }
  const todayMs = Date.parse(todayIso);
  const standing = (scopeRef: string, kind: "location" | "kit", id: string, label: string) => {
    const className = policy.scopeClasses[scopeRef] ?? policy.defaultClass;
    const cadenceDays = policy.cadenceDays[className] ?? policy.cadenceDays[policy.defaultClass] ?? 90;
    const last = lastByScope.get(scopeRef) ?? null;
    const due = last === null || (todayMs - Date.parse(last)) / 86400000 > cadenceDays;
    return { scopeRef, scopeKind: kind, scopeId: id, label, className, cadenceDays, lastCountedOn: last, due };
  };
  const out: CycleScopeStanding[] = [];
  for (const loc of listLocationScopes(db)) {
    out.push(standing(`location:${String(loc.id)}`, "location", String(loc.id), String(loc.name ?? loc.id)));
  }
  for (const kit of listKits(db)) {
    out.push(standing(`kit:${String(kit.id)}`, "kit", String(kit.id), String(kit.name ?? kit.id)));
  }
  return out;
}

export function listKits(db: TrackerDb): Row[] {
  return db.query("SELECT id, name FROM kits ORDER BY name, id");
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

/** CP-43 / IO-28: the records-only scoped export. The register's records
 * alone (no session staging, no count state), scoped to a location
 * subtree when one is named and to the whole register otherwise, in the
 * export's column order. Optional identifier columns a pack does not
 * carry read as null, never as an invented value. */
export interface RecordsExportRow {
  itemId: string;
  nomenclature: string;
  partNumber: string | null;
  nsn: string | null;
  locationId: string | null;
  qtyOnHand: number | null;
  qtyRequired: string | null;
}

export function listRecordsForExport(db: TrackerDb, locationId: string | null): RecordsExportRow[] {
  const cols = tableColumns(db, "items");
  const pn = cols.has("part_number") ? "i.part_number" : "NULL";
  const nsn = cols.has("nsn") ? "i.nsn" : "NULL";
  const oh = cols.has("qty_on_hand_num") ? "i.qty_on_hand_num" : "NULL";
  const req = cols.has("qty_required_raw") ? "i.qty_required_raw" : "NULL";
  const colsSql =
    `i.id, COALESCE(i.canonical_name, i.name_as_written, i.id) AS nm, ${pn} AS pn, ` +
    `${nsn} AS nsn, i.location_id AS loc, ${oh} AS oh, ${req} AS req`;
  const rows = locationId
    ? itemsInLocationSubtree(db, locationId, colsSql, "ORDER BY i.id")
    : db.query(`SELECT ${colsSql} FROM items i ORDER BY i.id`);
  return rows.map((r) => ({
    itemId: String(r.id),
    nomenclature: String(r.nm ?? r.id),
    partNumber: r.pn ? String(r.pn) : null,
    nsn: r.nsn ? String(r.nsn) : null,
    locationId: r.loc ? String(r.loc) : null,
    qtyOnHand: r.oh === null || r.oh === undefined ? null : Number(r.oh),
    qtyRequired: r.req === null || r.req === undefined ? null : String(r.req),
  }));
}

/** CP-44 / D-2: the downtime period packet, generated from served
 * records: the period's standing (its scope, severity, reserved block,
 * and retention), its register sheet as it stands, and the count sheet
 * population of its scope. Pre-fill is generation over served records
 * only: a field the served layer does not carry prints as its absence. */
export interface DowntimePacket {
  periodId: string;
  openedBy: string;
  openedAtIso: string;
  openedAtLabel: string;
  scopeKind: string;
  scopeRef: string;
  severity: string;
  reason: string;
  state: string;
  retention: string;
  reservedBlock: string[];
  registerLines: Array<{
    lineId: string;
    seq: number;
    subjectRef: string;
    action: string;
    initiator: string;
  }>;
  countItems: Array<{
    itemId: string;
    nomenclature: string;
    expectedQty: number | null;
  }>;
}

export function deriveDowntimePacket(
  db: TrackerDb,
  period: {
    periodId: string;
    openedBy: string;
    openedAtIso: string;
    scopeKind: string;
    scopeRef: string;
    severity: string;
    reason: string;
    state: string;
    retention: string;
    identifierPrefix: string;
    reservedRanges: Array<{ workCenter: string; fromSeq: number; toSeq: number }>;
    registerLines: Array<{ lineId: string; seq: number; subjectRef: string; action: string; initiator: string }>;
  }
): DowntimePacket {
  const toCountItem = (r: Row): DowntimePacket["countItems"][number] => ({
    itemId: String(r.id),
    nomenclature: String(r.nm ?? r.id),
    expectedQty: r.oh === null || r.oh === undefined ? null : Number(r.oh),
  });
  const countItems: DowntimePacket["countItems"] =
    period.scopeKind === "location"
      ? itemsInLocationSubtree(
          db, period.scopeRef, "i.id, COALESCE(i.canonical_name, i.name_as_written, i.id) AS nm, i.qty_on_hand_num AS oh", "ORDER BY i.id"
        ).map(toCountItem)
      : period.scopeKind === "kit"
        ? db.query(
            `SELECT i.id, COALESCE(i.canonical_name, i.name_as_written, i.id) AS nm, i.qty_on_hand_num AS oh
               FROM items i JOIN kit_members km ON km.item_id = i.id
              WHERE km.kit_id = ? ORDER BY i.id`,
            [period.scopeRef]
          ).map(toCountItem)
        : db.query(
            "SELECT id, COALESCE(canonical_name, name_as_written, id) AS nm, qty_on_hand_num AS oh FROM items ORDER BY id"
          ).map(toCountItem);
  return {
    periodId: period.periodId,
    openedBy: period.openedBy,
    openedAtIso: period.openedAtIso,
    openedAtLabel: formatDisplayDateTime(period.openedAtIso),
    scopeKind: period.scopeKind,
    scopeRef: period.scopeRef,
    severity: period.severity,
    reason: period.reason,
    state: period.state,
    retention: period.retention,
    reservedBlock: period.reservedRanges.map(
      (r) => `${r.workCenter}: ${period.identifierPrefix}-${r.fromSeq} to ${period.identifierPrefix}-${r.toSeq}`
    ),
    registerLines: [...period.registerLines]
      .sort((a, b) => a.seq - b.seq)
      .map((l) => ({ lineId: l.lineId, seq: l.seq, subjectRef: l.subjectRef, action: l.action, initiator: l.initiator })),
    countItems,
  };
}
