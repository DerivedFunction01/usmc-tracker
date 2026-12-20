/** Offline Wave A delta bundle export/import (JSON portability across packs). */
import type { WaveADeltaBundle } from "./types";
import {
  listCustodyEvents,
  listTriageDecisions,
  listTurnoverSnapshots,
  putCustodyEvent,
  putTriageDecision,
  putTurnoverSnapshot,
} from "./waveAStore";

export async function exportWaveADeltasJson(packSha256: string): Promise<string> {
  const [triageDecisions, custodyEvents, turnoverSnapshots] = await Promise.all([
    listTriageDecisions(packSha256),
    listCustodyEvents(packSha256),
    listTurnoverSnapshots(packSha256),
  ]);
  const bundle: WaveADeltaBundle = {
    schema: "eaf-wave-a-deltas-v1",
    exportedAtIso: new Date().toISOString(),
    packSha256,
    triageDecisions,
    custodyEvents,
    turnoverSnapshots,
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
  return { imported };
}
