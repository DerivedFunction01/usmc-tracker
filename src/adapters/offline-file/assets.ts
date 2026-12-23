import { unzipSync } from "fflate";
import type { AssetManifest, AssetsAdapter } from "../types";

export class OfflineZipAssetsAdapter implements AssetsAdapter {
  readonly kind = "offline-file" as const;
  readonly mosId: string;
  private ver = "assets-pack-clean";
  private readonly entries = new Map<string, Uint8Array>();

  constructor(mosId = "") {
    this.mosId = mosId;
  }

  get assetsVer(): string {
    return this.ver;
  }

  private normalize(path: string): string {
    return path.replace(/\\/g, "/").replace(/^\.?\//, "");
  }

  async loadZip(bytes: Uint8Array): Promise<AssetManifest> {
    const unpacked = unzipSync(bytes);
    this.entries.clear();
    const paths: string[] = [];
    for (const [rawPath, data] of Object.entries(unpacked)) {
      if (rawPath.endsWith("/")) continue;
      const norm = this.normalize(rawPath);
      this.entries.set(norm, data);
      paths.push(norm);
    }
    paths.sort();
    const manifestBytes = this.entries.get("pack-manifest.json") ?? this.entries.get("manifest.json");
    if (manifestBytes) {
      try {
        const parsed = JSON.parse(new TextDecoder().decode(manifestBytes)) as { assets_ver?: string };
        if (typeof parsed.assets_ver === "string" && parsed.assets_ver.length > 0) {
          this.ver = parsed.assets_ver;
        }
      } catch {
        // Keep default version label if manifest JSON is non-standard.
      }
    }
    return { assetsVer: this.ver, entryCount: paths.length, paths };
  }

  async has(assetPath: string): Promise<boolean> {
    return this.entries.has(this.normalize(assetPath));
  }

  async getBytes(assetPath: string): Promise<Uint8Array | null> {
    return this.entries.get(this.normalize(assetPath)) ?? null;
  }

  async getText(assetPath: string): Promise<string | null> {
    const bytes = await this.getBytes(assetPath);
    return bytes ? new TextDecoder().decode(bytes) : null;
  }

  async listPaths(): Promise<string[]> {
    return [...this.entries.keys()].sort();
  }
}
