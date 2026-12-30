/* Inline sql.js + CB-SF5/9/11 + StorageAdapter Wave A interop test suite. */
import { build } from "esbuild";
import { webcrypto } from "node:crypto";
if (!globalThis.crypto?.subtle) { Object.defineProperty(globalThis, "crypto", { value: webcrypto, configurable: true }); }
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, "..");
const outDir = mkdtempSync(join(tmpdir(), "tracker-db-inline-test-"));

let failures = 0;
const check = (name, ok, detail = "") => {
  console.log(`${ok ? "PASS" : "FAIL"} ${name}${detail ? " - " + detail : ""}`);
  if (!ok) failures += 1;
};

// Bundle src/core/db.ts, sessions.ts, queries.ts into ESM using sql-wasm-inline.js
const coreOut = join(outDir, "core.mjs");
const coreEntry = join(outDir, "entry.ts");
const { writeFileSync } = await import("node:fs");
writeFileSync(
  coreEntry,
  `export { TrackerDb } from ${JSON.stringify(join(ROOT, "src/core/db.ts"))};
export { openCountSession, closeCountSession, recordLineAct, addProvisionalLine, setCountLine, deriveSessionClosePacket } from ${JSON.stringify(join(ROOT, "src/core/sessions.ts"))};
export { deriveKitSplits, deriveLocationLevels, deriveDowntimePacket, listRecordsForExport, getProgrammeExposureSummary, listAssetMappings, listCountLines, listPlatesForItem, deriveCountLineStates, getCountPolicy } from ${JSON.stringify(join(ROOT, "src/core/queries/index.ts"))};
export * as waveA from ${JSON.stringify(join(ROOT, "src/core/waveA/waveAStateAdapter.ts"))};
import { createAdapters as __createAdapters } from ${JSON.stringify(join(ROOT, "src/adapters/index.ts"))};
import { registerWaveABundleFactory as __registerWaveABundleFactory } from ${JSON.stringify(join(ROOT, "src/core/ports/waveA/waveABundle.ts"))};
__registerWaveABundleFactory((packSha256) => __createAdapters(packSha256));
`
);

await build({
  entryPoints: [coreEntry],
  bundle: true,
  format: "esm",
  platform: "node",
  outfile: coreOut,
  external: ["node:fs", "node:crypto", "fs", "crypto", "path"],
  banner: { js: 'import { createRequire as __cr } from "node:module"; const require = __cr(import.meta.url);' },
  define: {
    __BUILD_TARGET__: JSON.stringify("offline-file"),
    __API_BASE_URL__: JSON.stringify(""),
  },
  logLevel: "silent",
});

const mod = await import(pathToFileURL(coreOut).href);
const { TrackerDb, openCountSession, closeCountSession, recordLineAct, addProvisionalLine, setCountLine, deriveSessionClosePacket, deriveDowntimePacket, listRecordsForExport, deriveKitSplits, deriveLocationLevels, getProgrammeExposureSummary, listAssetMappings, listCountLines, listPlatesForItem, deriveCountLineStates, getCountPolicy, waveA } = mod;

// 1. Inline SQLite round-trip
const db = await TrackerDb.empty();
db.run("CREATE TABLE items (id TEXT PRIMARY KEY, location_id TEXT, qty_on_hand_num REAL, canonical_name TEXT, name_as_written TEXT)");
db.run("CREATE TABLE kit_members (kit_id TEXT, item_id TEXT)");
db.run("CREATE TABLE locations (id TEXT PRIMARY KEY, parent_id TEXT, name TEXT)");
db.run("CREATE TABLE count_sessions (id TEXT PRIMARY KEY, scope_location_id TEXT, scope_kit_id TEXT, scope_ref TEXT, mode TEXT, state TEXT, opened_on TEXT, closed_on TEXT, counter TEXT, basis_class TEXT, verification_status TEXT)");
db.run("CREATE TABLE count_lines (session_id TEXT, item_id TEXT, position INTEGER, expected_qty REAL, counted_qty REAL, scan_state TEXT)");
db.run("CREATE TABLE count_adjustments (id TEXT PRIMARY KEY, session_id TEXT, item_id TEXT, recount_qty REAL, reason TEXT, author TEXT, adjusted_on TEXT)");

