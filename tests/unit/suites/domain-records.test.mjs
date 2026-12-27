/* Unit suite: record governance, workflow contracts, and the xlsx
 * writer. Covers src/core/domain/governance/recordGovernance.ts,
 * governance/workflowContracts.ts, and xlsx/xlsxWriter.ts over fictional fixtures.
 */
import assert from "node:assert/strict";
import { test } from "node:test";
import { unzipSync, strFromU8 } from "fflate";
import { loadCore } from "../harness.mjs";

const { recordGovernance, workflowContracts, xlsxWriter, xlsxTemplates, resilience } = await loadCore();
const gov = recordGovernance;

test("governance: computeChainHash is deterministic and prev-sensitive", () => {
  const payload = { recordId: "REC-1", action: "check_out" };
  const first = gov.computeChainHash(gov.GENESIS_HASH, payload);
  assert.equal(first, gov.computeChainHash(gov.GENESIS_HASH, payload));
  assert.match(first, /^[0-9a-f]{64}$/);
  assert.notEqual(first, gov.computeChainHash(first, payload));
  assert.equal(gov.GENESIS_HASH, "0".repeat(64));
});

test("governance: deepFreeze freezes nested structures and tolerates cycles", () => {
  const value = { outer: { inner: [1, 2, 3] } };
  value.self = value;
  const frozen = gov.deepFreeze(value);
  assert.equal(Object.isFrozen(frozen), true);
  assert.equal(Object.isFrozen(frozen.outer), true);
  assert.equal(Object.isFrozen(frozen.outer.inner), true);
  assert.equal(gov.deepFreeze(7), 7);
  assert.equal(gov.deepFreeze(null), null);
});

function custodyEvent(overrides) {
  return gov.createCustodyEvent({
    eventId: "EV-1",
    recordId: "REC-1",
    action: "check_out",
    actor: "Operator One",
    actorRole: "Custodian",
    timestamp: "2026-07-01T09:00:00Z",
    holder: "Operator One",
    ...overrides,
  });
}

test("governance: createCustodyEvent chains from genesis and freezes the event", () => {
  const ev = custodyEvent({});
  assert.equal(ev.prevHash, gov.GENESIS_HASH);
  assert.match(ev.entryHash, /^[0-9a-f]{64}$/);
  assert.equal(Object.isFrozen(ev), true);
});

test("governance: createCustodyEvent rejects blank required fields", () => {
  assert.throws(() => custodyEvent({ actor: "  " }), /actor/);
  assert.throws(() => custodyEvent({ eventId: "" }), /eventId/);
  assert.throws(() => custodyEvent({ timestamp: "not-a-time" }), /timestamp/);
});

test("governance: verifyCustodyChain accepts a linked chain and convicts breaks", () => {
  const first = custodyEvent({});
  const second = custodyEvent({
    eventId: "EV-2",
    action: "check_in",
    timestamp: "2026-07-02T09:00:00Z",
    prevHash: first.entryHash,
  });
  const ok = gov.verifyCustodyChain([first, second]);
  assert.equal(ok.ok, true);
  assert.equal(ok.checkedCount, 2);
  const broken = gov.verifyCustodyChain([first, { ...second, prevHash: gov.GENESIS_HASH }]);
  assert.equal(broken.ok, false);
  assert.equal(broken.brokenAtIndex, 1);
  const tampered = gov.verifyCustodyChain([first, { ...second, actor: "Someone Else" }]);
  assert.equal(tampered.ok, false);
  assert.equal(gov.verifyCustodyChain([]).ok, true);
});

