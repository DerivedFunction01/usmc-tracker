import type { AiAssistAdapter, AiAssistPromptResult } from "../types";
import type { HostedWebConfig } from "./config";

export class HostedByokAiAssistAdapter implements AiAssistAdapter {
  readonly kind = "hosted-web" as const;
  readonly mosId: string;
  readonly enabledByDefault = false as const;
  private readonly apiBaseUrl: string;
  private enabled = false;
  private byokKey: string | null = null;

  constructor(config: HostedWebConfig) {
    this.mosId = config.mosId;
    this.apiBaseUrl = config.apiBaseUrl;
  }

  isEnabled(): boolean {
    return this.enabled && Boolean(this.byokKey);
  }

  setEnabled(enabled: boolean, byokKey?: string): void {
    this.enabled = enabled;
    if (byokKey !== undefined) {
      this.byokKey = byokKey.trim() || null;
    }
  }

  buildPrompt(contextSummary: string, userQuestion: string): string {
    return [
      `[Inventory Tracker BYOK Review - MOS: ${this.mosId || "UNSET"}]`,
      contextSummary.trim(),
      "",
      userQuestion.trim(),
    ].join("\n");
  }

  async requestAssist(contextSummary: string, userQuestion: string): Promise<AiAssistPromptResult> {
    const promptText = this.buildPrompt(contextSummary, userQuestion);
    if (!this.isEnabled() || !this.byokKey) {
      return {
        mode: "byok-proxy",
        enabled: false,
        promptText,
        message: "BYOK AI proxy is disabled by default. Enable and supply a key to call proxy.",
      };
    }
    const res = await fetch(`${this.apiBaseUrl}/ai`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-BYOK-Key": this.byokKey,
        "X-MOS-ID": this.mosId,
      },
      body: JSON.stringify({ mos_id: this.mosId, prompt: promptText }),
    });
    if (res.status === 503) {
      return {
        mode: "byok-proxy",
        enabled: false,
        promptText,
        message: "Server BYOK AI proxy disabled (ENABLE_BYOK_AI!=true).",
      };
    }
    if (!res.ok) {
      return {
        mode: "byok-proxy",
        enabled: true,
        promptText,
        message: `HTTP ${res.status} from BYOK AI proxy.`,
      };
    }
    const body = (await res.json()) as { response?: string };
    return {
      mode: "byok-proxy",
      enabled: true,
      promptText,
      responseText: body.response ?? "",
      message: "BYOK proxy response received.",
    };
  }
}