db.run("INSERT INTO items VALUES ('ITM-SOLO', NULL, 3, 'Solo Wrench', 'WRENCH, SOLO')");
db.run("INSERT INTO items VALUES ('ITM-K1', 'LOC-A', 1, 'Kit Item 1', 'KIT ITEM 1')");
db.run("INSERT INTO items VALUES ('ITM-K2', 'LOC-B', 2, 'Kit Item 2', 'KIT ITEM 2')");
db.run("INSERT INTO items VALUES ('ITM-K3', 'LOC-A', 1, 'Intact Item', 'INTACT ITEM')");
db.run("INSERT INTO kit_members VALUES ('KIT-SPLIT', 'ITM-K1')");
db.run("INSERT INTO kit_members VALUES ('KIT-SPLIT', 'ITM-K2')");
db.run("INSERT INTO kit_members VALUES ('KIT-INTACT', 'ITM-K3')");

const exported = db.exportBytes();
check("inline_sql_export_bytes", exported instanceof Uint8Array && exported.byteLength > 0, `${exported.byteLength} bytes`);

const reopened = await TrackerDb.open(exported);
const row = reopened.queryOne("SELECT canonical_name FROM items WHERE id = ?", ["ITM-SOLO"]);
check("inline_sql_reopen_roundtrip", row?.canonical_name === "Solo Wrench", JSON.stringify(row));

// 2. CB-SF5: per-item session scope
const sessId = openCountSession(reopened, { itemId: "ITM-SOLO" }, "Sgt Tester", "spot");
const lines = listCountLines(reopened, sessId);
const sessRow = reopened.queryOne("SELECT scope_ref FROM count_sessions WHERE id = ?", [sessId]);
check("cb_sf5_per_item_scope", sessRow?.scope_ref === "item:ITM-SOLO" && lines.length === 1 && lines[0].item_id === "ITM-SOLO", JSON.stringify({ scope: sessRow?.scope_ref, lineCount: lines.length }));

// 2b. CP-42 / IO-26: the session close packet (exception report, closing
// accounting, disposition certificate) derived from served records. The
// packet fixture carries its own item: the close posts the counted
// quantity to on-hand, and ITM-SOLO's book quantity is the C9 missing
// check's ground later in this suite.
reopened.run("INSERT INTO items VALUES ('ITM-PKT', NULL, 3, 'Packet Wrench', 'WRENCH, PACKET')");
const pktId = openCountSession(reopened, { itemId: "ITM-PKT" }, "Sgt Tester", "spot");
setCountLine(reopened, pktId, "ITM-PKT", 2, "found");
const closeSummary = closeCountSession(reopened, pktId, "Lt Reviewer", {});
const packet = deriveSessionClosePacket(reopened, pktId);
check(
  "cp42_session_close_packet",
  closeSummary.variances === 1 &&
    packet?.accounting.variances === 1 &&
    packet?.varianceLines.length === 1 &&
    packet?.varianceLines[0]?.itemId === "ITM-PKT" &&
    packet?.varianceLines[0]?.expectedQty === 3 &&
    packet?.varianceLines[0]?.countedQty === 2 &&
    packet?.adjustments.length === 1 &&
    packet?.adjustments[0]?.author === "Lt Reviewer" &&
    packet?.certificate.closedBy === "Lt Reviewer" &&
    packet?.certificate.closedOn !== null,
  JSON.stringify(packet)
);
check(
  "cp42_open_session_produces_no_packet",
  deriveSessionClosePacket(reopened, "CS-NONE") === null
);

// 2c. CP-43 / IO-28: records-only scoped export over the fixture register
reopened.run("INSERT INTO locations VALUES ('LOC-A', NULL, 'Bay A')");
reopened.run("INSERT INTO locations VALUES ('LOC-B', NULL, 'Bay B')");
const exportAll = listRecordsForExport(reopened, null);
const exportLocA = listRecordsForExport(reopened, "LOC-A");
check(
  "cp43_records_only_export",
  exportAll.length === 5 &&
    exportLocA.length === 2 &&
    exportLocA.every((r) => r.locationId === "LOC-A") &&
    exportAll[0]?.partNumber === null,
  JSON.stringify({ all: exportAll.length, locA: exportLocA.length })
);

