/** Evidence-to-slot attachment derivation (CP-23).
 *
 * Analogue establishment, read on the current line: SF1 convicted
 * the retired base's served layer, where shortfall evidence rows
 * stood with no served link to the register item or container slot
 * they counted against. On this line the analogue stands in part:
 * count-line acts carry an evidence asset on their record, and media
 * mappings bind assets to items and plates. What had no served home
 * is the derivation joining them: for each shortfall (the evidence
 * row), the item it counts against, the container slot it stands in
 * (its plate and callout, its kit membership, its location), and
 * the evidence assets attached to that item and that slot. This
 * module is that derivation; surfaces consume it ready-made. */
import type { Row, TrackerDb } from "../db";
import { getItemById, listAllShortfalls } from "./items";
import { hasColumn } from "./schema";

export interface EvidenceAttachment {
  assetId: string;
  source: "count_act" | "media_mapping";
  sessionId: string | null;
  entityKind: string;
  entityId: string;
}

export interface ShortfallEvidence {
  shortfallId: string;
  itemId: string | null;
  shortfallClass: string;
  qtyShort: number | null;
  /** The container slot the shortfall counts against: the item's
   * plate and callout where it stands depicted, else its location. */
  slotPlateId: string | null;
  slotCalloutNo: string | null;
  locationId: string | null;
  kitIds: string[];
  attachments: EvidenceAttachment[];
}

function attachmentsForSlot(
  db: TrackerDb,
  itemId: string,
  plateId: string | null
): EvidenceAttachment[] {
  const out: EvidenceAttachment[] = [];
  const seen = new Set<string>();
  const push = (a: EvidenceAttachment) => {
    const key = `${a.source}:${a.assetId}:${a.sessionId ?? ""}`;
    if (seen.has(key)) return;
    seen.add(key);
    out.push(a);
  };
  if (hasColumn(db, "count_line_acts", "evidence_asset_id")) {
    let rows: Row[] = [];
    try {
      rows = db.query(
        `SELECT session_id, evidence_asset_id FROM count_line_acts
          WHERE item_id = ? AND evidence_asset_id IS NOT NULL AND evidence_asset_id <> ''
          ORDER BY acted_on, id`,
        [itemId]
      );
    } catch {
      rows = [];
    }
    for (const r of rows) {
      push({
        assetId: String(r.evidence_asset_id),
        source: "count_act",
        sessionId: r.session_id ? String(r.session_id) : null,
        entityKind: "item",
        entityId: itemId,
      });
    }
  }
  let mappings: Row[] = [];
  try {
    mappings = plateId
      ? db.query(
          `SELECT asset_id, entity_kind, entity_id FROM media_mappings
            WHERE (entity_kind = 'item' AND entity_id = ?)
               OR (entity_kind = 'plate' AND entity_id = ?)
            ORDER BY asset_id`,
          [itemId, plateId]
        )
      : db.query(
          `SELECT asset_id, entity_kind, entity_id FROM media_mappings
            WHERE entity_kind = 'item' AND entity_id = ?
            ORDER BY asset_id`,
          [itemId]
        );
  } catch {
    mappings = [];
  }
  for (const m of mappings) {
    push({
      assetId: String(m.asset_id),
      source: "media_mapping",
      sessionId: null,
      entityKind: String(m.entity_kind),
      entityId: String(m.entity_id),
    });
  }
  return out;
}

/** Every shortfall row with the slot it counts against and the
 * evidence attached to that slot, derived from served fields alone. */
export function deriveShortfallEvidence(db: TrackerDb): ShortfallEvidence[] {
  return listAllShortfalls(db).map((sf) => {
    const itemId = sf.item_id ? String(sf.item_id) : null;
    const item = itemId ? getItemById(db, itemId) : null;
    const plateId = item?.plate_id ? String(item.plate_id) : null;
    const calloutNo = item?.callout_no ? String(item.callout_no) : null;
    let kitIds: string[] = [];
    if (itemId) {
      try {
        kitIds = db
          .query("SELECT kit_id FROM kit_members WHERE item_id = ? ORDER BY kit_id", [itemId])
          .map((r) => String(r.kit_id));
      } catch {
        kitIds = [];
      }
    }
    return {
      shortfallId: String(sf.id),
      itemId,
      shortfallClass: String(sf.shortfall_class ?? sf.class ?? ""),
      qtyShort:
        sf.qty_short === null || sf.qty_short === undefined ? null : Number(sf.qty_short),
      slotPlateId: plateId,
      slotCalloutNo: calloutNo,
      locationId: item?.location_id ? String(item.location_id) : null,
      kitIds,
      attachments: itemId ? attachmentsForSlot(db, itemId, plateId) : [],
    };
  });
}

/** The evidence attachments standing on one item's slot, for the
 * item's own record face. */
export function listItemEvidenceAttachments(
  db: TrackerDb,
  itemId: string
): EvidenceAttachment[] {
  const item = getItemById(db, itemId);
  if (!item) return [];
  const plateId = item.plate_id ? String(item.plate_id) : null;
  return attachmentsForSlot(db, itemId, plateId);
}
