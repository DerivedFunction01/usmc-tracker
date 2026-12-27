/** Offline Wave A delta bundle export/import (JSON portability across packs).
 * Persists strictly through the compile-time StorageAdapter boundary. */
import type { WaveADeltaBundle } from "./types";
import type { StagingDiffEnvelope } from "../domain/adapterTypes";
import { sha256Hex } from "../hash";
import {
  appendDecisionAct,
  appendLocationMovement,
  loadWaveAState,
  stageStateDiff,
  putCustodyEvent,
  putDowntimePeriod,
  putLifecycleAct,
  putPlacement,
  putQueueResolution,
  putRequisition,
  putSavedView,
  putTriageDecision,
  putTurnoverSnapshot,
} from "./waveAStateAdapter";

export async function exportWaveADeltasJson(packSha256: string): Promise<string> {
  const state = await loadWaveAState(packSha256);
  const bundle: WaveADeltaBundle = {
    schema: "ops-wave-a-deltas-v1",
    exportedAtIso: new Date().toISOString(),
    packSha256,
    triageDecisions: state.triageDecisions,
    custodyEvents: state.custodyEvents,
    turnoverSnapshots: state.turnoverSnapshots,
    lifecycleActs: state.lifecycleActs,
    queueResolutions: state.queueResolutions,
    locationMovements: state.locationMovements,
    placements: state.placements,
    savedViews: state.savedViews,
    downtimePeriods: state.downtimePeriods ?? [],
    decisionActs: state.decisionActs ?? [],
    requisitions: state.requisitions ?? [],
  };
  return JSON.stringify(bundle, null, 2);
}

export async function importWaveADeltasJson(
  raw: string,
): Promise<{ imported: number; diff: StagingDiffEnvelope | null }> {
  const parsed = JSON.parse(raw) as Partial<WaveADeltaBundle>;
  const packSha256 = parsed.packSha256 ?? "";
  const before = packSha256 ? await loadWaveAState(packSha256) : null;
  let imported = 0;
  for (const t of parsed.triageDecisions ?? []) {
    await putTriageDecision(t);
    imported += 1;
  }
  for (const c of parsed.custodyEvents ?? []) {
    await putCustodyEvent(c);
    imported += 1;
  }
  for (const s of parsed.turnoverSnapshots ?? []) {
    await putTurnoverSnapshot(s);
    imported += 1;
  }
  for (const a of parsed.lifecycleActs ?? []) {
    await putLifecycleAct(a);
    imported += 1;
  }
  for (const q of parsed.queueResolutions ?? []) {
    await putQueueResolution(q);
    imported += 1;
  }
  for (const m of parsed.locationMovements ?? []) {
    await appendLocationMovement(m);
    imported += 1;
  }
  for (const p of parsed.placements ?? []) {
    await putPlacement(p);
    imported += 1;
  }
  for (const v of parsed.savedViews ?? []) {
    await putSavedView(v);
    imported += 1;
  }
  for (const p of parsed.downtimePeriods ?? []) {
    await putDowntimePeriod(p);
    imported += 1;
  }
  for (const d of parsed.decisionActs ?? []) {
    await appendDecisionAct(d);
    imported += 1;
  }
  for (const r of parsed.requisitions ?? []) {
    await putRequisition(r);
    imported += 1;
  }
  // The import's staging diff (CP-31): what the merge changed,
  // in the sync seam's one conflict currency, served to the
  // caller for review instead of a silent procedure.
  let diff: StagingDiffEnvelope | null = null;
  if (packSha256 && before) {
    const after = await loadWaveAState(packSha256);
    const enc = new TextEncoder();
    diff = stageStateDiff(
      packSha256,
      before,
      after,
      await sha256Hex(enc.encode(JSON.stringify(before))),
      await sha256Hex(enc.encode(JSON.stringify(after))),
    );
  }
  return { imported, diff };
}
