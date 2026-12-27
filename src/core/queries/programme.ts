/** Programme query forms: the cycle programme, kit splits,
 * programme exposure, and per-location levels, each a served
 * derivation over the register's own records. */
import type { Row, TrackerDb } from "../db";
import type { CountPolicy } from "../domain/governance/countContracts";
import { countItems } from "./locations";
import { hasColumn } from "./schema";
import { listLocationScopes } from "./sessions";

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
  return db.query("SELECT id, state FROM requisitions ORDER BY id");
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
 * no surface presents it as a configured par. Where the pack serves
 * the optional location_levels table, its min_qty and max_qty stand
 * as the configured per-location levels and the standing derives
 * against them; a location with no configured level stands
 * non_computable, never at a zero threshold. */

export type LocationLevelStanding =
  | "below_min"
  | "above_max"
  | "within"
  | "non_computable";

export interface LocationLevel {
  locationId: string;
  locationName: string | null;
  itemCount: number;
  onHandTotal: number;
  shortfallItemCount: number;
  shortQtyTotal: number;
  lowStockItemIds: string[];
  /* IO-33 / CP-11: the configured per-location minimum and maximum
   * where the pack serves them (the optional location_levels table).
   * Both stand null where no level is configured, and the standing
   * then reads non_computable: a missing level is a state, never a
   * zero threshold. */
  minQty: number | null;
  maxQty: number | null;
  standing: LocationLevelStanding;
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
  const configured = new Map<string, { minQty: number | null; maxQty: number | null }>();
  try {
    for (const r of db.query(
      "SELECT location_id, min_qty, max_qty FROM location_levels"
    )) {
      configured.set(String(r.location_id), {
        minQty: r.min_qty === null || r.min_qty === undefined ? null : Number(r.min_qty),
        maxQty: r.max_qty === null || r.max_qty === undefined ? null : Number(r.max_qty),
      });
    }
  } catch {
    /* a pack without the location_levels table carries no configured
     * levels; every standing below reads non_computable */
  }
  return itemRows.map((r) => {
    const locationId = String(r.location_id);
    const short = shortByLoc.get(locationId);
    const onHandTotal = Number(r.oh ?? 0);
    const level = configured.get(locationId) ?? { minQty: null, maxQty: null };
    let standing: LocationLevelStanding = "non_computable";
    if (level.minQty !== null || level.maxQty !== null) {
      if (level.minQty !== null && onHandTotal < level.minQty) standing = "below_min";
      else if (level.maxQty !== null && onHandTotal > level.maxQty) standing = "above_max";
      else standing = "within";
    }
    return {
      locationId,
      locationName: nameById.get(locationId) ?? null,
      itemCount: Number(r.n ?? 0),
      onHandTotal,
      shortfallItemCount: short ? short.items.size : 0,
      shortQtyTotal: short ? short.qty : 0,
      lowStockItemIds: short ? [...short.items].sort() : [],
      minQty: level.minQty,
      maxQty: level.maxQty,
      standing,
    };
  });
}
