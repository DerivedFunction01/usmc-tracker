/* Unit suite: register record acts (CP-09 / IO-21).
 * Covers the register record contracts in workflowContracts.ts and
 * the write forms in queries/registerRecords.ts over a fictional
 * fixture database on the records schema. All records are fictional
 * fixtures with fixed timestamps.
 */
import assert from "node:assert/strict";
import { test } from "node:test";
import { loadCore } from "../harness.mjs";

const { TrackerDb, queries, workflowContracts } = await loadCore();
const STAMP = "2026-07-01T09:00:00Z";

async function fixtureDb() {
  const db = await TrackerDb.emptyWithRecordsSchema();
  db.run("INSERT INTO locations VALUES ('LOC-A', NULL, 'Bay A')");
  db.run(
    "INSERT INTO items (id, location_id, qty_on_hand_num, canonical_name, name_as_written, part_number, nsn) VALUES ('ITM-1', 'LOC-A', 3, 'Widget', 'WIDGET', 'PN-1', '1000-00-000-0001')"
  );
  db.run("INSERT INTO kits VALUES ('KIT-1', 'Fixture Kit')");
  db.run("INSERT INTO kit_members VALUES ('KIT-1', 'ITM-1')");
  return db;
}

test("register-acts: an item creation record requires identity, name, and author", () => {
  assert.throws(
    () => workflowContracts.buildRegisterItemRecord({ itemId: "", name: "X", author: "op", recordedAtIso: STAMP }),
    /itemId is required/
  );
  assert.throws(
    () => workflowContracts.buildRegisterItemRecord({ itemId: "ITM-9", name: " ", author: "op", recordedAtIso: STAMP }),
    /name is required/
  );
  assert.throws(
    () =>
      workflowContracts.buildRegisterItemRecord({
        itemId: "ITM-9",
        name: "X",
        author: "op",
        qtyOnHand: -1,
        recordedAtIso: STAMP,
      }),
    /qtyOnHand must be a non-negative number/
  );
});

test("register-acts: create lands the item and a duplicate identity is refused", async () => {
  const db = await fixtureDb();
  const rec = workflowContracts.buildRegisterItemRecord({
    itemId: "ITM-2",
    name: "Gadget",
    author: "operator-1",
    locationId: "LOC-A",
    partNumber: "PN-2",
    qtyOnHand: 5,
    recordedAtIso: STAMP,
  });
  queries.createRegisterItem(db, rec);
  const row = queries.getItemById(db, "ITM-2");
  assert.equal(row.canonical_name, "Gadget");
  assert.equal(Number(row.qty_on_hand_num), 5);
  assert.throws(() => queries.createRegisterItem(db, rec), /already stands/);
  db.close();
});

test("register-acts: an edit names its fields, lands them, and refuses an empty patch", async () => {
  const db = await fixtureDb();
  assert.throws(
    () => workflowContracts.buildRegisterItemEdit("ITM-1", {}, "operator-1", STAMP),
    /at least one field/
  );
  const edit = workflowContracts.buildRegisterItemEdit(
    "ITM-1",
    { name: "Widget Mk2", qtyOnHand: 7 },
    "operator-1",
    STAMP
  );
  queries.updateRegisterItem(db, edit);
  const row = queries.getItemById(db, "ITM-1");
  assert.equal(row.canonical_name, "Widget Mk2");
  assert.equal(Number(row.qty_on_hand_num), 7);
  assert.equal(row.part_number, "PN-1");
  const missing = workflowContracts.buildRegisterItemEdit("ITM-X", { name: "Nope" }, "operator-1", STAMP);
  assert.throws(() => queries.updateRegisterItem(db, missing), /does not stand/);
  db.close();
});

test("register-acts: kit and location creations land and refuse duplicates and orphan parents", async () => {
  const db = await fixtureDb();
  const kit = workflowContracts.buildRegisterKitRecord({
    recordId: "KIT-2",
    name: "Second Kit",
    author: "operator-1",
    recordedAtIso: STAMP,
  });
  queries.createRegisterKit(db, kit);
  assert.throws(() => queries.createRegisterKit(db, kit), /already stands/);
  queries.addKitMember(db, "KIT-2", "ITM-1");
  assert.deepEqual(queries.getItemContainment(db, "ITM-1").kits, ["KIT-1", "KIT-2"]);

  const loc = workflowContracts.buildRegisterLocationRecord({
    recordId: "LOC-B",
    name: "Bay B",
    parentId: "LOC-A",
    author: "operator-1",
    recordedAtIso: STAMP,
  });
  queries.createRegisterLocation(db, loc);
  assert.equal(queries.getLocationName(db, "LOC-B"), "Bay B");
  const orphan = workflowContracts.buildRegisterLocationRecord({
    recordId: "LOC-C",
    name: "Bay C",
    parentId: "LOC-MISSING",
    author: "operator-1",
    recordedAtIso: STAMP,
  });
  assert.throws(() => queries.createRegisterLocation(db, orphan), /parent location .* does not stand/);
  db.close();
});
