/* Unit suite: CP-17 / SF2 decision acts and the SN-11 requisition
 * leg. Covers src/core/domain/governance/decisionContracts.ts and
 * the Wave A adapter's decision-act and requisition storage over
 * fictional fixtures with fixed timestamps. */
import assert from "node:assert/strict";
import { test } from "node:test";
import { loadCore } from "../harness.mjs";

const { waveA } = await loadCore();

const PACK = "fixture-pack-decision";
const T0 = "2026-07-01T09:00:00Z";
const T1 = "2026-07-02T09:00:00Z";
const T2 = "2026-07-03T09:00:00Z";

// The runner bundles decisionContracts as core.decisionContracts;
// if the namespace is absent the suite fails closed rather than
// passing silently.
const core = await loadCore();
const dc = core.decisionContracts;
assert.ok(dc, "decisionContracts namespace must be bundled by the unit runner");

test("decision: an order decision stands with author and grounds", () => {
  const rec = dc.buildDecisionActRecord({
    decisionId: "DEC-1",
    packSha256: PACK,
    matterItemId: "ITM-1",
    kind: "order",
    author: "chief-1",
    grounds: "Shortfall blocks the M31 event",
    recordedAtIso: T0,
    requisitionId: "REQ-1",
  });
  assert.equal(rec.kind, "order");
  assert.equal(rec.supersedesDecisionId, null);
  assert.ok(Object.isFrozen(rec));
});

test("decision: grounds and author are required", () => {
  assert.throws(
    () =>
      dc.buildDecisionActRecord({
        decisionId: "DEC-2",
        packSha256: PACK,
        matterItemId: "ITM-1",
        kind: "accept",
        author: "chief-1",
        grounds: "  ",
        recordedAtIso: T0,
      }),
    /grounds is required/
  );
  assert.throws(
    () =>
      dc.buildDecisionActRecord({
        decisionId: "DEC-2",
        packSha256: PACK,
        matterItemId: "ITM-1",
        kind: "accept",
        author: "",
        grounds: "Accepted as standing",
        recordedAtIso: T0,
      }),
    /author is required/
  );
});

test("decision: a transfer names its destination and no other kind carries one", () => {
  assert.throws(
    () =>
      dc.buildDecisionActRecord({
        decisionId: "DEC-3",
        packSha256: PACK,
        matterItemId: "ITM-1",
        kind: "transfer",
        author: "chief-1",
        grounds: "Sibling bay holds the requirement",
        recordedAtIso: T0,
      }),
    /transferToLocationId is required/
  );
  const rec = dc.buildDecisionActRecord({
    decisionId: "DEC-3",
    packSha256: PACK,
    matterItemId: "ITM-1",
    kind: "transfer",
    author: "chief-1",
    grounds: "Sibling bay holds the requirement",
    recordedAtIso: T0,
    transferToLocationId: "LOC-B",
  });
  assert.equal(rec.transferToLocationId, "LOC-B");
});

test("decision: supersession leaves the earlier act standing and names the standing one", () => {
  const first = dc.buildDecisionActRecord({
    decisionId: "DEC-4",
    packSha256: PACK,
    matterItemId: "ITM-9",
    kind: "accept",
    author: "chief-1",
    grounds: "Accept the shortage",
    recordedAtIso: T0,
  });
  const second = dc.buildDecisionActRecord({
    decisionId: "DEC-5",
    packSha256: PACK,
    matterItemId: "ITM-9",
    kind: "order",
    author: "chief-1",
    grounds: "Requirement re-opened by the event",
    recordedAtIso: T1,
    supersedesDecisionId: first.decisionId,
  });
  const standing = dc.latestDecisionByMatter([first, second]);
  assert.equal(standing.get("ITM-9").decisionId, "DEC-5");
  assert.equal(first.kind, "accept");
  assert.equal(second.supersedesDecisionId, "DEC-4");
});

