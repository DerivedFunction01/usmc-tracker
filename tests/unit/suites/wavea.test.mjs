/* Unit suite: Wave A state adapter, delta portability, and QR svg.
 * Covers src/core/waveA/waveAStateAdapter.ts, deltaIo.ts, and
 * qrSvg.ts over the offline adapter bundle the runner registers
 * (session-memory fallback in this runtime). All records are
 * fictional fixtures with fixed timestamps.
 */
import assert from "node:assert/strict";
import { test } from "node:test";
import { loadCore } from "../harness.mjs";

const { waveA, deltaIo, qrSvg } = await loadCore();

const PACK_X = "fixture-pack-x";
const PACK_Y = "fixture-pack-y";
const STAMP = "2026-07-01T09:00:00Z";

function triageRecord(packSha256, id) {
  return {
    id,
    packSha256,
    itemId: "ITM-1",
    status: "assigned",
    suggestedLocationId: "LOC-A",
    assignedLocationId: "LOC-A",
    note: "fixture decision",
    operatorId: "operator-1",
    updatedAtIso: STAMP,
    decisionAct: "accept",
    requisitionId: "REQ-1",
    requisitionState: "requested",
    servedBy: "operator-1",
  };
}

test("wavea: a fresh pack loads the empty state in the standing schema", async () => {
  const state = await waveA.loadWaveAState("fixture-pack-fresh");
  assert.equal(state.schema, "tracker-wave-a-state-v2");
  assert.equal(state.packSha256, "fixture-pack-fresh");
  assert.deepEqual(state.triageDecisions, []);
  assert.deepEqual(state.custodyEvents, []);
  assert.deepEqual(state.locationMovements, []);
});

test("wavea: triage decisions put, replace by id, list, and delete", async () => {
  await waveA.putTriageDecision(triageRecord(PACK_X, "DEC-1"));
  await waveA.putTriageDecision({ ...triageRecord(PACK_X, "DEC-1"), note: "revised" });
  await waveA.putTriageDecision(triageRecord(PACK_X, "DEC-2"));
  let decisions = await waveA.listTriageDecisions(PACK_X);
  assert.equal(decisions.length, 2);
  assert.equal(decisions.find((d) => d.id === "DEC-1").note, "revised");
  await waveA.deleteTriageDecision(PACK_X, "DEC-1");
  decisions = await waveA.listTriageDecisions(PACK_X);
  assert.deepEqual(decisions.map((d) => d.id), ["DEC-2"]);
});

test("wavea: state never bleeds across packs", async () => {
  await waveA.putTriageDecision(triageRecord(PACK_Y, "DEC-Y"));
  assert.deepEqual((await waveA.listTriageDecisions(PACK_Y)).map((d) => d.id), ["DEC-Y"]);
  assert.deepEqual((await waveA.listTriageDecisions(PACK_X)).map((d) => d.id), ["DEC-2"]);
});

test("wavea: custody events, lifecycle acts, and movements accumulate", async () => {
  await waveA.putCustodyEvent({
    eventId: "CE-1",
    packSha256: PACK_X,
    itemId: "ITM-1",
    kind: "transfer",
    fromPerson: "Operator One",
    toPerson: "Operator Two",
    locationId: "LOC-A",
    dueBackAtIso: null,
    note: "fixture transfer",
    recordedAtIso: STAMP,
    resolvedByEventId: null,
    directingAuthority: "Order 12",
    recordsTravel: true,
  });
  await waveA.putLifecycleAct({
    actId: "LA-1",
    packSha256: PACK_X,
    itemId: "ITM-1",
    kind: "calibration_open",
    author: "Operator One",
    note: "fixture act",
    recordedAtIso: STAMP,
  });
  await waveA.appendLocationMovement({
    movementId: "MOV-1",
    packSha256: PACK_X,
    itemId: "ITM-1",
    fromLocationId: null,
    toLocationId: "LOC-A",
    author: "Operator One",
    recordedAtIso: STAMP,
    reason: "initial placement",
  });
  const state = await waveA.loadWaveAState(PACK_X);
  assert.equal(state.custodyEvents.length, 1);
  assert.equal(state.custodyEvents[0].directingAuthority, "Order 12");
  assert.equal(state.lifecycleActs.length, 1);
  assert.equal(state.locationMovements.length, 1);
  assert.equal(state.locationMovements[0].toLocationId, "LOC-A");
});

test("wavea: a service act's meter reading persists and reads back", async () => {
  await waveA.putLifecycleAct({
    actId: "LA-SVC-1",
    packSha256: PACK_X,
    itemId: "ITM-1",
    kind: "service",
    author: "Operator One",
    note: "Semi-annual service completed",
    recordedAtIso: STAMP,
    meterReading: 4720,
  });
  const acts = (await waveA.listLifecycleActs(PACK_X)).filter((a) => a.actId === "LA-SVC-1");
  assert.equal(acts.length, 1);
  assert.equal(acts[0].kind, "service");
  assert.equal(acts[0].meterReading, 4720);
});

test("wavea: delta export and import move records between packs", async () => {
  const raw = await deltaIo.exportWaveADeltasJson(PACK_X);
  const bundle = JSON.parse(raw);
  assert.equal(bundle.schema, "ops-wave-a-deltas-v1");
  assert.equal(bundle.packSha256, PACK_X);
  assert.equal(bundle.triageDecisions.length, 1);
  assert.equal(bundle.custodyEvents.length, 1);
  // Relabel every pack reference in the bundle to a fresh pack and
  // import it there: the records land under the new pack alone.
  const relabeled = raw.replaceAll(`"packSha256": "${PACK_X}"`, `"packSha256": "fixture-pack-z"`);
  const { imported } = await deltaIo.importWaveADeltasJson(relabeled);
  assert.ok(imported >= 2);
  const zState = await waveA.loadWaveAState("fixture-pack-z");
  assert.equal(zState.triageDecisions.length, 1);
  assert.equal(zState.custodyEvents.length, 1);
});

test("qr: generateQrSvg is deterministic per payload and sized by option", () => {
  const first = qrSvg.generateQrSvg("ITEM:ITM-1");
  assert.equal(first, qrSvg.generateQrSvg("ITEM:ITM-1"));
  assert.notEqual(first, qrSvg.generateQrSvg("ITEM:ITM-2"));
  assert.ok(first.startsWith("<svg"));
  assert.ok(first.includes('width="96"'));
  assert.ok(qrSvg.generateQrSvg("ITEM:ITM-1", { sizePx: 192 }).includes('width="192"'));
  assert.ok(qrSvg.generateQrSvg("").startsWith("<svg"));
});
