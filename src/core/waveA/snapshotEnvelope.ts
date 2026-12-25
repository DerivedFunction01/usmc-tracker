/** The shared snapshot-envelope form for the wave-a state adapters
 * (waveAStateAdapter and checklistStateAdapter consume this pair, so
 * the form stands once). One StateSnapshotEnvelope per pack behind
 * the compile-time StorageAdapter boundary, so offline-file and
 * hosted-web (including Postgres) share one path.
 *
 * The partition form, one form for write and read in both targets:
 * the bundle's mos identity is the mounted pack's registry id (the
 * identity the hosted server resolves, remapped by the composition
 * root's bundle factory in src/main.tsx), and the records pack's
 * lineage sha rides the snapshot key, so state stays partitioned
 * per records-pack generation while the partition itself stands
 * servable. Keying the bundle by the lineage sha instead sends
 * every hosted load and save to a pack identity the server cannot
 * resolve, where loads read as empty and saves are refused unseen
 * (the RP-284 class).
 *
 * The envelope's baseHash is the optimistic-concurrency
 * precondition: the hash of the stored state a save derives from,
 * carried forward from the load unchanged (the form the
 * served-state sync stands on). Hashing the new state instead
 * makes the hosted adapter's If-Match and body base_hash disagree
 * by construction, and the server refuses every save. Only a first
 * save with no loaded envelope behind it (the offline form) hashes
 * the state being saved.
 *
 * A save stands only on the store's acceptance: the storage
 * adapter reports acceptance in its save result (a hosted refusal,
 * a conflict, an HTTP error all return ok:false rather than
 * throwing), and this pair throws on any non-accepted save, so no
 * caller above it can confirm an act the store did not take. */
import type { StateSnapshotEnvelope } from "../domain/adapterTypes";
import { sha256Hex } from "../hash";
import { getWaveABundle } from "../ports/waveA/waveABundle";

export interface LoadedSnapshot<TState> {
  state: TState;
  etag?: string;
  baseHash?: string;
}

type NormalizeState<TState> = (
  packSha256: string,
  raw: Partial<TState> | null | undefined,
) => TState;

/** The snapshot key for one adapter's state under one pack: the
 * adapter's base key with the pack's lineage sha riding it. */
export function snapshotKey(baseKey: string, packSha256: string): string {
  return `${baseKey}:${packSha256}`;
}

export async function loadSnapshotEnvelope<TState>(
  baseKey: string,
  packSha256: string,
  normalizeState: NormalizeState<TState>,
): Promise<LoadedSnapshot<TState>> {
  if (!packSha256) return { state: normalizeState("", null) };
  const bundle = getWaveABundle(packSha256);
  const env = await bundle.storage.loadSnapshot<TState>(snapshotKey(baseKey, packSha256));
  return {
    state: normalizeState(packSha256, env?.state),
    etag: env?.etag,
    baseHash: env?.baseHash,
  };
}

export async function saveSnapshotEnvelope<TState>(
  baseKey: string,
  packSha256: string,
  state: TState,
  etag?: string,
  baseHash?: string,
): Promise<void> {
  if (!packSha256) return;
  const bundle = getWaveABundle(packSha256);
  const carried =
    baseHash ??
    (await sha256Hex(new TextEncoder().encode(JSON.stringify(state))));
  const envelope: StateSnapshotEnvelope<TState> = {
    mosId: packSha256,
    baseHash: carried,
    etag,
    updatedAt: new Date().toISOString(),
    state,
  };
  const result = await bundle.storage.saveSnapshot(
    envelope,
    snapshotKey(baseKey, packSha256),
  );
  if (!result.ok) {
    throw new Error(`State save refused: ${result.message}`);
  }
}
