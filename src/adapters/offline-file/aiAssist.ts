import type { AiAssistAdapter, AiAssistPromptResult } from "../types";

export class OfflinePromptAiAssistAdapter implements AiAssistAdapter {
  readonly kind = "offline-file" as const;
  readonly mosId: string;
  readonly enabledByDefault = false as const;
  private enabled = false;

  constructor(mosId = "") {
    this.mosId = mosId;
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  buildPrompt(contextSummary: string, userQuestion: string): string {
    return [
      `[Inventory Tracker External Review Prompt - MOS: ${this.mosId || "UNSET"}]`,
      "Use only the attached exported snapshot/refpack data. Do not invent asset IDs or dates.",
      "",
      "Context:",
      contextSummary.trim(),
      "",
      "Question:",
      userQuestion.trim(),
    ].join("\n");
  }

  async requestAssist(contextSummary: string, userQuestion: string): Promise<AiAssistPromptResult> {
    const promptText = this.buildPrompt(contextSummary, userQuestion);
    return {
      mode: "copy-external-prompt",
      enabled: this.enabled,
      promptText,
      message: "Copy this prompt into an approved external chat session (zero in-app network calls).",
    };
  }
}