// 2d. CP-44 / D-2: the downtime packet generated from served records
const dtPacket = deriveDowntimePacket(reopened, {
  periodId: "DTP-T",
  openedBy: "Supervisor",
  openedAtIso: "2026-12-24T12:00:00.000Z",
  scopeKind: "location",
  scopeRef: "LOC-A",
  severity: "over_threshold",
  reason: "System down",
  state: "open",
  retention: "Conditional-inspection paper 6 months",
  identifierPrefix: "DT",
  reservedRanges: [{ workCenter: "WC-1", fromSeq: 1, toSeq: 50 }],
  registerLines: [{ lineId: "DT-7", seq: 7, subjectRef: "ITM-K1", action: "Counted on paper", initiator: "Tech A" }],
});
check(
  "cp44_downtime_packet",
  dtPacket.countItems.length === 2 &&
    dtPacket.registerLines.length === 1 &&
    dtPacket.registerLines[0]?.lineId === "DT-7" &&
    dtPacket.reservedBlock[0]?.includes("DT-1 to DT-50") &&
    dtPacket.openedAtLabel.length > 0 &&
    !dtPacket.openedAtLabel.includes("T12:00"),
  JSON.stringify(dtPacket)
);

// 3. CB-SF9: deriveKitSplits
const splits = deriveKitSplits(reopened);
const splitKit = splits.find((k) => k.kitId === "KIT-SPLIT");
const intactKit = splits.find((k) => k.kitId === "KIT-INTACT");
check(
  "cb_sf9_derive_kit_splits",
  splitKit?.splitStanding === "split" && splitKit.distinctLocations === 2 && intactKit?.splitStanding === "intact",
  JSON.stringify(splits)
);

// 4. CB-SF11: getProgrammeExposureSummary (unlinked disclosure)
const progUnlinked = getProgrammeExposureSummary(reopened);
check(
  "cb_sf11_unlinked_disclosure",
  progUnlinked.linkageStatus === "unlinked_register_weight" && progUnlinked.unlinkedCount === 5,
  JSON.stringify(progUnlinked)
);

// 5. CB-SF11: linked when programme_id column exists
reopened.run("ALTER TABLE items ADD COLUMN programme_id TEXT");
reopened.run("UPDATE items SET programme_id = 'PRG-ALPHA' WHERE id = 'ITM-SOLO'");
const progLinked = getProgrammeExposureSummary(reopened);
check(
  "cb_sf11_linked_partition",
  progLinked.linkageStatus === "linked" && progLinked.programmes[0]?.programmeId === "PRG-ALPHA" && progLinked.unlinkedCount === 4,
  JSON.stringify(progLinked)
);

// 5b. CP-11 / SF13: deriveLocationLevels (per-location levels, shortfall weight)
reopened.run("CREATE TABLE shortfalls (id TEXT PRIMARY KEY, item_id TEXT, shortfall_class TEXT, qty_short REAL, note TEXT)");
reopened.run("INSERT INTO shortfalls VALUES ('SF-1', 'ITM-K1', 'count_vs_design', 2, 'short at LOC-A')");
const levels = deriveLocationLevels(reopened);
const lvlA = levels.find((l) => l.locationId === "LOC-A");
const lvlB = levels.find((l) => l.locationId === "LOC-B");
check(
  "cp11_derive_location_levels",
  lvlA?.itemCount === 2 &&
    lvlA?.onHandTotal === 2 &&
    lvlA?.shortfallItemCount === 1 &&
    lvlA?.shortQtyTotal === 2 &&
    JSON.stringify(lvlA?.lowStockItemIds) === JSON.stringify(["ITM-K1"]) &&
    lvlB?.itemCount === 1 &&
    lvlB?.onHandTotal === 2 &&
    lvlB?.shortfallItemCount === 0,
  JSON.stringify(levels)
);

