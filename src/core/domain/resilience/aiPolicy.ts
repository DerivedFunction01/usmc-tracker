/**
 * EAFG-009: zero-AI default and provider-agnostic AI policy. The
 * standing policy has AI off and no provider named. Enabling AI
 * is an explicit act carrying a provider described only by the
 * agnostic shape (endpoint, model, credential reference), never
 * a vendor name baked into the policy, so any conforming
 * provider stands behind the same policy form and removing the
 * configuration returns the app to the zero-AI default entire.
 */
export interface AiProviderConfig {
  readonly endpoint: string;
  readonly model: string;
  readonly credentialRef: string;
}

export interface AiPolicy {
  readonly aiEnabled: boolean;
  readonly provider: AiProviderConfig | null;
}

export const ZERO_AI_POLICY: AiPolicy = { aiEnabled: false, provider: null };

export function resolveAiPolicy(input: {
  readonly aiEnabled?: boolean;
  readonly provider?: AiProviderConfig | null;
}): AiPolicy {
  if (!input.aiEnabled) return { ...ZERO_AI_POLICY };
  const provider = input.provider ?? null;
  if (
    !provider ||
    !provider.endpoint.trim() ||
    !provider.model.trim() ||
    !provider.credentialRef.trim()
  ) {
    throw new Error(
      "AI policy validation failed: enabling AI requires a provider endpoint, model, and credential reference.",
    );
  }
  if (!provider.endpoint.startsWith("https://")) {
    throw new Error("AI policy validation failed: the provider endpoint must be an https URL.");
  }
  return { aiEnabled: true, provider: { ...provider } };
}
