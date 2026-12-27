/* Unit suite: persistence machinery. Covers the tombstone record
 * (CP-27), session identity act stamps (CP-32), tombstone sync
 * merge (CP-31), and the served AI-assist standing (CP-33) in
 * src/core/domain/persistence.ts, plus the records database's
 * tombstone carriage in src/core/db.ts. Fictional fixtures only.
 */
import assert from "node:assert/strict";
import { test } from "node:test";
import { loadCore } from "../harness.mjs";

const { TrackerDb, persistence } = await loadCore();
const identity = { id: "op-1", label: "Fixture Operator", role: "custodian" };

test("persistence: an act stamp derives from the session identity alone", () => {
  const stamp = persistence.stampAct(identity, "2026-12-27T00:00:00Z");
  assert.equal(stamp.actorId, "op-1");
  assert.equal(persistence.signatureLine(stamp), "Fixture Operator (custodian)");
  assert.throws(() => persistence.stampAct({ id: "", label: "", role: "x" }, "t"));
});

test("persistence: a tombstone carries the removed payload's content address", () => {
  const t = persistence.createTombstone(
    { id: "AST-1", storageKey: "k/ast-1", sha256: "abc123", byteSize: 42 },
    persistence.stampAct(identity, "2026-12-27T00:00:00Z"),
    "superseded proxy",
  );
  assert.equal(t.schema, "tracker-tombstone-v1");
  assert.equal(t.sha256, "abc123");
  assert.equal(t.removedBy.actorId, "op-1");
  assert.throws(() =>
    persistence.createTombstone(
      { id: "AST-2", storageKey: "k", sha256: "", byteSize: 1 },
      persistence.stampAct(identity, "t"),
      "x",
    ),
  );
});

test("persistence: live assets exclude tombstoned ids", () => {
  const t = persistence.createTombstone(
    { id: "AST-1", storageKey: "k", sha256: "h", byteSize: 1 },
    persistence.stampAct(identity, "2026-12-27T00:00:00Z"),
    "r",
  );
  const live = persistence.liveAssets([{ id: "AST-1" }, { id: "AST-2" }], [t]);
  assert.deepEqual(live.map((a) => a.id), ["AST-2"]);
});

test("persistence: tombstone merge unions and never resurrects", () => {
  const older = persistence.createTombstone(
    { id: "AST-1", storageKey: "k", sha256: "h", byteSize: 1 },
    persistence.stampAct(identity, "2026-12-26T00:00:00Z"),
    "first",
  );
  const newer = { ...older, removedAt: "2026-12-27T00:00:00Z", reason: "second" };
  const merged = persistence.mergeTombstones([older], [newer]);
  assert.equal(merged.length, 1);
  assert.equal(merged[0].reason, "second");
  assert.equal(persistence.mergeTombstones(merged, []).length, 1);
});

test("persistence: the AI-assist standing is off by default and ready only when enabled", () => {
  assert.equal(
    persistence.aiAssistStanding({ enabled: false, mode: "byok-proxy" }).state,
    "off",
  );
  const ready = persistence.aiAssistStanding({ enabled: true, mode: "copy-external-prompt" });
  assert.equal(ready.state, "ready");
  assert.equal(ready.canRequest, true);
});

test("persistence: the database records a tombstone and marks the asset removed", async () => {
  const db = await TrackerDb.emptyWithRecordsSchema();
  db.run(
    "INSERT INTO assets (id, kind, scheme, storage_key, sha256, byte_size, status) VALUES ('AST-9', 'model', 'local', 'k/ast-9', 'deadbeef', 7, 'stored')",
  );
  const t = persistence.createTombstone(
    { id: "AST-9", storageKey: "k/ast-9", sha256: "deadbeef", byteSize: 7 },
    persistence.stampAct(identity, "2026-12-27T00:00:00Z"),
    "damaged source",
  );
  db.recordTombstone(t);
  const rows = db.tombstoneRows();
  assert.equal(rows.length, 1);
  assert.equal(rows[0].sha256, "deadbeef");
  assert.equal(JSON.parse(rows[0].removed_by).actorId, "op-1");
  const asset = db.queryOne("SELECT status FROM assets WHERE id = 'AST-9'");
  assert.equal(asset.status, "payload_removed");
});