// 6. PERSIST-SIDESTORE + CB-SF2/6/7/8/10 round-trip via StorageAdapter
const packId = "test-pack-cp009";
await waveA.putTriageDecision({
  id: `${packId}:ITM-SOLO`,
  packSha256: packId,
  itemId: "ITM-SOLO",
  status: "assigned",
  suggestedLocationId: "LOC-A",
  assignedLocationId: "LOC-A",
  note: "test decision",
  operatorId: waveA.getActiveOperatorId(packId),
  updatedAtIso: new Date().toISOString(),
  decisionAct: "accept",
  requisitionId: "REQ-1",
  requisitionState: "requested",
  servedBy: waveA.getActiveOperatorId(packId),
});
await waveA.putCustodyEvent({
  eventId: "TRF-1",
  packSha256: packId,
  itemId: "ITM-SOLO",
  kind: "transfer",
  fromPerson: "A",
  toPerson: "B",
  locationId: "LOC-A",
  dueBackAtIso: null,
  note: "transfer test",
  recordedAtIso: new Date().toISOString(),
  resolvedByEventId: null,
  directingAuthority: "CO Memo 12",
  recordsTravel: true,
});
await waveA.putLifecycleAct({
  actId: "ACT-1",
  packSha256: packId,
  itemId: "ITM-SOLO",
  kind: "calibration_open",
  author: "Tech",
  note: "cal open",
  recordedAtIso: new Date().toISOString(),
});
await waveA.putQueueResolution({
  resolutionId: "RES-1",
  packSha256: packId,
  itemId: "ITM-SOLO",
  queue: "nomenclature",
  settledValue: "WRENCH, TORQUE",
  settledBy: "Clerk",
  settledAtIso: new Date().toISOString(),
  note: "verified",
});
await waveA.appendLocationMovement({
  movementId: "MOV-1",
  packSha256: packId,
  itemId: "ITM-SOLO",
  fromLocationId: null,
  toLocationId: "LOC-A",
  author: "Clerk",
  recordedAtIso: new Date().toISOString(),
  reason: "initial placement",
});

await waveA.putPlacement({
  placementId: "PLC-1",
  packSha256: packId,
  familyId: "STR-SHELF",
  state: "placed",
  locationId: "LOC-A",
  snapTargetId: "grid-north",
  positionLabel: "Bay 1",
  assetRef: null,
  verifiedBy: "Chief",
  author: "Clerk",
  recordedAtIso: new Date().toISOString(),
  note: "placement test",
  sourcePlacementId: null,
});
await waveA.putSavedView({
  viewId: "VIEW-1",
  packSha256: packId,
  name: "Bay view",
  locationId: "LOC-A",
  layer: "count_state",
  followFamilyId: null,
  author: "Clerk",
  recordedAtIso: new Date().toISOString(),
});
await waveA.putDowntimePeriod({
  periodId: "DTP-RT",
  packSha256: packId,
  openedBy: "Supervisor",
  openedAtIso: new Date().toISOString(),
  scopeKind: "location",
  scopeRef: "LOC-A",
  severity: "over_threshold",
  reason: "round trip",
  state: "open",
  identifierPrefix: "DT",
  reservedRanges: [{ workCenter: "WC-1", fromSeq: 1, toSeq: 50 }],
  retention: "Conditional-inspection paper 6 months",
  registerLines: [{ lineId: "DT-7", seq: 7, subjectRef: "ITM-SOLO", action: "Counted on paper", initiator: "Tech A", recordedAtIso: new Date().toISOString() }],
  proposals: [],
  closing: null,
});

