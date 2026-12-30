/** Unified Wave A persistence backed strictly by the compile-time StorageAdapter
 * boundary (StateSnapshotEnvelope per pack/MOS). Replaces the former companion
 * side-store so offline-file and hosted-web (including Postgres) share one path.
 * The envelope load/save pair and the partition form stand in
 * snapshotEnvelope.ts, shared with the checklist state adapter. */
import type { AdapterBundle } from "../domain/adapterTypes";
import { getWaveABundle } from "../ports/waveA/waveABundle";
import {
  loadSnapshotEnvelope,
  saveSnapshotEnvelope,
  snapshotKey,
  type LoadedSnapshot,
} from "./snapshotEnvelope";
import type {
  StagingDiffEnvelope, StateSnapshotEnvelope, SyncResult,
} from "../domain/adapterTypes";
import type {
  CustodyEventRecord,
  DecisionActRecord,
  DowntimePeriodRecord,
  LifecycleActRecord,
  LocationMovementRecord,
  PlacementRecord,
  QueueResolutionAct,
  RequisitionRecord,
  SavedViewRecord,
  TriageDecisionRecord,
  TurnoverSnapshotRecord,
  WaveAState,
} from "./types";

const SNAPSHOT_KEY = "wave-a";

function getBundle(packSha256: string): AdapterBundle {
  return getWaveABundle(packSha256);
}

function emptyState(packSha256: string): WaveAState {
  return {
    schema: "tracker-wave-a-state-v2",
    packSha256,
    triageDecisions: [],
    custodyEvents: [],
    turnoverSnapshots: [],
    lifecycleActs: [],
    queueResolutions: [],
    locationMovements: [],
    placements: [],
    savedViews: [],
    downtimePeriods: [],
    decisionActs: [],
    requisitions: [],
  };
}

function normalizeState(packSha256: string, raw: Partial<WaveAState> | null | undefined): WaveAState {
  const base = emptyState(packSha256);
  if (!raw) return base;
  return {
    schema: "tracker-wave-a-state-v2",
    packSha256,
    triageDecisions: Array.isArray(raw.triageDecisions) ? raw.triageDecisions : [],
    custodyEvents: Array.isArray(raw.custodyEvents) ? raw.custodyEvents : [],
    turnoverSnapshots: Array.isArray(raw.turnoverSnapshots) ? raw.turnoverSnapshots : [],
    lifecycleActs: Array.isArray(raw.lifecycleActs) ? raw.lifecycleActs : [],
    queueResolutions: Array.isArray(raw.queueResolutions) ? raw.queueResolutions : [],
    locationMovements: Array.isArray(raw.locationMovements) ? raw.locationMovements : [],
    placements: Array.isArray(raw.placements) ? raw.placements : [],
    savedViews: Array.isArray(raw.savedViews) ? raw.savedViews : [],
    downtimePeriods: Array.isArray(raw.downtimePeriods) ? raw.downtimePeriods : [],
    decisionActs: Array.isArray(raw.decisionActs) ? raw.decisionActs : [],
    requisitions: Array.isArray(raw.requisitions) ? raw.requisitions : [],
  };
}

export function getActiveOperatorId(packSha256: string): string {
  const label = getBundle(packSha256).syncAuth.getIdentityLabel().trim();
  return label || "local-operator";
}

export async function probeWaveABackend(packSha256 = "default"): Promise<string> {
  return getBundle(packSha256).storage.backendLabel;
}

async function loadEnvelope(packSha256: string): Promise<LoadedSnapshot<WaveAState>> {
  return loadSnapshotEnvelope(SNAPSHOT_KEY, packSha256, normalizeState);
}

async function saveState(
  packSha256: string,
  state: WaveAState,
  etag?: string,
  baseHash?: string,
): Promise<void> {
  await saveSnapshotEnvelope(SNAPSHOT_KEY, packSha256, state, etag, baseHash);
}

/* ---------------- Sync and staging diff (CP-31) ----------------- */

/** The staging diff between two wave-a states, built by the
 * seam's sync-auth member: the one conflict currency both
 * adapters share. */
export function stageStateDiff(
  packSha256: string,
  before: WaveAState,
  after: WaveAState,
  baseHash: string,
  proposedHash: string,
): StagingDiffEnvelope {
  return getBundle(packSha256).syncAuth.buildStagingDiff(
    before as unknown as Record<string, unknown>,
    after as unknown as Record<string, unknown>,
    baseHash,
    proposedHash,
  );
}

