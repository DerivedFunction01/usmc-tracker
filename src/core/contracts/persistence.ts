/**
 * The persistence contract (rebase plan step 4; contract
 * backlog CB-0 / CB-SF2 / CB-SF8 persistence halves).
 *
 * The rule, as code: every record-carrying write lands through
 * the pack/storage layer the adapter boundary specifies — a
 * records pack exported through packio, or a snapshot saved
 * through a StorageAdapter whose export form is that pack.
 * A record written to a browser-local side store beside the
 * records pack (the `eaf-wave-a-v1` waveA store form: triage
 * decisions, custody events, turnover snapshots held in their
 * own IndexedDB beside the pack, portable only as a separate
 * JSON delta) is a contract violation, named as such by
 * checkRecordWrite here and by scripts/scan_eaf_constraints.py
 * at tree level.
 *
 * This module states and checks the contract; it does not
 * rewire the app. GC4's current wiring writes triage, custody,
 * and turnover records through the side store: those writes
 * stand convicted by the scanner, and their rewiring onto the
 * pack layer is step-6 lane work, priced in the backlog.
 * Non-record writes (UI preferences, probe sentinels) carry no
 * record and stand outside the contract.
 */
import type {
  StateSnapshotEnvelope,
  StorageAdapter,
  StorageSaveResult,
} from "../../adapters/types";

/** Browser-local databases that hold records beside the pack. */
export const SIDE_STORE_DATABASES: readonly string[] = ["eaf-wave-a-v1"];

export function isSideStoreDatabase(name: string | undefined): boolean {
  return name !== undefined && SIDE_STORE_DATABASES.includes(name);
}

export type WriteTarget = "records-pack" | "storage-adapter" | "side-store";

export interface RecordWrite {
  /** The act performing the write (e.g. "triage decision"). */
  act: string;
  target: WriteTarget;
  /** The concrete store or database the write lands in, when known. */
  storeName?: string;
  /** True when the write carries a record of the register. */
  carriesRecord: boolean;
}

export interface WritePathVerdict {
  ok: boolean;
  violations: string[];
}

/**
 * The contract check for one write path. A record-carrying
 * write satisfies the contract only when its target is the
 * records pack or the storage adapter, and its concrete store
 * is not a named side store under any label.
 */
export function checkRecordWrite(write: RecordWrite): WritePathVerdict {
  const violations: string[] = [];
  if (write.carriesRecord) {
    if (write.target === "side-store") {
      violations.push(
        `${write.act}: record write targets a browser-local side store` +
          (write.storeName ? ` (${write.storeName})` : "") +
          " beside the records pack; the persistence contract requires the pack/storage layer",
      );
    }
    if (isSideStoreDatabase(write.storeName)) {
      violations.push(
        `${write.act}: record write lands in side-store database '${write.storeName}'` +
          " whatever its declared target; the persistence contract requires the pack/storage layer",
      );
    }
  }
  return { ok: violations.length === 0, violations };
}

/**
 * The sanctioned write path: a snapshot saved through the
 * boundary's StorageAdapter, tagged with its MOS namespace,
 * whose exportBytes form is the pack-layer snapshot the next
 * cold rebuild loads. Acts write through this form, never
 * through a side store.
 */
export async function saveThroughAdapter<TState = Record<string, unknown>>(
  adapter: StorageAdapter,
  snapshot: StateSnapshotEnvelope<TState>,
  key?: string,
): Promise<StorageSaveResult> {
  if (snapshot.mosId !== adapter.mosId) {
    return {
      ok: false,
      baseHash: snapshot.baseHash,
      message:
        `snapshot mosId '${snapshot.mosId}' does not match adapter mosId ` +
        `'${adapter.mosId}'; MOS isolation forbids the write`,
    };
  }
  return adapter.saveSnapshot(snapshot, key);
}

/**
 * The sanctioned read path, mirror of saveThroughAdapter: a
 * snapshot loaded through the boundary's StorageAdapter under
 * its key, standing only when it exists and its MOS namespace
 * is the adapter's own. A surface's load-on-mount leg reads
 * through this form, so a snapshot written under another
 * namespace never restores here, and where no snapshot stands
 * the read returns null and the fixture standings stand.
 */
export async function loadThroughAdapter<TState = Record<string, unknown>>(
  adapter: StorageAdapter,
  key?: string,
): Promise<StateSnapshotEnvelope<TState> | null> {
  const envelope = await adapter.loadSnapshot<TState>(key);
  if (!envelope) return null;
  if (envelope.mosId !== adapter.mosId) return null;
  return envelope;
}
