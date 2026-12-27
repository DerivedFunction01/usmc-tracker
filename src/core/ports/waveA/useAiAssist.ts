/** Headless port for the AI assist seam (CP-33): the consuming
 * surface reads the served standing and toggles enablement
 * through this port alone. Zero-AI by default (EAFG-009): the
 * adapter stands disabled until the operator enables it here. */
import { useCallback, useState } from "react";
import { store } from "../../instance";
import {
  aiAssistStanding, type AiAssistStanding,
} from "../../domain/persistence";
import { getWaveABundle } from "./waveABundle";

export interface AiAssistPort {
  standing: AiAssistStanding;
  setEnabled: (enabled: boolean) => void;
}

export function useAiAssist(): AiAssistPort {
  const [, setTick] = useState(0);
  const bundle = getWaveABundle(store.manifest?.pack_id ?? "");
  const standing = aiAssistStanding({
    enabled: bundle.aiAssist.isEnabled(),
    mode: bundle.buildTarget === "hosted-web" ? "byok-proxy" : "copy-external-prompt",
  });
  const setEnabled = useCallback(
    (enabled: boolean) => {
      bundle.aiAssist.setEnabled(enabled);
      setTick((t) => t + 1);
    },
    [bundle],
  );
  return { standing, setEnabled };
}
