/* Unit suite: record governance, workflow contracts, and the xlsx
 * writer. Covers src/core/domain/governance/recordGovernance.ts,
 * governance/workflowContracts.ts, and xlsx/xlsxWriter.ts over fictional fixtures.
 */
import assert from "node:assert/strict";
import { test } from "node:test";
import { unzipSync, strFromU8 } from "fflate";
import { loadCore } from "../harness.mjs";

const { recordGovernance, workflowContracts, xlsxWriter, xlsxTemplates } = await loadCore();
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