test("requisition: a raise stands with its document number and opens its history", () => {
  const rec = dc.buildRequisitionRecord({
    requisitionId: "REQ-1",
    packSha256: PACK,
    documentNumber: "1348-2026-0001",
    itemId: "ITM-1",
    quantity: 2,
    raisedBy: "expediter-1",
    raisedAtIso: T0,
    sourceDecisionId: "DEC-1",
  });
  assert.equal(rec.state, "raised");
  assert.equal(rec.documentNumber, "1348-2026-0001");
  assert.deepEqual(rec.history.map((h) => h.state), ["raised"]);
  assert.throws(
    () =>
      dc.buildRequisitionRecord({
        requisitionId: "REQ-2",
        packSha256: PACK,
        documentNumber: "",
        itemId: "ITM-1",
        quantity: 1,
        raisedBy: "expediter-1",
        raisedAtIso: T0,
      }),
    /documentNumber is required/
  );
  assert.throws(
    () =>
      dc.buildRequisitionRecord({
        requisitionId: "REQ-2",
        packSha256: PACK,
        documentNumber: "1348-2026-0002",
        itemId: "ITM-1",
        quantity: 0,
        raisedBy: "expediter-1",
        raisedAtIso: T0,
      }),
    /positive integer/
  );
});

test("requisition: the pipeline moves in order and refuses skips and backward moves", () => {
  let rec = dc.buildRequisitionRecord({
    requisitionId: "REQ-3",
    packSha256: PACK,
    documentNumber: "1348-2026-0003",
    itemId: "ITM-2",
    quantity: 1,
    raisedBy: "expediter-1",
    raisedAtIso: T0,
  });
  assert.throws(() => dc.transitionRequisition(rec, "received", "expediter-1", "", T1), /cannot move from raised to received/);
  rec = dc.transitionRequisition(rec, "ordered", "expediter-1", "", T1);
  assert.equal(rec.state, "ordered");
  rec = dc.transitionRequisition(rec, "in_transit", "expediter-1", "", T2);
  rec = dc.transitionRequisition(rec, "received", "expediter-1", "", T2);
  assert.deepEqual(rec.history.map((h) => h.state), ["raised", "ordered", "in_transit", "received"]);
  assert.throws(() => dc.transitionRequisition(rec, "ordered", "expediter-1", "", T2), /cannot move from received to ordered/);
});

test("requisition: a referred requisition can be ordered from referral", () => {
  let rec = dc.buildRequisitionRecord({
    requisitionId: "REQ-4",
    packSha256: PACK,
    documentNumber: "1348-2026-0004",
    itemId: "ITM-3",
    quantity: 3,
    raisedBy: "expediter-1",
    raisedAtIso: T0,
  });
  rec = dc.transitionRequisition(rec, "referred", "expediter-1", "Referred to the supporting unit", T1);
  rec = dc.transitionRequisition(rec, "ordered", "expediter-1", "", T2);
  assert.equal(rec.state, "ordered");
});

test("adapter: decision acts append only and requisitions round trip", async () => {
  const pack = "fixture-pack-decision-store";
  const decision = {
    decisionId: "DEC-S1",
    packSha256: pack,
    matterItemId: "ITM-1",
    kind: "order",
    author: "chief-1",
    grounds: "Shortfall blocks the event",
    recordedAtIso: T0,
    supersedesDecisionId: null,
    transferToLocationId: null,
    requisitionId: "REQ-S1",
  };
  await waveA.appendDecisionAct(decision);
  await assert.rejects(() => waveA.appendDecisionAct(decision), /append-only/);
  assert.deepEqual((await waveA.listDecisionActs(pack)).map((d) => d.decisionId), ["DEC-S1"]);

  const req = {
    requisitionId: "REQ-S1",
    packSha256: pack,
    documentNumber: "1348-2026-0101",
    itemId: "ITM-1",
    quantity: 2,
    raisedBy: "expediter-1",
    raisedAtIso: T0,
    state: "raised",
    history: [{ state: "raised", by: "expediter-1", atIso: T0, note: "" }],
    sourceDecisionId: "DEC-S1",
    sourceShortfallRef: null,
  };
  await waveA.putRequisition(req);
  const listed = await waveA.listRequisitions(pack);
  assert.equal(listed.length, 1);
  assert.equal(listed[0].documentNumber, "1348-2026-0101");
  assert.deepEqual((await waveA.listRequisitions(PACK)).length, 0);
});