test("governance: applyCustodyOverride requires a checked-out record and a reason", () => {
  const checkout = custodyEvent({});
  const state = {
    recordId: "REC-1",
    status: "checked_out",
    currentHolder: "Operator One",
    events: [checkout],
  };
  const next = gov.applyCustodyOverride(state, {
    actor: "Supervisor",
    actorRole: "Chief",
    reasonCode: "REASSIGN",
    reasonNote: "Holder departed",
    timestamp: "2026-07-03T09:00:00Z",
  });
  assert.equal(next.status, "available");
  assert.equal(next.currentHolder, null);
  assert.equal(next.events.length, 2);
  assert.equal(gov.verifyCustodyChain(next.events).ok, true);
  assert.throws(
    () =>
      gov.applyCustodyOverride(
        { recordId: "REC-1", status: "available", currentHolder: null, events: [] },
        { actor: "Supervisor", actorRole: "Chief", reasonCode: "X", reasonNote: "Y" }
      ),
    /not currently checked out/
  );
  assert.throws(
    () =>
      gov.applyCustodyOverride(state, {
        actor: "Supervisor",
        actorRole: "Chief",
        reasonCode: "",
        reasonNote: "Y",
      }),
    /reasonCode/
  );
});

test("contracts: resolveAuthorshipIdentity trims and requires both labels", () => {
  const identity = workflowContracts.resolveAuthorshipIdentity("  Operator One ", " Custodian ");
  assert.equal(identity.actor, "Operator One");
  assert.equal(identity.actorRole, "Custodian");
  assert.equal(Object.isFrozen(identity), true);
  assert.throws(() => workflowContracts.resolveAuthorshipIdentity("", "Custodian"), /actor/);
  assert.throws(() => workflowContracts.resolveAuthorshipIdentity("Operator One", null), /actorRole/);
});

test("contracts: buildCustodyEventRecord enforces directing authority for governed kinds", () => {
  const base = {
    eventId: "CE-1",
    packSha256: "a".repeat(64),
    itemId: "ITM-1",
    recordedAtIso: "2026-07-01T09:00:00Z",
  };
  const plain = workflowContracts.buildCustodyEventRecord({ ...base, kind: "check_out" });
  assert.equal(plain.kind, "check_out");
  assert.equal(plain.directingAuthority, null);
  assert.throws(
    () => workflowContracts.buildCustodyEventRecord({ ...base, kind: "transfer" }),
    /directingAuthority is required/
  );
  const governed = workflowContracts.buildCustodyEventRecord({
    ...base,
    kind: "transfer",
    directingAuthority: "Order 12",
  });
  assert.equal(governed.directingAuthority, "Order 12");
});

test("contracts: buildLifecycleActRecord requires a target for cannibalization", () => {
  const base = {
    actId: "LA-1",
    packSha256: "b".repeat(64),
    itemId: "ITM-1",
    author: "Operator One",
    note: "Routine note",
    recordedAtIso: "2026-07-01T09:00:00Z",
  };
  const plain = workflowContracts.buildLifecycleActRecord({ ...base, kind: "inspection" });
  assert.equal(plain.targetItemId, null);
  assert.throws(
    () => workflowContracts.buildLifecycleActRecord({ ...base, kind: "cannibalization" }),
    /target/i
  );
  const withTarget = workflowContracts.buildLifecycleActRecord({
    ...base,
    kind: "cannibalization",
    targetItemId: "ITM-2",
  });
  assert.equal(withTarget.targetItemId, "ITM-2");
});

test("contracts: a service act requires and carries its meter reading", () => {
  const base = {
    actId: "LA-2",
    packSha256: "b".repeat(64),
    itemId: "ITM-1",
    author: "Operator One",
    note: "Semi-annual service completed",
    recordedAtIso: "2026-07-01T09:00:00Z",
  };
  assert.throws(
    () => workflowContracts.buildLifecycleActRecord({ ...base, kind: "service" }),
    /meterReading/i
  );
  assert.throws(
    () =>
      workflowContracts.buildLifecycleActRecord({ ...base, kind: "service", meterReading: -1 }),
    /meterReading/i
  );
  const serviced = workflowContracts.buildLifecycleActRecord({
    ...base,
    kind: "service",
    meterReading: 4720,
  });
  assert.equal(serviced.kind, "service");
  assert.equal(serviced.meterReading, 4720);
  const plain = workflowContracts.buildLifecycleActRecord({ ...base, kind: "survey" });
  assert.equal(plain.meterReading, null);
});

