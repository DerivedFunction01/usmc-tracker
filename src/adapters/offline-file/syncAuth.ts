import type {
  StagingDiffEntry,
  StagingDiffEnvelope,
  StateSnapshotEnvelope,
  SyncAuthAdapter,
  SyncResult,
} from "../types";

export function computeFlatStagingEntries(
  beforeState: Record<string, unknown>,
  afterState: Record<string, unknown>,
): StagingDiffEntry[] {
  const keys = new Set([...Object.keys(beforeState), ...Object.keys(afterState)]);
  const entries: StagingDiffEntry[] = [];
  for (const key of [...keys].sort()) {
    const b = beforeState[key];
    const a = afterState[key];
    if (JSON.stringify(b) !== JSON.stringify(a)) {
      entries.push({
        key,
        field: key,
        before: b ?? null,
        after: a ?? null,
        action: "REVIEW",
      });
    }
  }
  return entries;
}

export class OfflineManualSyncAdapter implements SyncAuthAdapter {
  readonly kind = "offline-file" as const;
  readonly mosId: string;
  readonly mode = "single-user-manual" as const;

  constructor(mosId = "") {
    this.mosId = mosId;
  }

  getIdentityLabel(): string {
    return `local-operator (${this.mosId})`;
  }

  buildStagingDiff(
    beforeState: Record<string, unknown>,
    afterState: Record<string, unknown>,
    baseHash: string,
    proposedHash: string,
  ): StagingDiffEnvelope {
    return {
      schema: "tracker-staging-diff-v1",
      mosId: this.mosId,
      baseHash,
      proposedHash,
      generatedAt: new Date().toISOString(),
      source: "offline-file",
      entries: computeFlatStagingEntries(beforeState, afterState),
    };
  }

  async syncState(envelope: StateSnapshotEnvelope): Promise<SyncResult> {
    const diff = this.buildStagingDiff({}, envelope.state, envelope.baseHash, envelope.baseHash);
    return {
      status: "MANUAL_REVIEW",
      baseHash: envelope.baseHash,
      diff,
      message: "Offline mode: export staging diff JSON/XLSX for manual merge.",
    };
  }
}
