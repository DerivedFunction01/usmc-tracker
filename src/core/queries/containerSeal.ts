/** IO-04: sealed-container readiness inheritance with earliest due.
 * A container face inherits its contents standing from a named last
 * full check while its seal stands unbroken, and displays the
 * earliest calibration or expiry due among its contents, computed.
 * The seal certifies no recorded opening since the named check,
 * never the contents themselves; the check's provenance stands on
 * the derivation's face beside the inheritance. A due that cannot
 * be computed from served data stands non-computable, never as a
 * fabricated date. */
import type { Row, TrackerDb } from "../db";
import { guardedExpr, tableColumns } from "./schema";

export interface ContainerSealStanding {
  locationId: string;
  /* The seal record, where the pack serves one (the optional
   * container_seals table). Null fields stand where no seal record
   * stands for the location. */
  sealNumber: string | null;
  sealedOn: string | null;
  sealBrokenOn: string | null;
  sealIntact: boolean;
  lastFullCheckOn: string | null;
  lastFullCheckBy: string | null;
  /* True only while a seal record stands unbroken: the contents
   * standing is inherited from the last full check named here. */
  inheritsFromCheck: boolean;
  contentsItemCount: number;
  earliestDue: string | null;
  earliestDueItemId: string | null;
  dueStanding: "computed" | "non_computable";
}

const DUE_COLUMNS = ["calibration_due", "expiry_date", "due_on", "next_due"] as const;

export function deriveContainerSealStanding(
  db: TrackerDb, locationId: string
): ContainerSealStanding {
  let seal: Row | null = null;
  try {
    const rows = db.query(
      `SELECT seal_number, sealed_on, broken_on, last_full_check_on, last_full_check_by
         FROM container_seals WHERE location_id = ? ORDER BY sealed_on DESC LIMIT 1`,
      [locationId]
    );
    seal = rows[0] ?? null;
  } catch {
    /* a pack without the container_seals table carries no seal
     * record; the standing below states that plainly */
  }
  const sealBrokenOn = seal?.broken_on ? String(seal.broken_on) : null;
  const sealIntact = seal !== null && sealBrokenOn === null;

  /* Contents: the items standing at the location or below it in
   * the location tree. */
  const subtree = new Set<string>([locationId]);
  try {
    const locs = db.query("SELECT id, parent_id FROM locations");
    let grew = true;
    while (grew) {
      grew = false;
      for (const r of locs) {
        const id = String(r.id);
        if (!subtree.has(id) && r.parent_id && subtree.has(String(r.parent_id))) {
          subtree.add(id);
          grew = true;
        }
      }
    }
  } catch {
    /* the location itself still carries its direct contents */
  }
  const itemCols = tableColumns(db, "items");
  const dueExprs = DUE_COLUMNS.map((c) => guardedExpr(itemCols, "", c));
  let items: Row[] = [];
  try {
    items = db.query(
      `SELECT id, location_id, ${dueExprs.join(", ")} FROM items WHERE location_id IS NOT NULL`
    );
  } catch {
    items = [];
  }
  const contents = items.filter((r) => r.location_id && subtree.has(String(r.location_id)));
  let earliestDue: string | null = null;
  let earliestDueItemId: string | null = null;
  for (const r of contents) {
    for (const col of DUE_COLUMNS) {
      const v = r[col];
      if (v === null || v === undefined || String(v).trim() === "") continue;
      const iso = String(v);
      if (earliestDue === null || iso < earliestDue) {
        earliestDue = iso;
        earliestDueItemId = String(r.id);
      }
      break;
    }
  }
  return {
    locationId,
    sealNumber: seal?.seal_number ? String(seal.seal_number) : null,
    sealedOn: seal?.sealed_on ? String(seal.sealed_on) : null,
    sealBrokenOn,
    sealIntact,
    lastFullCheckOn: seal?.last_full_check_on ? String(seal.last_full_check_on) : null,
    lastFullCheckBy: seal?.last_full_check_by ? String(seal.last_full_check_by) : null,
    inheritsFromCheck: sealIntact && Boolean(seal?.last_full_check_on),
    contentsItemCount: contents.length,
    earliestDue,
    earliestDueItemId,
    dueStanding: earliestDue !== null ? "computed" : "non_computable",
  };
}
