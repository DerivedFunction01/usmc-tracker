/** Checklist execution persistence (OH-08) backed strictly by the
 * compile-time StorageAdapter boundary, in the shared
 * snapshot-envelope form (snapshotEnvelope.ts): one
 * StateSnapshotEnvelope per pack under the lineage-keyed snapshot
 * key, the loaded baseHash carried forward as the save
 * precondition, so offline-file and hosted-web share one path. */
import type { ChecklistExecution } from "../domain/plan/checklistSchema";
import {
  loadSnapshotEnvelope,
  saveSnapshotEnvelope,
  type LoadedSnapshot,
} from "./snapshotEnvelope";

const SNAPSHOT_KEY = "checklists";

export interface ChecklistState {
  schema: "tracker-checklist-state-v1";
  packSha256: string;
  executions: ChecklistExecution[];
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

async function loadEnvelope(packSha256: string): Promise<LoadedSnapshot<ChecklistState>> {
  return loadSnapshotEnvelope(SNAPSHOT_KEY, packSha256, normalizeState);
}

async function saveState(
  packSha256: string,
  state: ChecklistState,
  etag?: string,
  baseHash?: string,
): Promise<void> {
  await saveSnapshotEnvelope(SNAPSHOT_KEY, packSha256, state, etag, baseHash);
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
  const { state, etag, baseHash } = await loadEnvelope(rec.packSha256);
  const rest = state.executions.filter((r) => r.execution_uid !== rec.execution_uid);
  await saveState(rec.packSha256, { ...state, executions: [...rest, rec] }, etag, baseHash);
}