const loaded = await waveA.loadWaveAState(packId);
check(
  "wave_a_storage_adapter_roundtrip",
  loaded.triageDecisions.length === 1 &&
    loaded.triageDecisions[0].operatorId.length > 0 &&
    loaded.triageDecisions[0].requisitionState === "requested" &&
    loaded.custodyEvents[0].kind === "transfer" &&
    loaded.custodyEvents[0].directingAuthority === "CO Memo 12" &&
    loaded.custodyEvents[0].recordsTravel === true &&
    loaded.lifecycleActs.length === 1 &&
    loaded.queueResolutions.length === 1 &&
    loaded.locationMovements.length === 1 &&
    loaded.placements.length === 1 &&
    loaded.placements[0].state === "placed" &&
    loaded.savedViews.length === 1 &&
    loaded.savedViews[0].layer === "count_state" &&
    loaded.downtimePeriods.length === 1 &&
    loaded.downtimePeriods[0].registerLines[0].lineId === "DT-7",
  JSON.stringify({
    triage: loaded.triageDecisions.length,
    custody: loaded.custodyEvents.length,
    lifecycle: loaded.lifecycleActs.length,
    resolutions: loaded.queueResolutions.length,
    movements: loaded.locationMovements.length,
    placements: loaded.placements.length,
    savedViews: loaded.savedViews.length,
    downtimePeriods: loaded.downtimePeriods.length,
  })
);

// 7. OH-04: media reverse keying (item -> its plates at their
// callouts; asset -> its depiction mappings)
reopened.run("CREATE TABLE plate_callouts (plate_id TEXT, callout_no TEXT, item_id TEXT)");
reopened.run("INSERT INTO plate_callouts VALUES ('PLT-1', '4', 'ITM-SOLO')");
reopened.run("INSERT INTO plate_callouts VALUES ('PLT-1', '9', 'ITM-K1')");
reopened.run("INSERT INTO plate_callouts VALUES ('PLT-2', '1', 'ITM-SOLO')");
reopened.run("CREATE TABLE media_mappings (asset_id TEXT, entity_kind TEXT, entity_id TEXT, coverage_kind TEXT, region_kind TEXT, region_value TEXT)");
reopened.run("INSERT INTO media_mappings VALUES ('AST-PHOTO-1', 'item', 'ITM-SOLO', 'depicts', 'subject', 'ITM-SOLO')");
const platesForItem = listPlatesForItem(reopened, "ITM-SOLO");
const assetMappings = listAssetMappings(reopened, "AST-PHOTO-1");
check(
  "oh04_media_reverse_keying",
  platesForItem.length === 2 &&
    platesForItem[0].plate_id === "PLT-1" &&
    platesForItem[0].callout_no === "4" &&
    platesForItem[1].plate_id === "PLT-2" &&
    assetMappings.length === 1 &&
    assetMappings[0].entity_id === "ITM-SOLO" &&
    assetMappings[0].region_kind === "subject",
  JSON.stringify({ platesForItem, assetMappings })
);

// 8. C9 / OH-07: walk order, the variance machine, segregation,
// close as the posting moment, provisional lines, recount, damaged.
reopened.run("INSERT INTO locations VALUES ('LOC-P', NULL, 'Parent Place')");
reopened.run("INSERT INTO locations VALUES ('LOC-B2', 'LOC-P', 'Second Bay')");
reopened.run("INSERT INTO locations VALUES ('LOC-A1', 'LOC-P', 'First Bay')");
reopened.run("INSERT INTO items (id, location_id, qty_on_hand_num, canonical_name, name_as_written) VALUES ('ITM-W3', 'LOC-B2', 5, 'Walk Three', 'WALK THREE')");
reopened.run("INSERT INTO items (id, location_id, qty_on_hand_num, canonical_name, name_as_written) VALUES ('ITM-W4', 'LOC-B2', 6, 'Walk Four', 'WALK FOUR')");
reopened.run("INSERT INTO items (id, location_id, qty_on_hand_num, canonical_name, name_as_written) VALUES ('ITM-W2', 'LOC-A1', 10, 'Walk Two', 'WALK TWO')");
reopened.run("INSERT INTO items (id, location_id, qty_on_hand_num, canonical_name, name_as_written) VALUES ('ITM-W1', 'LOC-A1', 4, 'Walk One', 'WALK ONE')");

