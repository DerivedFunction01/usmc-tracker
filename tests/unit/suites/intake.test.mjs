/* Unit suite: intake and capture builds.
 * Covers src/core/domain/intake (transcription propose-and-confirm
 * IO-01/CP-15/SN-13, back-entry dual timestamps IO-13, workbook diff
 * intake and error file IO-12/CP-16, signed turnover snapshot IO-10,
 * manifest-verified spatial zip intake IO-11) over fictional
 * fixtures.
 */
import assert from "node:assert/strict";
import { test } from "node:test";
import { loadCore } from "../harness.mjs";

const { intakeTranscription, intakeWorkbook, intakeTurnover, intakeSpatialZip } = await loadCore();

const CATALOG = [
  { id: "ITM-001", etchedId: "E-001", anchorId: "A01", name: "Fixture Wrench", bookQty: 2 },
  { id: "ITM-002", etchedId: "E-002", anchorId: "A02", name: "Fixture Socket", bookQty: 1 },
  { id: "MS9513-344", etchedId: "E-003", anchorId: "A03", name: "Fixture Bolt", bookQty: 4 },
];

function row(overrides) {
  return {
    rowNum: 1,
    sourceText: "ITM-001 2",
    identifierText: "ITM-001",
    qtyText: "2",
    state: "qty",
    qty: 2,
    note: "",
    matchedItemId: "ITM-001",
    candidateItemIds: ["ITM-001"],
    confidence: 100,
    flags: [],
    ...overrides,
  };
}

const SESSION_META = {
  periodId: "PER-1",
  takenAt: "2026-12-20T08:30:00.000Z",
  provenance: { counter: "Fixture Counter", artifactLabel: "Paper sheet 1", instrument: "Phone transcription" },
};

test("transcription: clean reading stands clean, variance is flagged", () => {
  const s = intakeTranscription.buildTranscriptionProposals(
    [row({}), row({ rowNum: 2, sourceText: "ITM-002 3", identifierText: "ITM-002", qtyText: "3", qty: 3, matchedItemId: "ITM-002", candidateItemIds: ["ITM-002"] })],
    CATALOG,
    SESSION_META,
  );
  const byRow = new Map(s.proposals.map((p) => [p.rowNum, p]));
  assert.equal(byRow.get(1).discrepancyClass, "none");
  assert.equal(byRow.get(1).standing, "clean");
  assert.equal(byRow.get(2).discrepancyClass, "quantity_variance");
  assert.equal(byRow.get(2).variance, 2);
});

test("transcription: digit-variant identifier is a verbatim variant, never exact", () => {
  assert.equal(intakeTranscription.validateVerbatimIdentifier("MS9513-344", CATALOG[2]), "exact");
  assert.equal(intakeTranscription.validateVerbatimIdentifier("MS9513344", CATALOG[2]), "variant");
  assert.equal(intakeTranscription.validateVerbatimIdentifier("3595AS635-1", CATALOG[2]), "none");
  const s = intakeTranscription.buildTranscriptionProposals(
    [row({ sourceText: "MS9513344 4", identifierText: "MS9513344", qtyText: "4", qty: 4, matchedItemId: "MS9513-344", candidateItemIds: ["MS9513-344"] })],
    CATALOG,
    SESSION_META,
  );
  assert.equal(s.proposals[0].discrepancyClass, "verbatim_variant");
});

test("transcription: blank, duplicate, illegible, and unmatched classes stand", () => {
  const s = intakeTranscription.buildTranscriptionProposals(
    [
      row({ state: "skip", qty: null, qtyText: "" }),
      row({ rowNum: 2 }),
      row({ rowNum: 3, sourceText: "ITM-002 ?", identifierText: "ITM-002", qtyText: "?", qty: null, matchedItemId: "ITM-002", candidateItemIds: ["ITM-002"], flags: ["NON_NUMERIC"] }),
      row({ rowNum: 4, sourceText: "unknown thing 1", identifierText: "unknown", qtyText: "1", qty: 1, matchedItemId: null, candidateItemIds: [] }),
    ],
    CATALOG,
    SESSION_META,
  );
  const classes = new Map(s.proposals.map((p) => [p.rowNum, p.discrepancyClass]));
  assert.equal(classes.get(1), "duplicate_disagreement");
  assert.equal(classes.get(2), "duplicate_disagreement");
  assert.equal(classes.get(3), "illegible");
  assert.equal(classes.get(4), "unmatched");
  // Risk order: illegible and unmatched stand ahead of the duplicates.
  assert.equal(s.proposals[0].discrepancyClass, "illegible");
  assert.equal(s.proposals[1].discrepancyClass, "unmatched");
});

