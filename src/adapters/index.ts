import { createHostedWebAdapters } from "./hosted-web/index";
import { createOfflineFileAdapters } from "./offline-file/index";
import type { AdapterBundle, BuildTarget } from "./types";

export type {
  AdapterBundle,
  AiAssistAdapter,
  AiAssistPromptResult,
  AssetManifest,
  AssetsAdapter,
  BuildTarget,
  StagingDiffEntry,
  StagingDiffEnvelope,
  StateSnapshotEnvelope,
  StorageAdapter,
  StorageSaveResult,
  SyncAuthAdapter,
  SyncResult,
} from "./types";

export const ACTIVE_BUILD_TARGET: BuildTarget =
  __BUILD_TARGET__ === "hosted-web" ? "hosted-web" : "offline-file";

export function createAdapters(mosId = "EAF"): AdapterBundle {
  if (__BUILD_TARGET__ === "hosted-web") {
    return createHostedWebAdapters({ mosId });
  }
  return createOfflineFileAdapters(mosId);
}