const walkId = openCountSession(reopened, { locationId: "LOC-P" }, "Counter A", "blind");
const walkLines = listCountLines(reopened, walkId);
check(
  "c9_walk_order_stored_sequence",
  JSON.stringify(walkLines.map((l) => l.item_id)) === JSON.stringify(["ITM-W3", "ITM-W4", "ITM-W2", "ITM-W1"]),
  JSON.stringify(walkLines.map((l) => `${l.position}:${l.item_id}`))
);

const policy = getCountPolicy(reopened);
check("c9_policy_served_default", policy.blindDefault === true && policy.cadenceDays.B === 90, JSON.stringify(policy));

const confirmAct = recordLineAct(reopened, walkId, "ITM-W3", {
  kind: "confirm", actor: "Counter A", idempotencyKey: "t-w3-confirm",
});
check("c9_confirm_exact", confirmAct.act.resultingState === "counted", JSON.stringify(confirmAct.act));

const replay = recordLineAct(reopened, walkId, "ITM-W3", {
  kind: "confirm", actor: "Counter A", idempotencyKey: "t-w3-confirm",
});
const w3Acts = reopened.query("SELECT COUNT(*) AS n FROM count_line_acts WHERE session_id = ? AND item_id = 'ITM-W3'", [walkId]);
check("c9_idempotent_replay", replay.replayed === true && Number(w3Acts[0].n) === 1, JSON.stringify({ replayed: replay.replayed, acts: w3Acts[0].n }));

let invalidThrew = false;
try {
  recordLineAct(reopened, walkId, "ITM-W3", {
    kind: "approve", actor: "Reviewer B", idempotencyKey: "t-w3-approve",
  });
} catch { invalidThrew = true; }
check("c9_invalid_transition_refused", invalidThrew, "approve on a counted line must refuse");

recordLineAct(reopened, walkId, "ITM-W4", {
  kind: "damaged", actor: "Counter A", countedQty: 6, damagedQty: 2, conditionCode: "bent",
  idempotencyKey: "t-w4-damaged",
});
let damagedThrew = false;
try {
  recordLineAct(reopened, walkId, "ITM-W4", {
    kind: "damaged", actor: "Counter A", countedQty: 6, damagedQty: 1, conditionCode: "",
    idempotencyKey: "t-w4-damaged-nocond",
  });
} catch { damagedThrew = true; }
const w4Standing = deriveCountLineStates(reopened, walkId).get("ITM-W4");
check(
  "c9_damaged_split_by_condition",
  w4Standing?.state === "counted" && w4Standing?.damagedQty === 2 && w4Standing?.conditionCode === "bent" && damagedThrew,
  JSON.stringify(w4Standing)
);

recordLineAct(reopened, walkId, "ITM-W2", {
  kind: "count", actor: "Counter A", countedQty: 9, idempotencyKey: "t-w2-count",
});
const w2Standing = deriveCountLineStates(reopened, walkId).get("ITM-W2");
check("c9_within_tolerance_auto_approves", w2Standing?.state === "auto_approved", JSON.stringify(w2Standing));

recordLineAct(reopened, walkId, "ITM-W1", {
  kind: "count", actor: "Counter A", countedQty: 1, idempotencyKey: "t-w1-count",
});
let segregationThrew = false;
try {
  recordLineAct(reopened, walkId, "ITM-W1", {
    kind: "approve", actor: "Counter A", idempotencyKey: "t-w1-selfapprove",
  });
} catch { segregationThrew = true; }
check("c9_counter_cannot_review_own_count", segregationThrew, "self-approval must refuse in the contract");