test("contracts: buildBrokenToolReport requires the report fields", () => {
  const record = workflowContracts.buildBrokenToolReport({
    btrId: "BTR-1",
    packSha256: "c".repeat(64),
    itemId: "ITM-9",
    reportedBy: "Operator Two",
    conditionSummary: "Handle cracked",
    reportedAtIso: "2026-07-01T10:00:00Z",
  });
  assert.equal(record.itemId, "ITM-9");
  assert.throws(
    () =>
      workflowContracts.buildBrokenToolReport({
        btrId: "BTR-1",
        packSha256: "c".repeat(64),
        itemId: "ITM-9",
        reportedBy: "Operator Two",
        conditionSummary: " ",
        reportedAtIso: "2026-07-01T10:00:00Z",
      }),
    /conditionSummary/
  );
});

function sheetXml(bytes) {
  const files = unzipSync(bytes);
  const names = Object.keys(files).filter((n) => n.includes("worksheets/sheet"));
  assert.ok(names.length >= 1, "workbook carries a sheet part");
  return names.map((n) => strFromU8(files[n])).join("\n");
}

test("xlsx: buildXlsxBytes emits a real workbook carrying the rows", () => {
  const bytes = xlsxWriter.buildXlsxBytes({
    headers: ["Item", "Qty"],
    rows: [
      ["Widget", 3],
      ["Gadget", 5],
    ],
  });
  assert.ok(bytes instanceof Uint8Array && bytes.byteLength > 0);
  assert.equal(bytes[0], 0x50); // zip local header, PK
  assert.equal(bytes[1], 0x4b);
  const xml = sheetXml(bytes);
  assert.ok(xml.includes("Widget"));
  assert.ok(xml.includes("Gadget"));
});

test("xlsx: the formula guard prefixes formula-leading text cells, on by default", () => {
  const guarded = sheetXml(
    xlsxWriter.buildXlsxBytes({ headers: ["Note"], rows: [["=2+5"]], formulaGuard: true })
  );
  assert.ok(guarded.includes("&apos;=2+5"));
  const byDefault = sheetXml(xlsxWriter.buildXlsxBytes({ headers: ["Note"], rows: [["=2+5"]] }));
  assert.ok(byDefault.includes("&apos;=2+5"));
  const unguarded = sheetXml(
    xlsxWriter.buildXlsxBytes({ headers: ["Note"], rows: [["=2+5"]], formulaGuard: false })
  );
  assert.ok(!unguarded.includes("&apos;=2+5"));
  assert.ok(unguarded.includes("=2+5"));
});

test("xlsx templates: text sanitizers strip controls, guard formulas, and escape xml", () => {
  assert.equal(xlsxTemplates.stripXmlCtrl("a\u0001b\u000bc"), "abc");
  assert.equal(xlsxTemplates.stripXmlCtrl("kept\tand\nkept"), "kept\tand\nkept");
  assert.equal(xlsxTemplates.sanitizeText("=2+5", true), "'=2+5");
  assert.equal(xlsxTemplates.sanitizeText("=2+5", false), "=2+5");
  assert.equal(xlsxTemplates.escXml(`a & <b> "c" 'd'`), "a &amp; &lt;b&gt; &quot;c&quot; &apos;d&apos;");
  assert.equal(xlsxTemplates.safeXmlText("=a & b"), "&apos;=a &amp; b");
});

test("xlsx templates: sheet names and column letters follow the workbook rules", () => {
  assert.equal(xlsxTemplates.sanitizeSheetName("Bad/Name: [x]"), "Bad Name   x");
  assert.equal(xlsxTemplates.sanitizeSheetName("   "), "Export");
  assert.equal(xlsxTemplates.sanitizeSheetName("x".repeat(40)).length, 31);
  assert.equal(xlsxTemplates.colLetters(0), "A");
  assert.equal(xlsxTemplates.colLetters(25), "Z");
  assert.equal(xlsxTemplates.colLetters(26), "AA");
  assert.equal(xlsxTemplates.colLetters(51), "AZ");
  assert.equal(xlsxTemplates.colLetters(52), "BA");
});