/** Sync the standing wave-a envelope through the sync-auth
 * member: the adapter classifies the outcome (SYNCED, CONFLICT
 * with its staging diff, or MANUAL_REVIEW). */
export async function syncWaveAState(packSha256: string): Promise<SyncResult> {
  const bundle = getBundle(packSha256);
  const env = await bundle.storage.loadSnapshot<WaveAState>(
    snapshotKey(SNAPSHOT_KEY, packSha256),
  );
  if (!env) {
    return { status: "SYNCED", baseHash: "", message: "no standing wave-a state to sync" };
  }
  return bundle.syncAuth.syncState(
    env as unknown as StateSnapshotEnvelope<Record<string, unknown>>,
  );
}

export async function loadWaveAState(packSha256: string): Promise<WaveAState> {
  const { state } = await loadEnvelope(packSha256);
  return state;
}

/** Save a whole wave-a state carried from elsewhere (the records
 * pack's wave-a entry, CP-29): normalized onto the standing form
 * and saved through the envelope pair, so a pack import restores
 * the record sets the pack carries. The records pack round trip's
 * restore path (DV-001 / RP-411) rides this same seam, where a
 * state carried inside an imported pack stands back up under the
 * imported pack's own identity. */
export async function saveWaveAState(
  packSha256: string,
  raw: Partial<WaveAState>,
): Promise<void> {
  const { etag, baseHash } = await loadEnvelope(packSha256);
  await saveState(packSha256, normalizeState(packSha256, raw), etag, baseHash);
}

export async function listTriageDecisions(packSha256: string): Promise<TriageDecisionRecord[]> {
  return (await loadWaveAState(packSha256)).triageDecisions;
}

export async function putTriageDecision(rec: TriageDecisionRecord): Promise<void> {
  const { state, etag, baseHash } = await loadEnvelope(rec.packSha256);
  const rest = state.triageDecisions.filter((r) => r.id !== rec.id);
  await saveState(rec.packSha256, { ...state, triageDecisions: [...rest, rec] }, etag, baseHash);
}

export async function deleteTriageDecision(packSha256: string, id: string): Promise<void> {
  const { state, etag, baseHash } = await loadEnvelope(packSha256);
  const next = state.triageDecisions.filter((r) => r.id !== id);
  await saveState(packSha256, { ...state, triageDecisions: next }, etag, baseHash);
}

export async function listCustodyEvents(packSha256: string): Promise<CustodyEventRecord[]> {
  return (await loadWaveAState(packSha256)).custodyEvents;
}

export async function putCustodyEvent(rec: CustodyEventRecord): Promise<void> {
  const { state, etag, baseHash } = await loadEnvelope(rec.packSha256);
  const rest = state.custodyEvents.filter((r) => r.eventId !== rec.eventId);
  await saveState(rec.packSha256, { ...state, custodyEvents: [...rest, rec] }, etag, baseHash);
}

export async function listTurnoverSnapshots(packSha256: string): Promise<TurnoverSnapshotRecord[]> {
  return (await loadWaveAState(packSha256)).turnoverSnapshots;
}

export async function putTurnoverSnapshot(rec: TurnoverSnapshotRecord): Promise<void> {
  const { state, etag, baseHash } = await loadEnvelope(rec.packSha256);
  const rest = state.turnoverSnapshots.filter((r) => r.snapshotId !== rec.snapshotId);
  await saveState(rec.packSha256, { ...state, turnoverSnapshots: [...rest, rec] }, etag, baseHash);
}

export async function listLifecycleActs(packSha256: string): Promise<LifecycleActRecord[]> {
  return (await loadWaveAState(packSha256)).lifecycleActs;
}

export async function putLifecycleAct(rec: LifecycleActRecord): Promise<void> {
  const { state, etag, baseHash } = await loadEnvelope(rec.packSha256);
  const rest = state.lifecycleActs.filter((r) => r.actId !== rec.actId);
  await saveState(rec.packSha256, { ...state, lifecycleActs: [...rest, rec] }, etag, baseHash);
}

export async function listQueueResolutions(packSha256: string): Promise<QueueResolutionAct[]> {
  return (await loadWaveAState(packSha256)).queueResolutions;
}

