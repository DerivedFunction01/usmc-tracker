import type { AdapterBundle } from "../types";
import { OfflinePromptAiAssistAdapter } from "./aiAssist";
import { OfflineZipAssetsAdapter } from "./assets";
import { OfflineFileStorageAdapter } from "./storage";
import { OfflineManualSyncAdapter } from "./syncAuth";

export function createOfflineFileAdapters(mosId = "EAF"): AdapterBundle {
  return {
    buildTarget: "offline-file",
    mosId,
    storage: new OfflineFileStorageAdapter(mosId),
    assets: new OfflineZipAssetsAdapter(mosId),
    syncAuth: new OfflineManualSyncAdapter(mosId),
    aiAssist: new OfflinePromptAiAssistAdapter(mosId),
  };
}