test("transcription: posting refuses while a class is undecided, then posts with dual timestamps", () => {
  const s = intakeTranscription.buildTranscriptionProposals(
    [
      row({ state: "skip", qty: null, qtyText: "" }),
      row({ rowNum: 2, sourceText: "ITM-002 1", identifierText: "ITM-002", qtyText: "1", qty: 1, matchedItemId: "ITM-002", candidateItemIds: ["ITM-002"] }),
    ],
    CATALOG,
    SESSION_META,
  );
  const refused = intakeTranscription.postTranscription(s, [], "2026-12-20T15:00:00.000Z");
  assert.equal(refused.ok, false);
  assert.deepEqual(refused.undecidedClasses, ["blank_unconfirmed"]);
  const posted = intakeTranscription.postTranscription(
    s,
    [{ discrepancyClass: "blank_unconfirmed", decision: "confirm", decidedBy: "Fixture Confirmer", decidedAt: "2026-12-20T14:00:00.000Z" }],
    "2026-12-20T15:00:00.000Z",
  );
  assert.equal(posted.ok, true);
  assert.equal(posted.posted.length, 2);
  const blank = posted.posted.find((r) => r.itemId === "ITM-001");
  assert.equal(blank.state, "skip");
  assert.equal(blank.takenAt, "2026-12-20T08:30:00.000Z");
  assert.equal(blank.enteredAt, "2026-12-20T15:00:00.000Z");
  assert.equal(blank.counter, "Fixture Counter");
  assert.equal(blank.confirmer, "Fixture Confirmer");
});

test("transcription: a correct decision needs a corrected quantity; reject posts nothing", () => {
  const s = intakeTranscription.buildTranscriptionProposals(
    [row({ qtyText: "5", qty: 5, sourceText: "ITM-001 5" })],
    CATALOG,
    SESSION_META,
  );
  const noQty = intakeTranscription.postTranscription(
    s,
    [{ discrepancyClass: "quantity_variance", decision: "correct", decidedBy: "C", decidedAt: "2026-12-20T14:00:00.000Z" }],
    "2026-12-20T15:00:00.000Z",
  );
  assert.equal(noQty.ok, false);
  const corrected = intakeTranscription.postTranscription(
    s,
    [{ discrepancyClass: "quantity_variance", decision: "correct", correctedQty: 3, decidedBy: "C", decidedAt: "2026-12-20T14:00:00.000Z" }],
    "2026-12-20T15:00:00.000Z",
  );
  assert.equal(corrected.posted[0].qty, 3);
  const rejected = intakeTranscription.postTranscription(
    s,
    [{ discrepancyClass: "quantity_variance", decision: "reject", decidedBy: "C", decidedAt: "2026-12-20T14:00:00.000Z" }],
    "2026-12-20T15:00:00.000Z",
  );
  assert.equal(rejected.posted.length, 0);
  assert.deepEqual(rejected.rejectedRowNums, [1]);
});

const STANDING = [
  { itemId: "ITM-001", name: "Fixture Wrench", bookQty: 2, status: "present" },
  { itemId: "ITM-002", name: "Fixture Socket", bookQty: 1, status: "present" },
  { itemId: "ITM-003", name: "Fixture Bolt", bookQty: 4, status: "present" },
];

test("workbook: intake is a diff; deletion claims are recorded, never executed", () => {
  const result = intakeWorkbook.intakeWorkbook(
    [
      { rowNum: 2, itemId: "ITM-001", name: "Fixture Wrench", qtyText: "3", statusText: "present" },
      { rowNum: 3, itemId: "ITM-002", name: "Fixture Socket", qtyText: "1", statusText: "present" },
    ],
    STANDING,
  );
  assert.equal(result.refused, false);
  assert.equal(result.diff.length, 1);
  assert.equal(result.diff[0].variance, 1);
  assert.deepEqual(result.unchangedItemIds, ["ITM-002"]);
  assert.deepEqual(result.deletionClaims, ["ITM-003"]);
});

test("workbook: locked columns, numeric cells, and the status vocabulary reject per row", () => {
  const result = intakeWorkbook.intakeWorkbook(
    [
      { rowNum: 2, itemId: "ITM-001", name: "Renamed Wrench", qtyText: "2", statusText: "present" },
      { rowNum: 3, itemId: "ITM-002", name: "Fixture Socket", qtyText: "two", statusText: "present" },
      { rowNum: 4, itemId: "ITM-003", name: "Fixture Bolt", qtyText: "4", statusText: "green" },
      { rowNum: 5, itemId: "ITM-404", name: "Ghost", qtyText: "1", statusText: "present" },
    ],
    STANDING,
  );
  assert.equal(result.rejections.length, 4);
  const errorFile = intakeWorkbook.buildImportErrorFile(result.rejections);
  assert.ok(errorFile.includes("ROW,ITEM_ID,REASON"));
  assert.ok(errorFile.includes("ITM-404"));
});

