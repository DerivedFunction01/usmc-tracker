export interface HostedWebConfig {
  apiBaseUrl: string;
  assetsBaseUrl: string;
  mosId: string;
}

export function resolveHostedConfig(overrides?: Partial<HostedWebConfig>): HostedWebConfig {
  const apiBaseUrl = (overrides?.apiBaseUrl ?? __API_BASE_URL__ ?? "/api").replace(/\/+$/, "");
  const assetsBaseUrl = (overrides?.assetsBaseUrl ?? `${apiBaseUrl}/assets`).replace(/\/+$/, "");
  return {
    apiBaseUrl,
    assetsBaseUrl,
    mosId: overrides?.mosId ?? "EAF",
  };
}