test("xlsx templates: cell builders emit the standing cell forms", () => {
  assert.equal(
    xlsxTemplates.strCell("B2", "Widget", 1),
    '<c r="B2" s="1" t="inlineStr"><is><t xml:space="preserve">Widget</t></is></c>'
  );
  assert.equal(xlsxTemplates.numCell("C3", 42, 0), '<c r="C3" s="0"><v>42</v></c>');
  assert.equal(xlsxTemplates.numCell("C3", Number.NaN, 0), '<c r="C3" s="0"><v>0</v></c>');
  assert.equal(xlsxTemplates.looksLeadingZeroCode("00712"), true);
  assert.equal(xlsxTemplates.looksLeadingZeroCode("712"), false);
  assert.equal(xlsxTemplates.looksLeadingZeroCode("0"), false);
});

test("xlsx: buildFieldCountXlsxBytes emits a workbook in the same form", () => {
  const bytes = xlsxWriter.buildFieldCountXlsxBytes({
    headers: ["Field", "Count"],
    rows: [["Serial", 2]],
  });
  assert.ok(bytes.byteLength > 0);
  assert.ok(sheetXml(bytes).includes("Serial"));
});

/* The EAF resilience set (src/core/domain/resilience), one test
 * per row behavior, fixtures fictional and fixed. The area rides
 * this suite file: the suites home stands at its folder-density
 * cap, so no new suite file stands for it. */
const RESILIENCE_ROWS = [
  "EAFG-003", "EAFG-004", "EAFG-007", "EAFG-008", "EAFG-009", "EAFG-013", "EAFG-014",
  "EAFG-B01", "EAFG-B02", "EAFG-B03", "EAFG-B04", "EAFG-B05", "EAFG-B06", "EAFG-B07",
  "EAFG-B09", "EAFG-B10", "EAFG-B11", "EAFG-B12", "EAFG-B13", "EAFG-B14",
];

test("resilience: reference pack builder scopes, dedupes, and fingerprints deterministically", () => {
  const population = [
    { id: "IT-2", name: "Wrench", system: "tools", location: "bay-1", model: "M-1" },
    { id: "IT-1", name: "Jack", system: "tools", location: "bay-2" },
    { id: "IT-3", name: "Hoist", system: "lift", location: "bay-1", model: "M-2" },
    { id: "IT-2", name: "Wrench duplicate", system: "tools", location: "bay-1" },
  ];
  const pack = resilience.buildScopedReferencePack(population, { systems: ["tools"] });
  assert.deepEqual(pack.records.map((r) => r.id), ["IT-1", "IT-2"]);
  assert.equal(pack.countsBySystem.tools, 2);
  assert.equal(pack.excludedCount, 2);
  assert.equal(pack.referenceOnly, true);
  const again = resilience.buildScopedReferencePack(population, { systems: ["tools"] });
  assert.equal(pack.fingerprint, again.fingerprint);
});

test("resilience: archive import rolls back whole on version mismatch and partial entries", () => {
  const bad = resilience.decideArchiveImport({
    entries: ["manifest.json"],
    requiredEntries: ["manifest.json", "records.json"],
    manifestVersion: "1.0",
    expectedVersion: "2.0",
    declaredFingerprint: null,
    computedFingerprint: "abc",
    entryCount: 3,
  });
  assert.equal(bad.decision, "rollback");
  assert.equal(bad.reasons.length, 3);
  const good = resilience.decideArchiveImport({
    entries: ["manifest.json", "records.json"],
    requiredEntries: ["manifest.json", "records.json"],
    manifestVersion: "2.0",
    expectedVersion: "2.0",
    declaredFingerprint: "abc",
    computedFingerprint: "abc",
    entryCount: 2,
  });
  assert.deepEqual(good, { decision: "accept", reasons: [] });
});

