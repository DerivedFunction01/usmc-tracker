import type {
  StagingDiffEntry,
  StagingDiffEnvelope,
  StateSnapshotEnvelope,
  SyncAuthAdapter,
  SyncResult,
} from "../types";
import type { HostedWebStorageAdapter } from "./storage";

function diffKeys(
  beforeState: Record<string, unknown>,
  afterState: Record<string, unknown>,
): StagingDiffEntry[] {
  const keys = new Set([...Object.keys(beforeState), ...Object.keys(afterState)]);
  const entries: StagingDiffEntry[] = [];
  for (const key of [...keys].sort()) {
    const b = beforeState[key];
    const a = afterState[key];
    if (JSON.stringify(b) !== JSON.stringify(a)) {
      entries.push({ key, field: key, before: b ?? null, after: a ?? null, action: "REVIEW" });
    }
  }
  return entries;
}

export class HostedHttpSyncAuthAdapter implements SyncAuthAdapter {
  readonly kind = "hosted-web" as const;
  readonly mosId: string;
  readonly mode = "http-etag-sync" as const;
  private readonly storage: HostedWebStorageAdapter;
  private identity = "anonymous-session";

  constructor(mosId: string, storage: HostedWebStorageAdapter) {
    this.mosId = mosId;
    this.storage = storage;
  }

  setAuthToken(token: string | null): void {
    this.storage.setAuthToken(token);
    this.identity = token ? `bearer-session (${this.mosId})` : `anonymous-session (${this.mosId})`;
  }

  getIdentityLabel(): string {
    return this.identity;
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
      source: "hosted-web",
      entries: diffKeys(beforeState, afterState),
    };
  }

  async syncState(envelope: StateSnapshotEnvelope): Promise<SyncResult> {
    const result = await this.storage.saveSnapshot(envelope);
    if (result.conflict) {
      return {
        status: "CONFLICT",
        baseHash: result.baseHash,
        etag: result.etag,
        diff: result.serverDiff,
        message: result.message,
      };
    }
    return {
      status: result.ok ? "SYNCED" : "MANUAL_REVIEW",
      baseHash: result.baseHash,
      etag: result.etag,
      message: result.message,
    };
  }
}
