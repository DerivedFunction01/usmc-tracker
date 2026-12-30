/** Session query forms: the count sessions, their lines, the
 * served count policy, and the line standings derived from the
 * append-only acts. */
import type { Row, TrackerDb } from "../db";
import {
  COUNT_LINE_STATE_LABELS,
  DEFAULT_COUNT_POLICY,
  type CountLineState,
  type CountPolicy,
} from "../domain/governance/countContracts";
import { displayLocationName } from "../domain/labels/humanLabels";
import { guardedExpr, tableColumns } from "./schema";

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
  return db
    .query("SELECT id, name FROM locations ORDER BY name")
    .map((r) => ({ ...r, name: displayLocationName(r.name) }));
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
