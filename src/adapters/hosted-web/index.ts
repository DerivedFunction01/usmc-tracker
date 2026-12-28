import type { AdapterBundle } from "../types";
import { HostedByokAiAssistAdapter } from "./aiAssist";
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
    // No hosted assets adapter stands: the hosted face's payloads
    // ride the carriage seam in the store, and no consumer calls a
    // bundle assets surface on this target (RP-338).
    assets: null,
    syncAuth: new HostedHttpSyncAuthAdapter(cfg.mosId, storage),
    aiAssist: new HostedByokAiAssistAdapter(cfg),
  };
}
