import type { AssetManifest as PackAssetManifest } from "../../core/packio";
import type { AssetManifest, AssetsAdapter } from "../types";
import type { HostedWebConfig } from "./config";

export class HostedHttpAssetsAdapter implements AssetsAdapter {
  readonly kind = "hosted-web" as const;
  readonly mosId: string;
  private ver = "assets-pack-clean";
  private readonly assetsBaseUrl: string;
  private manifestPaths: string[] = [];

  constructor(config: HostedWebConfig) {
    this.mosId = config.mosId;
    this.assetsBaseUrl = config.assetsBaseUrl;
  }

  get assetsVer(): string {
    return this.ver;
  }

  private urlFor(assetPath: string): string {
    const clean = assetPath.replace(/\\/g, "/").replace(/^\.?\//, "");
    return `${this.assetsBaseUrl}/${clean}`;
  }

  async fetchManifest(): Promise<AssetManifest> {
    const res = await fetch(this.urlFor("pack-manifest.json"), { method: "GET" });
    if (!res.ok) throw new Error(`HTTP ${res.status} loading asset manifest`);
    const parsed = (await res.json()) as PackAssetManifest & { paths?: string[] };
    if (typeof parsed.assets_ver === "string") this.ver = parsed.assets_ver;
    this.manifestPaths = Array.isArray(parsed.paths) ? [...parsed.paths].sort() : [];
    return {
      assetsVer: this.ver,
      entryCount: this.manifestPaths.length,
      paths: this.manifestPaths,
    };
  }

  async has(assetPath: string): Promise<boolean> {
    const clean = assetPath.replace(/\\/g, "/").replace(/^\.?\//, "");
    if (this.manifestPaths.includes(clean)) return true;
    const res = await fetch(this.urlFor(clean), { method: "HEAD" });
    return res.ok;
  }

  async getBytes(assetPath: string): Promise<Uint8Array | null> {
    const res = await fetch(this.urlFor(assetPath), { method: "GET" });
    if (!res.ok) return null;
    const buf = await res.arrayBuffer();
    return new Uint8Array(buf);
  }

  async getText(assetPath: string): Promise<string | null> {
    const res = await fetch(this.urlFor(assetPath), { method: "GET" });
    if (!res.ok) return null;
    return res.text();
  }

  async listPaths(): Promise<string[]> {
    if (this.manifestPaths.length === 0) {
      try {
        await this.fetchManifest();
      } catch {
        return [];
      }
    }
    return [...this.manifestPaths];
  }
}