export async function putQueueResolution(rec: QueueResolutionAct): Promise<void> {
  const { state, etag, baseHash } = await loadEnvelope(rec.packSha256);
  const rest = state.queueResolutions.filter((r) => r.resolutionId !== rec.resolutionId);
  await saveState(rec.packSha256, { ...state, queueResolutions: [...rest, rec] }, etag, baseHash);
}

export async function listLocationMovements(packSha256: string): Promise<LocationMovementRecord[]> {
  return (await loadWaveAState(packSha256)).locationMovements;
}

export async function appendLocationMovement(rec: LocationMovementRecord): Promise<void> {
  const { state, etag, baseHash } = await loadEnvelope(rec.packSha256);
  await saveState(
    rec.packSha256,
    { ...state, locationMovements: [...state.locationMovements, rec] },
    etag,
    baseHash,
  );
}

export async function listPlacements(packSha256: string): Promise<PlacementRecord[]> {
  return (await loadWaveAState(packSha256)).placements;
}

export async function putPlacement(rec: PlacementRecord): Promise<void> {
  const { state, etag, baseHash } = await loadEnvelope(rec.packSha256);
  const rest = state.placements.filter((r) => r.placementId !== rec.placementId);
  await saveState(rec.packSha256, { ...state, placements: [...rest, rec] }, etag, baseHash);
}

export async function deletePlacement(packSha256: string, placementId: string): Promise<void> {
  const { state, etag, baseHash } = await loadEnvelope(packSha256);
  const next = state.placements.filter((r) => r.placementId !== placementId);
  await saveState(packSha256, { ...state, placements: next }, etag, baseHash);
}

export async function listSavedViews(packSha256: string): Promise<SavedViewRecord[]> {
  return (await loadWaveAState(packSha256)).savedViews;
}

export async function putSavedView(rec: SavedViewRecord): Promise<void> {
  const { state, etag, baseHash } = await loadEnvelope(rec.packSha256);
  const rest = state.savedViews.filter((r) => r.viewId !== rec.viewId);
  await saveState(rec.packSha256, { ...state, savedViews: [...rest, rec] }, etag, baseHash);
}

export async function deleteSavedView(packSha256: string, viewId: string): Promise<void> {
  const { state, etag, baseHash } = await loadEnvelope(packSha256);
  const next = state.savedViews.filter((r) => r.viewId !== viewId);
  await saveState(packSha256, { ...state, savedViews: next }, etag, baseHash);
}

export async function listDecisionActs(packSha256: string): Promise<DecisionActRecord[]> {
  return (await loadWaveAState(packSha256)).decisionActs ?? [];
}

// Decision acts are append-only: a second record under a standing
// decision id is refused, so a disposition is superseded by a new
// record, never edited in place (T8 commitment 4).
export async function appendDecisionAct(rec: DecisionActRecord): Promise<void> {
  const { state, etag, baseHash } = await loadEnvelope(rec.packSha256);
  const existing = state.decisionActs ?? [];
  if (existing.some((r) => r.decisionId === rec.decisionId)) {
    throw new Error(`Decision act ${rec.decisionId} already stands; decisions are append-only.`);
  }
  await saveState(rec.packSha256, { ...state, decisionActs: [...existing, rec] }, etag, baseHash);
}

export async function listRequisitions(packSha256: string): Promise<RequisitionRecord[]> {
  return (await loadWaveAState(packSha256)).requisitions ?? [];
}

export async function putRequisition(rec: RequisitionRecord): Promise<void> {
  const { state, etag, baseHash } = await loadEnvelope(rec.packSha256);
  const rest = (state.requisitions ?? []).filter((r) => r.requisitionId !== rec.requisitionId);
  await saveState(rec.packSha256, { ...state, requisitions: [...rest, rec] }, etag, baseHash);
}

export async function listDowntimePeriods(packSha256: string): Promise<DowntimePeriodRecord[]> {
  return (await loadWaveAState(packSha256)).downtimePeriods ?? [];
}

export async function putDowntimePeriod(rec: DowntimePeriodRecord): Promise<void> {
  const { state, etag, baseHash } = await loadEnvelope(rec.packSha256);
  const rest = (state.downtimePeriods ?? []).filter((r) => r.periodId !== rec.periodId);
  await saveState(rec.packSha256, { ...state, downtimePeriods: [...rest, rec] }, etag, baseHash);
}