recordLineAct(reopened, walkId, "ITM-W1", {
  kind: "approve", actor: "Reviewer B", idempotencyKey: "t-w1-approve",
});
let selfCloseThrew = false;
try {
  closeCountSession(reopened, walkId, "Counter A", {});
} catch { selfCloseThrew = true; }
const walkClose = closeCountSession(reopened, walkId, "Reviewer B", { "ITM-W1": "count_error", "ITM-W2": "count_error" });
const w1After = reopened.queryOne("SELECT qty_on_hand_num FROM items WHERE id = 'ITM-W1'");
const w2After = reopened.queryOne("SELECT qty_on_hand_num FROM items WHERE id = 'ITM-W2'");
const walkStates = deriveCountLineStates(reopened, walkId);
check(
  "c9_close_posts_with_coded_reasons",
  selfCloseThrew &&
    walkClose.posted === 4 &&
    walkClose.adjustments.length === 2 &&
    walkClose.adjustments.every((a) => a.reasonCode === "count_error") &&
    Number(w1After.qty_on_hand_num) === 1 &&
    Number(w2After.qty_on_hand_num) === 9 &&
    [...walkStates.values()].every((s) => s.state === "posted"),
  JSON.stringify({ close: walkClose, w1: w1After, w2: w2After })
);

// Missing births a shortfall and posts zero.
const soloId = openCountSession(reopened, { itemId: "ITM-SOLO" }, "Counter A", "blind");
recordLineAct(reopened, soloId, "ITM-SOLO", {
  kind: "missing", actor: "Counter A", idempotencyKey: "t-solo-missing",
});
const soloClose = closeCountSession(reopened, soloId, "Reviewer B", {});
const soloAfter = reopened.queryOne("SELECT qty_on_hand_num FROM items WHERE id = 'ITM-SOLO'");
const soloShortfall = reopened.queryOne("SELECT qty_short FROM shortfalls WHERE item_id = 'ITM-SOLO' AND shortfall_class = 'count_variance'");
check(
  "c9_missing_births_shortfall",
  soloClose.shortfallsBorn.length === 1 &&
    Number(soloAfter.qty_on_hand_num) === 0 &&
    Number(soloShortfall?.qty_short) === 3 &&
    soloClose.adjustments[0]?.reasonCode === "loss",
  JSON.stringify({ close: soloClose, after: soloAfter, shortfall: soloShortfall })
);

// Provisional lines and the recount link.
const kitId = openCountSession(reopened, { kitId: "KIT-INTACT" }, "Counter A", "blind");
addProvisionalLine(reopened, kitId, "UNKNOWN-7", 2, "Counter A", "t-prov-1");
recordLineAct(reopened, kitId, "ITM-K3", {
  kind: "count", actor: "Counter A", countedQty: 5, idempotencyKey: "t-k3-count",
});
const recountResult = recordLineAct(reopened, kitId, "ITM-K3", {
  kind: "recount", actor: "Reviewer B", idempotencyKey: "t-k3-recount",
});
recordLineAct(reopened, kitId, "UNKNOWN-7", {
  kind: "approve", actor: "Reviewer B", idempotencyKey: "t-prov-approve",
});
const kitClose = closeCountSession(reopened, kitId, "Reviewer B", {});
const k3After = reopened.queryOne("SELECT qty_on_hand_num FROM items WHERE id = 'ITM-K3'");
const provItem = reopened.queryOne("SELECT id FROM items WHERE id = 'UNKNOWN-7'");
check(
  "c9_provisional_finding_and_recount_link",
  recountResult.recountSessionId !== null &&
    kitClose.recountLines.length === 1 &&
    kitClose.provisionalFindings.length === 1 &&
    kitClose.provisionalFindings[0].foundCode === "UNKNOWN-7" &&
    Number(k3After.qty_on_hand_num) === 1 &&
    provItem === null,
  JSON.stringify({ close: kitClose, k3: k3After })
);

// A close with a line pending review is refused, named.
const blockedId = openCountSession(reopened, { itemId: "ITM-K1" }, "Counter A", "blind");
recordLineAct(reopened, blockedId, "ITM-K1", {
  kind: "count", actor: "Counter A", countedQty: 7, idempotencyKey: "t-k1-count",
});
let blockedThrew = false;
try {
  closeCountSession(reopened, blockedId, "Reviewer B", {});
} catch { blockedThrew = true; }
check("c9_close_refused_pending_review", blockedThrew, "a pending variance must block the close");

reopened.close();
db.close();

if (failures > 0) {
  console.error(`\n${failures} test(s) FAILED`);
  process.exit(1);
}
console.log("\nAll test:db checks PASS");
