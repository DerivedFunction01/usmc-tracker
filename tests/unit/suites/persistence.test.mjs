/* Unit suite: persistence machinery. Covers the tombstone record
 * (CP-27), session identity act stamps (CP-32), tombstone sync
 * merge (CP-31), and the served AI-assist standing (CP-33) in
 * src/core/domain/persistence.ts, plus the records database's
 * tombstone carriage in src/core/db.ts. Fictional fixtures only.
 */
import assert from "node:assert/strict";
import { test } from "node:test";
import { loadCore } from "../harness.mjs";

const { TrackerDb, persistence, packio, waveA, workstate } = await loadCore();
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

test("persistence: wave-a record sets ride the records pack (CP-29)", () => {
  const manifest = {
    pack_kind: "records", pack_id: "fixture", parent_pack_id: null,
    lineage: ["fixture"], exporter: "Fixture Operator (operator)",
    exported_at: "2026-12-27T00:00:00Z", population: "fixture",
    db_file: "tracker.db", db_sha256: "x", db_bytes: 3,
  };
  const waveA = { schema: "tracker-wave-a-state-v2", packSha256: "fixture", triageDecisions: [{ id: "TD-1" }] };
  const bytes = packio.writeRecordsPack(new Uint8Array([1, 2, 3]), manifest, waveA);
  const files = packio.readPack(bytes);
  const carried = packio.readWaveAState(files);
  assert.equal(carried.triageDecisions[0].id, "TD-1");
  const bare = packio.writeRecordsPack(new Uint8Array([1, 2, 3]), manifest);
  assert.equal(packio.readWaveAState(packio.readPack(bare)), null);
});

test("persistence: the staging diff is the sync seam's conflict currency (CP-31)", () => {
  const before = { schema: "tracker-wave-a-state-v2", packSha256: "fx", triageDecisions: [] };
  const after = { ...before, triageDecisions: [{ id: "TD-1" }] };
  const diff = waveA.stageStateDiff("fx", before, after, "base", "proposed");
  assert.equal(diff.schema, "tracker-staging-diff-v1");
  assert.equal(diff.entries.length, 1);
  assert.equal(diff.entries[0].key, "triageDecisions");
});

test("persistence: the adapter member carries working state through the storage seam (CP-28, CP-30)", async () => {
  const held = new Map();
  const fakeAdapter = {
    kind: "offline-file",
    mosId: "fx",
    backendLabel: "fixture adapter",
    async loadSnapshot(key) { return held.get(key) ?? null; },
    async saveSnapshot(env, key) {
      held.set(key, env);
      return { ok: true, baseHash: env.baseHash, message: "saved" };
    },
    async listKeys() { return [...held.keys()]; },
    async exportBytes() { return null; },
  };
  const member = new workstate.AdapterMember(fakeAdapter);
  const store = await member.open();
  const sentinel = {
    packId: "fx-pack", parentPackId: null, lineage: ["fx-pack"],
    exporter: "Fixture Operator (operator)", exportedAt: "2026-12-27T00:00:00Z",
    population: "fixture", lastExportPackId: null, lastExportAt: null, dirty: false,
  };
  await store.save({ dbBytes: new Uint8Array([9, 8, 7]), sentinel });
  const loaded = await store.load();
  assert.deepEqual([...loaded.dbBytes], [9, 8, 7]);
  assert.equal(loaded.sentinel.packId, "fx-pack");
  await store.clear();
  assert.equal(await store.load(), null);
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
