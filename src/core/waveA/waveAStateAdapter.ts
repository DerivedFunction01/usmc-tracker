/** Unified Wave A persistence backed strictly by the compile-time StorageAdapter
 * boundary (StateSnapshotEnvelope per pack/MOS). Replaces the former companion
 * side-store so offline-file and hosted-web (including Postgres) share one path. */
import type { AdapterBundle, StateSnapshotEnvelope } from "../domain/adapterTypes";
import { sha256Hex } from "../hash";
import { getWaveABundle } from "../ports/waveA/waveABundle";
import type {
  CustodyEventRecord,
  LifecycleActRecord,
  LocationMovementRecord,
  PlacementRecord,
  QueueResolutionAct,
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
  };
}

export function getActiveOperatorId(packSha256: string): string {
  const label = getBundle(packSha256).syncAuth.getIdentityLabel().trim();
  return label || "local-operator";
}

export async function probeWaveABackend(packSha256 = "default"): Promise<string> {
  return getBundle(packSha256).storage.backendLabel;
}

async function loadEnvelope(packSha256: string): Promise<{
  state: WaveAState;
  etag?: string;
}> {
  if (!packSha256) return { state: emptyState("") };
  const bundle = getBundle(packSha256);
  const env = await bundle.storage.loadSnapshot<WaveAState>(SNAPSHOT_KEY);
  return {
    state: normalizeState(packSha256, env?.state),
    etag: env?.etag,
  };
}

async function saveState(
  packSha256: string,
  state: WaveAState,
  etag?: string,
): Promise<void> {
  if (!packSha256) return;
  const bundle = getBundle(packSha256);
  const encoded = new TextEncoder().encode(JSON.stringify(state));
  const baseHash = await sha256Hex(encoded);
  const envelope: StateSnapshotEnvelope<WaveAState> = {
    mosId: packSha256,
    baseHash,
    etag,
    updatedAt: new Date().toISOString(),
    state,
  };
  await bundle.storage.saveSnapshot(envelope, SNAPSHOT_KEY);
}

export async function loadWaveAState(packSha256: string): Promise<WaveAState> {
  const { state } = await loadEnvelope(packSha256);
  return state;
}

export async function listTriageDecisions(packSha256: string): Promise<TriageDecisionRecord[]> {
  return (await loadWaveAState(packSha256)).triageDecisions;
}

export async function putTriageDecision(rec: TriageDecisionRecord): Promise<void> {
  const { state, etag } = await loadEnvelope(rec.packSha256);
  const rest = state.triageDecisions.filter((r) => r.id !== rec.id);
  await saveState(rec.packSha256, { ...state, triageDecisions: [...rest, rec] }, etag);
}

export async function deleteTriageDecision(packSha256: string, id: string): Promise<void> {
  const { state, etag } = await loadEnvelope(packSha256);
  const next = state.triageDecisions.filter((r) => r.id !== id);
  await saveState(packSha256, { ...state, triageDecisions: next }, etag);
}

export async function listCustodyEvents(packSha256: string): Promise<CustodyEventRecord[]> {
  return (await loadWaveAState(packSha256)).custodyEvents;
}

export async function putCustodyEvent(rec: CustodyEventRecord): Promise<void> {
  const { state, etag } = await loadEnvelope(rec.packSha256);
  const rest = state.custodyEvents.filter((r) => r.eventId !== rec.eventId);
  await saveState(rec.packSha256, { ...state, custodyEvents: [...rest, rec] }, etag);
}

export async function listTurnoverSnapshots(packSha256: string): Promise<TurnoverSnapshotRecord[]> {
  return (await loadWaveAState(packSha256)).turnoverSnapshots;
}

export async function putTurnoverSnapshot(rec: TurnoverSnapshotRecord): Promise<void> {
  const { state, etag } = await loadEnvelope(rec.packSha256);
  const rest = state.turnoverSnapshots.filter((r) => r.snapshotId !== rec.snapshotId);
  await saveState(rec.packSha256, { ...state, turnoverSnapshots: [...rest, rec] }, etag);
}

export async function listLifecycleActs(packSha256: string): Promise<LifecycleActRecord[]> {
  return (await loadWaveAState(packSha256)).lifecycleActs;
}

export async function putLifecycleAct(rec: LifecycleActRecord): Promise<void> {
  const { state, etag } = await loadEnvelope(rec.packSha256);
  const rest = state.lifecycleActs.filter((r) => r.actId !== rec.actId);
  await saveState(rec.packSha256, { ...state, lifecycleActs: [...rest, rec] }, etag);
}

export async function listQueueResolutions(packSha256: string): Promise<QueueResolutionAct[]> {
  return (await loadWaveAState(packSha256)).queueResolutions;
}

export async function putQueueResolution(rec: QueueResolutionAct): Promise<void> {
  const { state, etag } = await loadEnvelope(rec.packSha256);
  const rest = state.queueResolutions.filter((r) => r.resolutionId !== rec.resolutionId);
  await saveState(rec.packSha256, { ...state, queueResolutions: [...rest, rec] }, etag);
}

export async function listLocationMovements(packSha256: string): Promise<LocationMovementRecord[]> {
  return (await loadWaveAState(packSha256)).locationMovements;
}

export async function appendLocationMovement(rec: LocationMovementRecord): Promise<void> {
  const { state, etag } = await loadEnvelope(rec.packSha256);
  await saveState(
    rec.packSha256,
    { ...state, locationMovements: [...state.locationMovements, rec] },
    etag,
  );
}

export async function listPlacements(packSha256: string): Promise<PlacementRecord[]> {
  return (await loadWaveAState(packSha256)).placements;
}

export async function putPlacement(rec: PlacementRecord): Promise<void> {
  const { state, etag } = await loadEnvelope(rec.packSha256);
  const rest = state.placements.filter((r) => r.placementId !== rec.placementId);
  await saveState(rec.packSha256, { ...state, placements: [...rest, rec] }, etag);
}

export async function deletePlacement(packSha256: string, placementId: string): Promise<void> {
  const { state, etag } = await loadEnvelope(packSha256);
  const next = state.placements.filter((r) => r.placementId !== placementId);
  await saveState(packSha256, { ...state, placements: next }, etag);
}

export async function listSavedViews(packSha256: string): Promise<SavedViewRecord[]> {
  return (await loadWaveAState(packSha256)).savedViews;
}

export async function putSavedView(rec: SavedViewRecord): Promise<void> {
  const { state, etag } = await loadEnvelope(rec.packSha256);
  const rest = state.savedViews.filter((r) => r.viewId !== rec.viewId);
  await saveState(rec.packSha256, { ...state, savedViews: [...rest, rec] }, etag);
}

export async function deleteSavedView(packSha256: string, viewId: string): Promise<void> {
  const { state, etag } = await loadEnvelope(packSha256);
  const next = state.savedViews.filter((r) => r.viewId !== viewId);
  await saveState(packSha256, { ...state, savedViews: next }, etag);
}
