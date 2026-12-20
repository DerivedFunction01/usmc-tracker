import type { AdapterBundle } from "../types";
import { HostedByokAiAssistAdapter } from "./aiAssist";
import { HostedHttpAssetsAdapter } from "./assets";
import { type HostedWebConfig, resolveHostedConfig } from "./config";
import { HostedWebStorageAdapter } from "./storage";
import { HostedHttpSyncAuthAdapter } from "./syncAuth";

export function createHostedWebAdapters(overrides?: Partial<HostedWebConfig>): AdapterBundle {
  const cfg = resolveHostedConfig(overrides);
  const storage = new HostedWebStorageAdapter(cfg);
  return {
    buildTarget: "hosted-web",
    mosId: cfg.mosId,
    storage,
    assets: new HostedHttpAssetsAdapter(cfg),
    syncAuth: new HostedHttpSyncAuthAdapter(cfg.mosId, storage),
    aiAssist: new HostedByokAiAssistAdapter(cfg),
  };
}
