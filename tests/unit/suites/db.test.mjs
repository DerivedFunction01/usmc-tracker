/* Unit suite: the records database, its queries, and count sessions.
 * Covers src/core/db.ts, src/core/queries/index.ts, and
 * src/core/sessions.ts over a fictional fixture database built on
 * the records schema. Session ids and dates are read for shape and
 * effect, never for their generated values.
 */
import assert from "node:assert/strict";
import { test } from "node:test";
import { loadCore } from "../harness.mjs";

const { TrackerDb, queries, sessions, itemProjections } = await loadCore();

async function fixtureDb() {
  const db = await TrackerDb.emptyWithRecordsSchema();
  db.run("INSERT INTO locations VALUES ('LOC-ROOT', NULL, 'Root Bay')");
  db.run("INSERT INTO locations VALUES ('LOC-A', 'LOC-ROOT', 'Bay A')");
  db.run("INSERT INTO locations VALUES ('LOC-A1', 'LOC-A', 'Bay A Shelf 1')");
  db.run("INSERT INTO locations VALUES ('LOC-B', 'LOC-ROOT', 'Bay B')");
  db.run(
    "INSERT INTO items (id, location_id, plate_id, callout_no, qty_on_hand_num, canonical_name, name_as_written, part_number, nsn, system_or_kit) VALUES ('ITM-1', 'LOC-A', 'PLT-1', '1', 3, 'Widget', 'WIDGET', 'PN-1', '1000-00-000-0001', 'SYS-1')"
  );
  db.run(
    "INSERT INTO items (id, location_id, plate_id, callout_no, qty_on_hand_num, canonical_name, name_as_written, part_number, nsn, system_or_kit) VALUES ('ITM-2', 'LOC-A1', 'PLT-1', '2', 5, 'Gadget', 'GADGET', 'PN-2', '1000-00-000-0002', 'SYS-1')"
  );
  db.run(
    "INSERT INTO items (id, location_id, plate_id, callout_no, qty_on_hand_num, canonical_name, name_as_written, part_number, nsn, system_or_kit) VALUES ('ITM-3', 'LOC-B', NULL, NULL, 1, 'Sprocket', 'SPROCKET', 'PN-3', '1000-00-000-0003', 'SYS-2')"
  );
  db.run(
    "INSERT INTO items (id, location_id, plate_id, callout_no, qty_on_hand_num, canonical_name, name_as_written, part_number, nsn, system_or_kit) VALUES ('ITM-4', NULL, NULL, NULL, 2, 'Loose Bolt', 'LOOSE BOLT', 'PN-4', '1000-00-000-0004', 'SYS-2')"
  );
  db.run("INSERT INTO plates VALUES ('PLT-1', 'Fixture Plate', 'FIG-1')");
  db.run("INSERT INTO plate_callouts VALUES ('PLT-1', '1', 'ITM-1')");
  db.run("INSERT INTO plate_callouts VALUES ('PLT-1', '2', 'ITM-2')");
  db.run("INSERT INTO kits VALUES ('KIT-1', 'Fixture Kit')");
  db.run("INSERT INTO kit_members VALUES ('KIT-1', 'ITM-1')");
  db.run("INSERT INTO kit_members VALUES ('KIT-1', 'ITM-3')");
  return db;
}

test("db: the records plate stage carries the depicts asset and its anchored regions", async () => {
  const db = await fixtureDb();
  db.run("INSERT INTO assets (id, kind, storage_key, media_type) VALUES ('AST-PAGE', 'plate', 'aa/page.svg', 'image/svg+xml')");
  db.run("INSERT INTO assets (id, kind, storage_key, media_type) VALUES ('AST-DRAW', 'plate', 'bb/draw.png', 'image/png')");
  db.run("INSERT INTO media_mappings VALUES ('AST-PAGE', 'plate', 'PLT-1', 'depicts', 'rect_norm', '{\"x\":0,\"y\":0,\"w\":1,\"h\":1}')");
  db.run("INSERT INTO media_mappings VALUES ('AST-DRAW', 'plate', 'PLT-1', 'depicts', 'rect_norm', '{\"x\":0,\"y\":0,\"w\":1,\"h\":1}')");
  db.run("INSERT INTO media_mappings VALUES ('AST-DRAW', 'item', 'ITM-1', 'depicts', 'rect_norm', '{\"x\":0.1,\"y\":0.2,\"w\":0.05,\"h\":0.05}')");
  db.run("INSERT INTO media_mappings VALUES ('AST-DRAW', 'item', 'ITM-2', 'depicts', 'rect_norm', '{\"x\":0.3,\"y\":0.4,\"w\":0.05,\"h\":0.05}')");
  const stage = queries.listPlateRecordStage(db, "PLT-1");
  assert.equal(stage.assetId, "AST-DRAW");
  assert.equal(stage.mediaType, "image/png");
  assert.equal(stage.regions.length, 2);
  assert.equal(stage.regions[0].itemId, "ITM-1");
  const index = queries.listPlateRecordStageIndex(db);
  assert.equal(index.get("PLT-1").anchoredCallouts, 2);
  assert.equal(index.get("PLT-1").mediaType, "image/png");
  db.close();
});