test("resilience: offline merge takes one-sided edits and names both-sided conflicts", () => {
  const result = resilience.mergeOfflineEdits(
    { "IT-1": { name: "Jack", location: "bay-1" } },
    { "IT-1": { name: "Jack", location: "bay-2" } },
    { "IT-1": { name: "Jack Pro", location: "bay-3" } },
  );
  assert.equal(result.merged["IT-1"].name, "Jack Pro");
  assert.equal(result.merged["IT-1"].location, "bay-1");
  assert.deepEqual(result.conflicts.map((c) => c.field), ["location"]);
});

test("resilience: label reconciliation names unknown, moved, and missing labels", () => {
  const drift = resilience.reconcileLabels(
    [
      { id: "IT-1", location: "bay-1" },
      { id: "IT-2", location: "bay-2" },
      { id: "IT-3", location: "bay-3" },
    ],
    [
      { id: "IT-1", location: "bay-9" },
      { id: "IT-9", location: "bay-1" },
    ],
  );
  assert.deepEqual(
    drift.map((d) => `${d.id}:${d.kind}`),
    ["IT-1:moved-label", "IT-2:missing-label", "IT-3:missing-label", "IT-9:unknown-label"],
  );
});

test("resilience: turnover packet counts the population and requires two distinct custodians", () => {
  const packet = resilience.buildTurnoverPacket({
    outgoingCustodian: "A. One",
    incomingCustodian: "B. Two",
    items: [
      { id: "IT-1", name: "Jack", status: "on-hand", location: "bay-1" },
      { id: "IT-2", name: "Hoist", status: "loaned", location: "bay-1", holder: "C. Three" },
    ],
  });
  assert.equal(packet.complete, true);
  assert.equal(packet.totalItems, 2);
  assert.deepEqual(packet.openLoans.map((l) => l.id), ["IT-2"]);
  const same = resilience.buildTurnoverPacket({
    outgoingCustodian: "A. One",
    incomingCustodian: "A. One",
    items: [],
  });
  assert.equal(same.complete, false);
});

test("resilience: workbook health applies aliases and names broken formula cells", () => {
  const [health] = resilience.assessWorkbook(
    [{ name: "Stock", header: ["PART NO", "NSN", "QTY OH"], rows: [["P-1", "123", "#REF!"]] }],
    ["PART", "NSN", "QTY"],
  );
  assert.equal(health.usable, true);
  assert.ok(health.repairs.some((r) => r.includes("aliases")));
  assert.ok(health.problems.some((p) => p.includes("broken formula")));
});

test("resilience: field profile enlarges targets under gloves and rests under low battery", () => {
  const profile = resilience.resolveFieldProfile({ gloves: true, glare: true, lowBattery: true });
  assert.deepEqual(profile, {
    minTouchTargetPx: 48,
    fontScale: 1.125,
    contrast: "high",
    motion: "reduced",
    autoRefresh: false,
  });
  assert.equal(resilience.resolveFieldProfile({}).minTouchTargetPx, 36);
});

test("resilience: blank-sheet intake holds with manual route and leaves only by a named act", () => {
  const entry = resilience.submitBlankSheet({ entryId: "IN-1", title: "New item", submittedBy: "Op A" });
  assert.equal(entry.route, "manual");
  assert.equal(entry.state, "held");
  const assigned = resilience.decideHoldingEntry(entry, { action: "assign", operator: "Op B", assignee: "Op C" });
  assert.equal(assigned.state, "assigned");
  assert.throws(() => resilience.decideHoldingEntry(assigned, { action: "reject", operator: "Op B" }));
});