test("workbook: structural failure refuses whole; two workbooks conflict without overwriting", () => {
  const refused = intakeWorkbook.intakeWorkbook(
    [
      { rowNum: 2, itemId: "ITM-001", name: "Fixture Wrench", qtyText: "2", statusText: "present" },
      { rowNum: 3, itemId: "ITM-001", name: "Fixture Wrench", qtyText: "2", statusText: "present" },
    ],
    STANDING,
  );
  assert.equal(refused.refused, true);
  const first = intakeWorkbook.intakeWorkbook(
    [{ rowNum: 2, itemId: "ITM-001", name: "Fixture Wrench", qtyText: "3", statusText: "present" }],
    STANDING,
  );
  const second = intakeWorkbook.intakeWorkbook(
    [{ rowNum: 2, itemId: "ITM-001", name: "Fixture Wrench", qtyText: "5", statusText: "present" }],
    STANDING,
  );
  const conflicts = intakeWorkbook.workbookConflicts(first, "wb-a", second, "wb-b");
  assert.equal(conflicts.length, 1);
  assert.equal(conflicts[0].firstQty, 3);
  assert.equal(conflicts[0].secondQty, 5);
});

test("turnover: snapshot counts, since-last diff, and two-sided signing", () => {
  const before = intakeTurnover.buildTurnoverSnapshot("T-1", "Fixture Bay", "2026-12-20T08:00:00.000Z", [
    { itemId: "ITM-001", status: "present", holder: "" },
    { itemId: "ITM-002", status: "loaned", holder: "Fixture Holder" },
    { itemId: "ITM-003", status: "present", holder: "" },
  ]);
  const after = intakeTurnover.buildTurnoverSnapshot("T-2", "Fixture Bay", "2026-12-20T16:00:00.000Z", [
    { itemId: "ITM-001", status: "loaned", holder: "Fixture Holder" },
    { itemId: "ITM-002", status: "present", holder: "" },
    { itemId: "ITM-003", status: "unlocated", holder: "" },
  ]);
  assert.equal(after.openLoanerCount, 1);
  assert.equal(after.unlocatedCount, 1);
  const diff = intakeTurnover.diffTurnover(before, after);
  assert.deepEqual(diff.newLoanerItemIds, ["ITM-001"]);
  assert.deepEqual(diff.returnedItemIds, ["ITM-002"]);
  assert.deepEqual(diff.newlyUnlocatedItemIds, ["ITM-003"]);
  assert.equal(diff.unlocatedDelta, 1);
  assert.equal(intakeTurnover.turnoverSigned(after), false);
  const half = intakeTurnover.signTurnover(after, "outgoing", "Out Custodian", "2026-12-20T16:05:00.000Z");
  assert.equal(intakeTurnover.turnoverSigned(half), false);
  const full = intakeTurnover.signTurnover(half, "incoming", "In Custodian", "2026-12-20T16:06:00.000Z");
  assert.equal(intakeTurnover.turnoverSigned(full), true);
});

test("spatial zip: manifest-verified intake accepts whole or refuses whole", () => {
  const manifest = intakeSpatialZip.parseSpatialZipManifest(
    JSON.stringify({ entries: [{ path: "model.glb", sha256: "abc" }, { path: "meta.json", sha256: "def" }] }),
  );
  const ok = intakeSpatialZip.verifySpatialZipIntake(manifest, [
    { path: "model.glb", sha256: "ABC" },
    { path: "meta.json", sha256: "def" },
  ]);
  assert.equal(ok.accepted, true);
  assert.deepEqual(ok.entryPaths, ["model.glb", "meta.json"]);
  const mismatch = intakeSpatialZip.verifySpatialZipIntake(manifest, [
    { path: "model.glb", sha256: "zzz" },
    { path: "meta.json", sha256: "def" },
  ]);
  assert.equal(mismatch.accepted, false);
  const extra = intakeSpatialZip.verifySpatialZipIntake(manifest, [
    { path: "model.glb", sha256: "abc" },
    { path: "meta.json", sha256: "def" },
    { path: "extra.bin", sha256: "123" },
  ]);
  assert.equal(extra.accepted, false);
  assert.equal(intakeSpatialZip.verifySpatialZipIntake(null, []).accepted, false);
  assert.equal(intakeSpatialZip.parseSpatialZipManifest("not json"), null);
});
