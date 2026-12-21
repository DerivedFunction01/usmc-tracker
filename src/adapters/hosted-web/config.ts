export type HostedPackId = "eaf" | "motor-t";

export interface HostedWebConfig {
  apiBaseUrl: string;
  assetsBaseUrl: string;
  packId: HostedPackId;
  mosId: string;
}

export function resolveHostedConfig(overrides?: Partial<HostedWebConfig>): HostedWebConfig {
  const apiBaseUrl = (overrides?.apiBaseUrl ?? __API_BASE_URL__ ?? "/api").replace(/\/+$/, "");
  const packId: HostedPackId = overrides?.packId ?? "motor-t";
  const assetsBaseUrl = (overrides?.assetsBaseUrl ?? `/packs/${packId}`).replace(/\/+$/, "");
  return {
    apiBaseUrl,
    assetsBaseUrl,
    packId,
    mosId: overrides?.mosId ?? (packId === "motor-t" ? "MOTOR-T" : "EAF"),
  };
}
