/* Unit suite: evidence-to-slot attachment derivation (CP-23).
 * Covers deriveShortfallEvidence and listItemEvidenceAttachments in
 * queries/evidence.ts over a fictional fixture database: a shortfall
 * resolves to the item it counts against, the plate-and-callout slot
 * the item stands in, and the evidence assets attached by count acts
 * and media mappings.
 */
import assert from "node:assert/strict";
import { test } from "node:test";
import { loadCore } from "../harness.mjs";

const { TrackerDb, queries } = await loadCore();

async function fixtureDb() {
  const db = await TrackerDb.emptyWithRecordsSchema();
  db.run("INSERT INTO locations VALUES ('LOC-A', NULL, 'Bay A')");
  db.run(
    "INSERT INTO items (id, location_id, plate_id, callout_no, qty_on_hand_num, canonical_name) VALUES ('ITM-1', 'LOC-A', 'PLT-1', '4', 2, 'Widget')"
  );
  db.run(
    "INSERT INTO items (id, location_id, plate_id, callout_no, qty_on_hand_num, canonical_name) VALUES ('ITM-2', 'LOC-A', NULL, NULL, 1, 'Gadget')"
  );
  db.run("INSERT INTO kits VALUES ('KIT-1', 'Fixture Kit')");
  db.run("INSERT INTO kit_members VALUES ('KIT-1', 'ITM-1')");
  db.run("INSERT INTO shortfalls VALUES ('SF-1', 'ITM-1', 'missing_status', 2, 'short at count')");
  db.run("INSERT INTO shortfalls VALUES ('SF-2', 'ITM-2', 'nominal', 0, '')");
  db.run(
    "INSERT INTO count_line_acts (id, session_id, item_id, kind, actor, evidence_asset_id, acted_on) VALUES ('CLA-1', 'SES-1', 'ITM-1', 'capture', 'operator-1', 'AST-EV-1', '2026-07-01')"
  );
  db.run("INSERT INTO assets (id, kind) VALUES ('AST-EV-2', 'photo')");
  db.run(
    "INSERT INTO media_mappings (asset_id, entity_kind, entity_id, coverage_kind) VALUES ('AST-EV-2', 'plate', 'PLT-1', 'depicts')"
  );
  return db;
}

test("evidence: a shortfall resolves its item, its slot, and its attached evidence", async () => {
  const db = await fixtureDb();
  const rows = queries.deriveShortfallEvidence(db);
  const sf1 = rows.find((r) => r.shortfallId === "SF-1");
  assert.equal(sf1.itemId, "ITM-1");
  assert.equal(sf1.slotPlateId, "PLT-1");
  assert.equal(sf1.slotCalloutNo, "4");
  assert.equal(sf1.locationId, "LOC-A");
  assert.deepEqual(sf1.kitIds, ["KIT-1"]);
  const sources = sf1.attachments.map((a) => `${a.source}:${a.assetId}`).sort();
  assert.deepEqual(sources, ["count_act:AST-EV-1", "media_mapping:AST-EV-2"]);
  assert.equal(sf1.attachments.find((a) => a.assetId === "AST-EV-1").sessionId, "SES-1");
  db.close();
});

test("evidence: an item with no slot and no attachments derives honestly empty", async () => {
  const db = await fixtureDb();
  const rows = queries.deriveShortfallEvidence(db);
  const sf2 = rows.find((r) => r.shortfallId === "SF-2");
  assert.equal(sf2.slotPlateId, null);
  assert.deepEqual(sf2.attachments, []);
  assert.deepEqual(queries.listItemEvidenceAttachments(db, "ITM-2"), []);
  assert.equal(queries.listItemEvidenceAttachments(db, "ITM-1").length, 2);
  db.close();
});
