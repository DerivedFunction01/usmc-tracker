// OH-01 S2 Canonical Single Model Home (consolidated from src/adapters/types.ts)
// Layer: models (leaf package, zero imports from adapters/themes/features)

/**
 * Build-time ports & adapters contracts: bundler selects `offline-file`
 * or `hosted-web` via `__BUILD_TARGET__` so the unused adapter tree-shakes.
 */

export type BuildTarget = "offline-file" | "hosted-web";

export interface StateSnapshotEnvelope<TState = Record<string, unknown>> {
  mosId: string;
  baseHash: string;
  etag?: string;
  updatedAt: string;
  state: TState;
}

export interface StorageSaveResult {
  ok: boolean;
  conflict?: boolean;
  baseHash: string;
  etag?: string;
  serverDiff?: StagingDiffEnvelope;
  message: string;
}

export interface StorageAdapter {
  readonly kind: BuildTarget;
  readonly mosId: string;
  readonly backendLabel: string;
  loadSnapshot<TState = Record<string, unknown>>(key?: string): Promise<StateSnapshotEnvelope<TState> | null>;
  saveSnapshot<TState = Record<string, unknown>>(
    snapshot: StateSnapshotEnvelope<TState>,
    key?: string,
  ): Promise<StorageSaveResult>;
  listKeys(): Promise<string[]>;
  exportBytes(key?: string): Promise<Uint8Array | null>;
}

export interface AssetManifest {
  assetsVer: string;
  entryCount: number;
  paths: string[];
}

export interface AssetsAdapter {
  readonly kind: BuildTarget;
  readonly mosId: string;
  readonly assetsVer: string;
  loadZip?(bytes: Uint8Array): Promise<AssetManifest>;
  has(assetPath: string): Promise<boolean>;
  getBytes(assetPath: string): Promise<Uint8Array | null>;
  getText(assetPath: string): Promise<string | null>;
  listPaths(): Promise<string[]>;
}

export interface StagingDiffEntry {
  key: string;
  field: string;
  before: unknown;
  after: unknown;
  action: "APPLY" | "REVIEW" | "REJECT";
}

export interface StagingDiffEnvelope {
  schema: "tracker-staging-diff-v1";
  mosId: string;
  baseHash: string;
  proposedHash: string;
  generatedAt: string;
  source: BuildTarget;
  entries: StagingDiffEntry[];
}

export interface SyncResult {
  status: "SYNCED" | "CONFLICT" | "MANUAL_REVIEW";
  baseHash: string;
  etag?: string;
  diff?: StagingDiffEnvelope;
  message: string;
}

export interface SyncAuthAdapter {
  readonly kind: BuildTarget;
  readonly mosId: string;
  readonly mode: "single-user-manual" | "http-etag-sync";
  getIdentityLabel(): string;
  buildStagingDiff(
    beforeState: Record<string, unknown>,
    afterState: Record<string, unknown>,
    baseHash: string,
    proposedHash: string,
  ): StagingDiffEnvelope;
  syncState(envelope: StateSnapshotEnvelope): Promise<SyncResult>;
  setAuthToken?(token: string | null): void;
}

export interface AiAssistPromptResult {
  mode: "copy-external-prompt" | "byok-proxy";
  enabled: boolean;
  promptText?: string;
  responseText?: string;
  message: string;
}

export interface AiAssistAdapter {
  readonly kind: BuildTarget;
  readonly mosId: string;
  readonly enabledByDefault: false;
  isEnabled(): boolean;
  setEnabled(enabled: boolean, byokKey?: string): void;
  buildPrompt(contextSummary: string, userQuestion: string): string;
  requestAssist(contextSummary: string, userQuestion: string): Promise<AiAssistPromptResult>;
}

export interface AdapterBundle {
  readonly buildTarget: BuildTarget;
  readonly mosId: string;
  readonly storage: StorageAdapter;
  /** The target's assets adapter, or null where the target carries
   * none: on the hosted target payloads ride the store's carriage
   * seam and no bundle assets surface stands (RP-338). */
  readonly assets: AssetsAdapter | null;
  readonly syncAuth: SyncAuthAdapter;
  readonly aiAssist: AiAssistAdapter;
}
