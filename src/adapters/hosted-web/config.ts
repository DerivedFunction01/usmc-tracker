export type HostedPackId = "eaf" | "motor-t";

export interface HostedWebConfig {
  apiBaseUrl: string;
  assetsBaseUrl: string;
  packId: HostedPackId;
  mosId: string;
}

export function resolveHostedConfig(overrides?: Partial<HostedWebConfig>): HostedWebConfig {
  const apiBaseUrl = (overrides?.apiBaseUrl ?? __API_BASE_URL__ ?? "/api").replace(/\/+$/, "");
  let urlPack: HostedPackId | undefined;
  if (typeof window !== "undefined") {
    const qp = (new URLSearchParams(window.location.search).get("pack") || "").toLowerCase();
    if (qp === "eaf" || qp === "motor-t") urlPack = qp;
  }
  const packId: HostedPackId = overrides?.packId ?? urlPack ?? "motor-t";
  const assetsBaseUrl = (overrides?.assetsBaseUrl ?? `/packs/${packId}`).replace(/\/+$/, "");
  return {
    apiBaseUrl,
    assetsBaseUrl,
    packId,
    mosId: overrides?.mosId ?? (packId === "motor-t" ? "MOTOR-T" : "EAF"),
  };
}