test("db: an opened database round-trips through exported bytes", async () => {
  const db = await fixtureDb();
  const reopened = await TrackerDb.open(db.exportBytes());
  assert.equal(queries.countItems(reopened), 4);
  assert.equal(queries.getItemById(reopened, "ITM-2").canonical_name, "Gadget");
  db.close();
  reopened.close();
});

test("db: mergeFrom unions by identity and never displaces standing rows", async () => {
  const active = await fixtureDb();
  const peer = await TrackerDb.emptyWithRecordsSchema();
  peer.run("INSERT INTO locations VALUES ('LOC-C', NULL, 'Bay C')");
  peer.run(
    "INSERT INTO items (id, location_id, qty_on_hand_num, canonical_name) VALUES ('ITM-1', 'LOC-A', 99, 'Displaced Name')"
  );
  peer.run(
    "INSERT INTO items (id, location_id, qty_on_hand_num, canonical_name) VALUES ('ITM-9', 'LOC-C', 7, 'Peer Widget')"
  );
  const merged = active.mergeFrom(peer);
  assert.equal(merged.locations, 1);
  assert.equal(merged.items, 1);
  assert.equal(queries.countItems(active), 5);
  assert.equal(queries.getItemById(active, "ITM-1").canonical_name, "Widget");
  assert.equal(queries.getItemById(active, "ITM-9").canonical_name, "Peer Widget");
  active.close();
  peer.close();
});

test("queries: location reads walk the subtree and name the tray", async () => {
  const db = await fixtureDb();
  assert.equal(queries.countItems(db), 4);
  assert.equal(queries.listLocations(db).length, 4);
  assert.equal(queries.getLocationName(db, "LOC-A1"), "Bay A Shelf 1");
  assert.equal(queries.getLocationName(db, "LOC-GHOST"), "LOC-GHOST");
  assert.equal(queries.getLocationById(db, "LOC-GHOST"), null);
  const subtree = queries.itemsInLocationSubtree(db, "LOC-A", "i.id", "ORDER BY i.id");
  assert.deepEqual(subtree.map((r) => r.id), ["ITM-1", "ITM-2"]);
  assert.equal(queries.countNoLocationTray(db), 1);
  assert.deepEqual(queries.listNoLocationTray(db).map((r) => r.id), ["ITM-4"]);
  db.close();
});

test("queries: plate reads join callouts to their items", async () => {
  const db = await fixtureDb();
  assert.equal(queries.getPlateById(db, "PLT-1").title, "Fixture Plate");
  const plates = queries.listPlatesWithCalloutCounts(db);
  assert.equal(plates.length, 1);
  assert.equal(Number(plates[0].anchored), 2);
  assert.deepEqual(queries.listPlateCallouts(db, "PLT-1").map((r) => r.item_id), ["ITM-1", "ITM-2"]);
  assert.deepEqual(queries.listPlateParts(db, "PLT-1").map((r) => r.id), ["ITM-1", "ITM-2"]);
  db.close();
});

test("queries: identify search matches fragments across the standing columns", async () => {
  const db = await fixtureDb();
  assert.deepEqual(queries.searchIdentifyCandidates(db, "GADGET").map((r) => r.id), ["ITM-2"]);
  assert.deepEqual(queries.searchIdentifyCandidates(db, "1000-00-000-0003").map((r) => r.id), ["ITM-3"]);
  assert.deepEqual(queries.searchIdentifyCandidates(db, "PN-1").map((r) => r.id), ["ITM-1"]);
  assert.deepEqual(queries.searchIdentifyCandidates(db, "ZZZZ-absent"), []);
  db.close();
});