test("resilience: canonical scan verifies a clean round trip and names changed fields", () => {
  const outbound = { id: "IT-1", name: "Jack", _mode: "scan", _deviceId: "dev-1" };
  assert.equal(resilience.verifyRoundTrip(outbound, { id: "IT-1", name: "Jack" }).ok, true);
  const changed = resilience.verifyRoundTrip(outbound, { id: "IT-1", name: "Jack Pro" });
  assert.deepEqual(changed.changedFields, ["name"]);
  assert.deepEqual(resilience.IO_MODES, ["scan", "key-entry", "spreadsheet", "workbook", "pack-transfer"]);
});

test("resilience: AI policy defaults to zero-AI and requires an agnostic provider shape to enable", () => {
  assert.deepEqual(resilience.resolveAiPolicy({}), { aiEnabled: false, provider: null });
  assert.throws(() => resilience.resolveAiPolicy({ aiEnabled: true }));
  const on = resilience.resolveAiPolicy({
    aiEnabled: true,
    provider: { endpoint: "https://example.invalid/v1", model: "model-x", credentialRef: "vault:ai" },
  });
  assert.equal(on.aiEnabled, true);
});

test("resilience: hygiene scan names duplicate serials, deployed parts sources, and overdue loans", () => {
  const findings = resilience.scanDataHygiene(
    [
      { id: "IT-1", serial: "S-1", status: "on-hand", location: "bay-1" },
      { id: "IT-2", serial: "S-1", status: "on-hand", location: "bay-2" },
      { id: "IT-3", status: "cannibalized", location: "bay-1" },
      { id: "IT-4", status: "loaned", location: "bay-1", loanReturnDue: "2026-01-01" },
    ],
    "2026-02-01",
  );
  assert.deepEqual(findings.map((f) => f.kind), ["duplicate-serial", "cannibalized-deployed", "loan-overdue"]);
});

test("resilience: pack-out manifest names missing and short lines", () => {
  const manifest = resilience.buildPackOutManifest(
    [
      { id: "IT-1", name: "Jack", requiredQty: 2 },
      { id: "IT-2", name: "Hoist", requiredQty: 1 },
    ],
    { "IT-1": 1 },
  );
  assert.equal(manifest.complete, false);
  assert.deepEqual(manifest.lines.map((l) => l.state), ["short", "missing"]);
});

test("resilience: storage assessment raises the export reminder at the threshold", () => {
  assert.equal(resilience.assessStorage(50, 100).exportReminderDue, false);
  assert.equal(resilience.assessStorage(85, 100).state, "remind");
  assert.equal(resilience.assessStorage(99, 100).state, "critical");
});

test("resilience: clock assessment grades skew against tolerance and corrects it", () => {
  const ok = resilience.assessClock("2026-01-01T10:03:00.000Z", "2026-01-01T10:00:00.000Z");
  assert.equal(ok.withinTolerance, true);
  const bad = resilience.assessClock("2026-01-01T11:00:00.000Z", "2026-01-01T10:00:00.000Z");
  assert.equal(bad.withinTolerance, false);
  assert.equal(bad.correctedIso, "2026-01-01T10:00:00.000Z");
});

test("resilience: lockdown assessment names denied capabilities and the degraded form", () => {
  const full = resilience.assessLockdown({ storage: true, download: true, clipboard: true });
  assert.equal(full.form, "full");
  const degraded = resilience.assessLockdown({ storage: false, download: true, clipboard: false });
  assert.deepEqual(degraded.denied, ["storage", "clipboard"]);
  assert.equal(degraded.form, "degraded");
});

test("resilience: claim gate quarantines claims without resolvable evidence", () => {
  const verdicts = resilience.verifyClaims([
    { claimId: "C-1", statement: "cure landed", evidence: ["commit:0123abc"] },
    { claimId: "C-2", statement: "cure landed", evidence: [] },
    { claimId: "C-3", statement: "count is 12", evidence: ["a spreadsheet somewhere"] },
  ]);
  assert.deepEqual(verdicts.map((v) => v.verdict), ["verified-form", "quarantined", "quarantined"]);
});

test("resilience: regression registry covers every row of the set", () => {
  assert.deepEqual(resilience.regressionRegistryGaps(RESILIENCE_ROWS), []);
});
