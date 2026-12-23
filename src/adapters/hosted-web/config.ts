export type HostedPackId = string;

export interface HostedWebConfig {
  apiBaseUrl: string;
  assetsBaseUrl: string;
  packId: HostedPackId;
  mosId: string;
}

export function resolveHostedConfig(overrides?: Partial<HostedWebConfig>): HostedWebConfig {
  const apiBaseUrl = (overrides?.apiBaseUrl ?? __API_BASE_URL__ ?? "/api").replace(/\/+$/, "");
  const registry = typeof __PACK_REGISTRY__ !== "undefined" && Array.isArray(__PACK_REGISTRY__) ? __PACK_REGISTRY__ : [];
  const defaultEntry = registry.find((p) => p.pack_id === overrides?.packId) ?? registry[0];
  const packId: HostedPackId = overrides?.packId ?? defaultEntry?.pack_id ?? "";
  const matched = registry.find((p) => p.pack_id === packId);
  const assetsBaseUrl = (overrides?.assetsBaseUrl ?? (packId ? `/packs/${packId}` : "/packs")).replace(/\/+$/, "");
  return {
    apiBaseUrl,
    assetsBaseUrl,
    packId,
    mosId: overrides?.mosId ?? matched?.mos_id ?? (packId ? packId.toUpperCase() : "UNSET"),
  };
}
