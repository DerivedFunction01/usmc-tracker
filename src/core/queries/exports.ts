/** Export query forms: the records-only scoped export and the
 * downtime period packet, generated from served records alone. */
import type { Row, TrackerDb } from "../db";
import { itemsInLocationSubtree } from "./locations";
import { tableColumns } from "./schema";
import { formatDisplayDateTime } from "../utils/dates";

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
