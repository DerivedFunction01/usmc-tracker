/** Checklist execution persistence (OH-08) backed strictly by the
 * compile-time StorageAdapter boundary, in the waveAStateAdapter
 * form: one StateSnapshotEnvelope per pack under its own snapshot
 * key, so offline-file and hosted-web share one path. */
import type { AdapterBundle, StateSnapshotEnvelope } from "../domain/adapterTypes";
import type { ChecklistExecution } from "../domain/plan/checklistSchema";
import { sha256Hex } from "../hash";
import { getWaveABundle } from "../ports/waveA/waveABundle";

const SNAPSHOT_KEY = "checklists";

export interface ChecklistState {
  schema: "tracker-checklist-state-v1";
  packSha256: string;
  executions: ChecklistExecution[];
}

function getBundle(packSha256: string): AdapterBundle {
  return getWaveABundle(packSha256);
}

function emptyState(packSha256: string): ChecklistState {
  return { schema: "tracker-checklist-state-v1", packSha256, executions: [] };
}

function normalizeState(
  packSha256: string,
  raw: Partial<ChecklistState> | null | undefined,
): ChecklistState {
  if (!raw) return emptyState(packSha256);
  return {
    schema: "tracker-checklist-state-v1",
    packSha256,
    executions: Array.isArray(raw.executions) ? raw.executions : [],
  };
}

async function loadEnvelope(packSha256: string): Promise<{
  state: ChecklistState;
  etag?: string;
}> {
  if (!packSha256) return { state: emptyState("") };
  const bundle = getBundle(packSha256);
  const env = await bundle.storage.loadSnapshot<ChecklistState>(SNAPSHOT_KEY);
  return { state: normalizeState(packSha256, env?.state), etag: env?.etag };
}

async function saveState(
  packSha256: string,
  state: ChecklistState,
  etag?: string,
): Promise<void> {
  if (!packSha256) return;
  const bundle = getBundle(packSha256);
  const encoded = new TextEncoder().encode(JSON.stringify(state));
  const baseHash = await sha256Hex(encoded);
  const envelope: StateSnapshotEnvelope<ChecklistState> = {
    mosId: packSha256,
    baseHash,
    etag,
    updatedAt: new Date().toISOString(),
    state,
  };
  await bundle.storage.saveSnapshot(envelope, SNAPSHOT_KEY);
}

export async function loadChecklistState(packSha256: string): Promise<ChecklistState> {
  const { state } = await loadEnvelope(packSha256);
  return state;
}

export async function listChecklistExecutions(
  packSha256: string,
): Promise<ChecklistExecution[]> {
  return (await loadChecklistState(packSha256)).executions;
}

export async function putChecklistExecution(rec: ChecklistExecution): Promise<void> {
  const { state, etag } = await loadEnvelope(rec.packSha256);
  const rest = state.executions.filter((r) => r.execution_uid !== rec.execution_uid);
  await saveState(rec.packSha256, { ...state, executions: [...rest, rec] }, etag);
}
