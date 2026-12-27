/** Register record write forms (CP-09 / IO-21): the create and edit
 * acts for register items, kits, and locations. Every write is
 * validated by its domain contract in workflowContracts.ts before it
 * reaches this module; the writes here bind the record to the
 * standing schema, writing only the columns the opened pack's items
 * table carries, and refuse an identity that already stands or a
 * target that does not. */
import type { TrackerDb } from "../db";
import type {
  RegisterItemEdit,
  RegisterItemRecord,
  RegisterNamedRecord,
} from "../domain/governance/workflowContracts";
import { tableColumns } from "./schema";
import { getItemById } from "./items";

export function createRegisterItem(db: TrackerDb, rec: RegisterItemRecord): void {
  if (getItemById(db, rec.itemId)) {
    throw new Error(`Register create refused: item ${rec.itemId} already stands.`);
  }
  const cols = tableColumns(db, "items");
  const values: Record<string, unknown> = {
    id: rec.itemId,
    location_id: rec.locationId,
    plate_id: rec.plateId,
    callout_no: rec.calloutNo,
    qty_on_hand_num: rec.qtyOnHand,
    canonical_name: rec.name,
    name_as_written: rec.name,
    part_number: rec.partNumber,
    nsn: rec.nsn,
    cage: rec.cage,
    configuration: rec.configuration,
    system_or_kit: rec.systemOrKit,
  };
  const present = Object.keys(values).filter((c) => cols.has(c));
  db.run(
    `INSERT INTO items (${present.join(", ")}) VALUES (${present.map(() => "?").join(", ")})`,
    present.map((c) => values[c] as never)
  );
}

const EDIT_COLUMNS: Record<string, string> = {
  name: "canonical_name",
  partNumber: "part_number",
  nsn: "nsn",
  cage: "cage",
  configuration: "configuration",
  systemOrKit: "system_or_kit",
  qtyOnHand: "qty_on_hand_num",
};

export function updateRegisterItem(db: TrackerDb, edit: RegisterItemEdit): void {
  if (!getItemById(db, edit.itemId)) {
    throw new Error(`Register edit refused: item ${edit.itemId} does not stand.`);
  }
  const cols = tableColumns(db, "items");
  const sets: string[] = [];
  const params: unknown[] = [];
  for (const [field, column] of Object.entries(EDIT_COLUMNS)) {
    const value = (edit.patch as Record<string, unknown>)[field];
    if (value === undefined || !cols.has(column)) continue;
    sets.push(`${column} = ?`);
    params.push(value);
    if (field === "name" && cols.has("name_as_written")) {
      sets.push("name_as_written = ?");
      params.push(value);
    }
  }
  if (sets.length === 0) {
    throw new Error("Register edit refused: no named field stands on this pack's schema.");
  }
  db.run(`UPDATE items SET ${sets.join(", ")} WHERE id = ?`, [...params, edit.itemId] as never[]);
}

export function createRegisterKit(db: TrackerDb, rec: RegisterNamedRecord): void {
  const existing = db.queryOne("SELECT id FROM kits WHERE id = ?", [rec.recordId]);
  if (existing) {
    throw new Error(`Register create refused: kit ${rec.recordId} already stands.`);
  }
  db.run("INSERT INTO kits (id, name) VALUES (?, ?)", [rec.recordId, rec.name]);
}

export function createRegisterLocation(db: TrackerDb, rec: RegisterNamedRecord): void {
  const existing = db.queryOne("SELECT id FROM locations WHERE id = ?", [rec.recordId]);
  if (existing) {
    throw new Error(`Register create refused: location ${rec.recordId} already stands.`);
  }
  if (rec.parentId) {
    const parent = db.queryOne("SELECT id FROM locations WHERE id = ?", [rec.parentId]);
    if (!parent) {
      throw new Error(`Register create refused: parent location ${rec.parentId} does not stand.`);
    }
  }
  db.run("INSERT INTO locations (id, parent_id, name) VALUES (?, ?, ?)", [
    rec.recordId,
    rec.parentId,
    rec.name,
  ]);
}

export function addKitMember(db: TrackerDb, kitId: string, itemId: string): void {
  const kit = db.queryOne("SELECT id FROM kits WHERE id = ?", [kitId]);
  if (!kit) throw new Error(`Kit membership refused: kit ${kitId} does not stand.`);
  if (!getItemById(db, itemId)) {
    throw new Error(`Kit membership refused: item ${itemId} does not stand.`);
  }
  const standing = db.queryOne(
    "SELECT kit_id FROM kit_members WHERE kit_id = ? AND item_id = ?",
    [kitId, itemId]
  );
  if (standing) return;
  db.run("INSERT INTO kit_members (kit_id, item_id) VALUES (?, ?)", [kitId, itemId]);
}
