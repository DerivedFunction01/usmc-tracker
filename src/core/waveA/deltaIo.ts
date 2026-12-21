/** Offline Wave A delta bundle export/import (JSON portability across packs).
 * Persists strictly through the compile-time StorageAdapter boundary. */
import type { WaveADeltaBundle } from "./types";
import {
  appendLocationMovement,
  loadWaveAState,
  putCustodyEvent,
  putLifecycleAct,
  putQueueResolution,
  putTriageDecision,
  putTurnoverSnapshot,
} from "./waveAStateAdapter";

export async function exportWaveADeltasJson(packSha256: string): Promise<string> {
  const state = await loadWaveAState(packSha256);
  const bundle: WaveADeltaBundle = {
    schema: "eaf-wave-a-deltas-v1",
    exportedAtIso: new Date().toISOString(),
    packSha256,
    triageDecisions: state.triageDecisions,
    custodyEvents: state.custodyEvents,
    turnoverSnapshots: state.turnoverSnapshots,
    lifecycleActs: state.lifecycleActs,
    queueResolutions: state.queueResolutions,
    locationMovements: state.locationMovements,
  };
  return JSON.stringify(bundle, null, 2);
}

export async function importWaveADeltasJson(raw: string): Promise<{ imported: number }> {
  const parsed = JSON.parse(raw) as Partial<WaveADeltaBundle>;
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
  return { imported };
}
