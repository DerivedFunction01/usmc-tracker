/**
 * Wave A record persistence on the pack/storage layer (rebase
 * plan step 6; contract backlog CB-0 / CB-SF2 / CB-SF6 / CB-SF8,
 * persistence halves).
 *
 * Triage decisions, custody events, and turnover snapshots are
 * pack records. Every write lands through the sanctioned path
 * of the step-4 persistence contract, `saveThroughAdapter`
 * (src/core/contracts/persistence.ts): a StateSnapshotEnvelope
 * saved through the boundary StorageAdapter the build selects
 * (docs/ADAPTER-BOUNDARY.md), keyed per pack, so the records
 * export in the adapter's snapshot form and cold-rebuild from
 * it beside the records pack. No browser-local side store
 * carries them; the retired companion store is gone.
 *
 * Records are scoped strictly by packSha256, as before: one
 * snapshot per pack holding that pack's three record sets.
 * Writes to one pack serialize through a per-pack chain so a
 * read-modify-write of the pack's snapshot cannot lose a
 * concurrent act. A failed adapter save keeps the record in
 * the session cache (the surface behavior the old store's
 * memory fallback carried); the offline-file adapter itself
 * always lands the save, in IndexedDB or its session-memory
 * fallback.
 */
import { createAdapters } from "../../adapters/index";
import type { StateSnapshotEnvelope, StorageAdapter } from "../../adapters/types";
import { checkRecordWrite, saveThroughAdapter } from "../contracts/persistence";
import type {
  CustodyEventRecord,
  TriageDecisionRecord,
  TurnoverSnapshotRecord,
} from "./types";

export interface WaveARecordState {
  triageDecisions: TriageDecisionRecord[];
  custodyEvents: CustodyEventRecord[];
  turnoverSnapshots: TurnoverSnapshotRecord[];
}

const EMPTY_STATE: WaveARecordState = {
  triageDecisions: [],
  custodyEvents: [],
  turnoverSnapshots: [],
};

let adapterSingleton: StorageAdapter | null = null;

/** The boundary storage adapter the build selected, shared with the app bundle. */
export function waveARecordsAdapter(): StorageAdapter {
  if (!adapterSingleton) {
    adapterSingleton = createAdapters("EAF").storage;
  }
  return adapterSingleton;
}

function snapshotKey(packSha256: string): string {
  return `wave-a-records:${packSha256}`;
}

const cache = new Map<string, WaveARecordState>();
const chains = new Map<string, Promise<unknown>>();

function serialize<T>(packSha256: string, fn: () => Promise<T>): Promise<T> {
  const prev = chains.get(packSha256) ?? Promise.resolve();
  const next = prev.then(fn, fn);
  chains.set(
    packSha256,
    next.then(
      () => undefined,
      () => undefined
    )
  );
  return next;
}

async function loadState(packSha256: string): Promise<WaveARecordState> {
  const hit = cache.get(packSha256);
  if (hit) return hit;
  const envelope = await waveARecordsAdapter().loadSnapshot<WaveARecordState>(
    snapshotKey(packSha256)
  );
  const state: WaveARecordState = {
    triageDecisions: envelope?.state?.triageDecisions ?? [],
    custodyEvents: envelope?.state?.custodyEvents ?? [],
    turnoverSnapshots: envelope?.state?.turnoverSnapshots ?? [],
  };
  cache.set(packSha256, state);
  return state;
}

async function loadStateSafe(packSha256: string): Promise<WaveARecordState> {
  try {
    return await loadState(packSha256);
  } catch {
    return cache.get(packSha256) ?? EMPTY_STATE;
  }
}

async function persistState(
  packSha256: string,
  act: string,
  state: WaveARecordState
): Promise<void> {
  const adapter = waveARecordsAdapter();
  const verdict = checkRecordWrite({
    act,
    target: "storage-adapter",
    carriesRecord: true,
  });
  if (!verdict.ok) {
    throw new Error(verdict.violations.join("; "));
  }
  const envelope: StateSnapshotEnvelope<WaveARecordState> = {
    mosId: adapter.mosId,
    baseHash: packSha256,
    updatedAt: new Date().toISOString(),
    state,
  };
  try {
    await saveThroughAdapter(adapter, envelope, snapshotKey(packSha256));
  } catch {
    // The session cache already carries the record; a failed
    // save degrades to session scope, as the old store's
    // memory fallback did, and never breaks the surface act.
  }
}

async function mutate(
  packSha256: string,
  act: string,
  fn: (state: WaveARecordState) => WaveARecordState
): Promise<void> {
  if (!packSha256) return;
  await serialize(packSha256, async () => {
    const current = await loadStateSafe(packSha256);
    const next = fn(current);
    cache.set(packSha256, next);
    await persistState(packSha256, act, next);
  });
}

export async function listTriageDecisions(
  packSha256: string
): Promise<TriageDecisionRecord[]> {
  if (!packSha256) return [];
  const state = await loadStateSafe(packSha256);
  return [...state.triageDecisions];
}

export function putTriageDecision(rec: TriageDecisionRecord): Promise<void> {
  return mutate(rec.packSha256, "triage decision", (state) => ({
    ...state,
    triageDecisions: [
      ...state.triageDecisions.filter((x) => x.id !== rec.id),
      rec,
    ],
  }));
}

export async function deleteTriageDecision(id: string): Promise<void> {
  // The record id embeds its pack scope (`${packSha256}:${itemId}`).
  const packSha256 = id.split(":")[0] ?? "";
  await mutate(packSha256, "triage decision delete", (state) => ({
    ...state,
    triageDecisions: state.triageDecisions.filter((x) => x.id !== id),
  }));
}

export async function listCustodyEvents(
  packSha256: string
): Promise<CustodyEventRecord[]> {
  if (!packSha256) return [];
  const state = await loadStateSafe(packSha256);
  return [...state.custodyEvents];
}

export function putCustodyEvent(rec: CustodyEventRecord): Promise<void> {
  return mutate(rec.packSha256, "custody event", (state) => ({
    ...state,
    custodyEvents: [
      ...state.custodyEvents.filter((x) => x.eventId !== rec.eventId),
      rec,
    ],
  }));
}

export async function listTurnoverSnapshots(
  packSha256: string
): Promise<TurnoverSnapshotRecord[]> {
  if (!packSha256) return [];
  const state = await loadStateSafe(packSha256);
  return [...state.turnoverSnapshots];
}

export function putTurnoverSnapshot(rec: TurnoverSnapshotRecord): Promise<void> {
  return mutate(rec.packSha256, "turnover snapshot", (state) => ({
    ...state,
    turnoverSnapshots: [
      ...state.turnoverSnapshots.filter((x) => x.snapshotId !== rec.snapshotId),
      rec,
    ],
  }));
}

export async function probeWaveABackend(): Promise<"IndexedDB" | "Memory fallback"> {
  // The adapter persists to IndexedDB where the platform offers
  // it and degrades to its session-memory fallback otherwise.
  return typeof indexedDB !== "undefined" ? "IndexedDB" : "Memory fallback";
}