test("queries: kit splits read split and intact kits apart", async () => {
  const db = await fixtureDb();
  db.run("INSERT INTO kits VALUES ('KIT-2', 'Intact Kit')");
  db.run("INSERT INTO kit_members VALUES ('KIT-2', 'ITM-2')");
  const splits = queries.deriveKitSplits(db);
  const split = splits.find((k) => k.kitId === "KIT-1");
  const intact = splits.find((k) => k.kitId === "KIT-2");
  assert.equal(split.splitStanding, "split");
  assert.equal(split.distinctLocations, 2);
  assert.equal(intact.splitStanding, "intact");
  db.close();
});

test("queries: systems group the population", async () => {
  const db = await fixtureDb();
  assert.deepEqual(queries.listSystems(db).map((r) => r.system), ["SYS-1", "SYS-2"]);
  assert.deepEqual(queries.listItemsBySystem(db, "SYS-2").map((r) => r.id), ["ITM-3", "ITM-4"]);
  assert.equal(queries.listAllItems(db).length, 4);
  db.close();
});

/* A population carrying a system-less row: the row stands in the
 * whole population, in its own system-less group, and in the
 * identify candidate set, reachable by every field it carries. */
async function systemlessDb() {
  const db = await TrackerDb.emptyWithRecordsSchema();
  db.run("INSERT INTO locations VALUES ('LOC-A', NULL, 'Bay A')");
  db.run(
    "INSERT INTO items (id, location_id, plate_id, callout_no, qty_on_hand_num, canonical_name, name_as_written, part_number, nsn, system_or_kit) VALUES ('KIT-ROW-5', 'LOC-A', 'PLT-9', '8', 2, 'Parts Kit, Test Joint', 'PARTS KIT, TEST JOINT', 'PN-KIT-5', '1000-00-000-0005', NULL)"
  );
  db.run(
    "INSERT INTO items (id, location_id, plate_id, callout_no, qty_on_hand_num, canonical_name, name_as_written, part_number, nsn, system_or_kit) VALUES ('ITM-6', 'LOC-A', NULL, NULL, 1, 'Bracket', 'BRACKET', 'PN-6', '1000-00-000-0006', 'SYS-9')"
  );
  return db;
}

test("queries: a system-less row stands in the population whole and in its own group", async () => {
  const db = await systemlessDb();
  assert.deepEqual(queries.listAllItems(db).map((r) => r.id), ["ITM-6", "KIT-ROW-5"]);
  assert.deepEqual(queries.listItemsBySystem(db, null).map((r) => r.id), ["KIT-ROW-5"]);
  assert.deepEqual(queries.listItemsBySystem(db, "SYS-9").map((r) => r.id), ["ITM-6"]);
  const groups = queries.listSystems(db).map((r) => [r.system, Number(r.n)]);
  assert.deepEqual(groups, [[null, 1], ["SYS-9", 1]]);
  db.close();
});

test("queries: a schema vintage with no system column reads as one system-less group", async () => {
  const db = await TrackerDb.emptyWithRecordsSchema();
  db.run("ALTER TABLE items DROP COLUMN system_or_kit");
  db.run(
    "INSERT INTO items (id, canonical_name, part_number, nsn) VALUES ('KIT-ROW-5', 'Parts Kit, Test Joint', 'PN-KIT-5', '1000-00-000-0005')"
  );
  assert.deepEqual(queries.listSystems(db), [{ system: null, n: 1 }]);
  assert.deepEqual(queries.listItemsBySystem(db, null).map((r) => r.id), ["KIT-ROW-5"]);
  assert.equal(queries.listAllItems(db).length, 1);
  db.close();
});

test("search: the register predicate reaches a system-less row by every field it carries", async () => {
  const db = await systemlessDb();
  const row = queries.getItemById(db, "KIT-ROW-5");
  assert.equal(itemProjections.itemMatchesSearch(row, "KIT-ROW-5"), true);
  assert.equal(itemProjections.itemMatchesSearch(row, "test joint"), true);
  assert.equal(itemProjections.itemMatchesSearch(row, "PN-KIT-5"), true);
  assert.equal(itemProjections.itemMatchesSearch(row, "1000-00-000-0005"), true);
  assert.equal(itemProjections.itemMatchesSearch(row, "LOC-A"), true);
  assert.equal(itemProjections.itemMatchesSearch(row, ""), true);
  assert.equal(itemProjections.itemMatchesSearch(row, "absent-term"), false);
  db.close();
});

test("queries: identify candidates cover a system-less row by its part number", async () => {
  const db = await systemlessDb();
  assert.deepEqual(queries.searchIdentifyCandidates(db, "PN-KIT-5").map((r) => r.id), ["KIT-ROW-5"]);
  assert.deepEqual(queries.searchIdentifyCandidates(db, "1000-00-000-0005").map((r) => r.id), ["KIT-ROW-5"]);
  db.close();
});

test("sessions: a location session opens with expected lines and closes clean", async () => {
  const db = await fixtureDb();
  const sessionId = sessions.openCountSession(db, { locationId: "LOC-A" }, "Operator One", "blind");
  assert.ok(sessionId.startsWith("CS-"));
  const opened = queries.getCountSessionById(db, sessionId);
  assert.equal(opened.state, "open");
  assert.equal(opened.scope_ref, "location:LOC-A");
  const lines = queries.listCountLines(db, sessionId);
  assert.deepEqual(
    lines.map((l) => [l.item_id, l.expected_qty]),
    [
      ["ITM-1", 3],
      ["ITM-2", 5],
    ]
  );
  sessions.recordLineAct(db, sessionId, "ITM-1", {
    kind: "confirm", actor: "Operator One", idempotencyKey: "u-t1-confirm",
  });
  sessions.recordLineAct(db, sessionId, "ITM-2", {
    kind: "count", actor: "Operator One", countedQty: 4, idempotencyKey: "u-t2-count",
  });
  const summary = sessions.closeCountSession(db, sessionId, "Operator Two", { "ITM-2": "count_error" });
  assert.equal(summary.lines, 2);
  assert.equal(summary.posted, 2);
  assert.equal(summary.adjustments.length, 1);
  assert.equal(summary.adjustments[0].reasonCode, "count_error");
  assert.equal(queries.countAdjustmentsForSession(db, sessionId), 1);
  assert.equal(queries.getItemById(db, "ITM-2").qty_on_hand_num, 4);
  assert.equal(queries.getCountSessionById(db, sessionId).state, "closed");
  assert.equal(queries.findOpenSessionForLocation(db, "LOC-A"), null);
  db.close();
});

test("sessions: unexpected lines and per-item scope stand in the same form", async () => {
  const db = await fixtureDb();
  const sessionId = sessions.openCountSession(db, { itemId: "ITM-3" }, "Operator Two", "blind");
  assert.equal(queries.getCountSessionById(db, sessionId).scope_ref, "item:ITM-3");
  sessions.recordLineAct(db, sessionId, "ITM-3", {
    kind: "confirm", actor: "Operator Two", idempotencyKey: "u-t3-confirm",
  });
  sessions.addUnexpectedLine(db, sessionId, "ITM-4");
  sessions.recordLineAct(db, sessionId, "ITM-4", {
    kind: "count", actor: "Operator Two", countedQty: 2, idempotencyKey: "u-t4-count",
  });
  const lines = queries.listCountLines(db, sessionId);
  assert.equal(lines.length, 2);
  sessions.recordLineAct(db, sessionId, "ITM-4", {
    kind: "approve", actor: "Operator One", idempotencyKey: "u-t4-approve",
  });
  const summary = sessions.closeCountSession(db, sessionId, "Operator One", {});
  assert.equal(summary.unexpected, 1);
  assert.equal(summary.lines, 2);
  assert.equal(summary.posted, 2);
  db.close();
});

test("sessions: receipts record against a requisition", async () => {
  const db = await fixtureDb();
  db.run("INSERT INTO requisitions VALUES ('REQ-1', 'open')");
  const receiptId = sessions.recordReceipt(db, "REQ-1", 2, "Operator One", "LOC-A");
  assert.ok(receiptId.startsWith("RC-"));
  const row = db.queryOne("SELECT qty_received, receiver FROM receipts WHERE id = ?", [receiptId]);
  assert.equal(row.qty_received, 2);
  assert.equal(row.receiver, "Operator One");
  db.close();
});
