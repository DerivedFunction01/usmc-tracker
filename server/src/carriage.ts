import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { strFromU8, unzipSync } from "fflate";
import { readCarriageBlobBaseUrl, readCarriagePackIds } from "./packEnv";
import { getPackDirPath, getPackSummaryIfExists } from "./packRegistry";

/** The per-pack carriage index (payload carriage design D-2,
 * act M1): for each payload the pack's asset manifest carries,
 * and each archive member standing beside the carried set, its
 * storage key, its sha256, and its object URL in the content-
 * addressed form (D-1: packs/<pack-id>/<2-hex>/<sha256>.<ext>),
 * absolute against the payload object store's public base from
 * the M7 cutover (the M2 static bridge's same-origin form is
 * retired for the published packs).
 * The index is a derivation from the manifests' declarations,
 * never a second record: it is derived here at read time from
 * the pack's asset pack and cached for the process, and act M3
 * restates the same derivation at publication time.
 *
 * Scope is the deployment's own ruling (adoption refinement 1),
 * read from CARRIAGE_PACK_IDS in packEnv's form: a pack outside
 * the scope has no carriage index, and its payloads stand by
 * the import act alone. A payload an in-scope pack's archive
 * carries is in that pack's index whatever tree its bytes also
 * stand in; a payload only an out-of-scope pack carries is not
 * published here.
 *
 * The asset manifest's entry shape is restated here in the
 * server's projection form, as packRegistry restates the pack
 * manifest: the server keeps its process boundary and cannot
 * import the client module (src/core/packio.ts). */

export interface CarriageIndexEntry {
  url: string;
  sha256: string;
  byte_size: number;
  kind: string;
}

export interface CarriageIndex {
  schema: "pack-carriage-index-v1";
  pack_id: string;
  assets_ver: string;
  entries: Record<string, CarriageIndexEntry>;
}

interface AssetManifestEntryProjection {
  storage_key: string;
  sha256: string;
  byte_size: number;
  kind: string;
}

const ASSET_MANIFEST_NAMES = ["pack-manifest.json", "assets-manifest.json"] as const;

function objectUrlFor(packId: string, sha256: string, storageKey: string): string {
  const dot = storageKey.lastIndexOf(".");
  const rawExt = dot >= 0 ? storageKey.slice(dot + 1).toLowerCase() : "";
  const ext = /^[a-z0-9]{1,8}$/.test(rawExt) ? `.${rawExt}` : "";
  return `${readCarriageBlobBaseUrl()}/packs/${packId}/${sha256.slice(0, 2)}/${sha256}${ext}`;
}

function projectCarried(raw: unknown): AssetManifestEntryProjection[] {
  if (typeof raw !== "object" || raw === null || Array.isArray(raw)) return [];
  const carried = (raw as Record<string, unknown>).carried;
  if (!Array.isArray(carried)) return [];
  const out: AssetManifestEntryProjection[] = [];
  for (const entry of carried) {
    if (typeof entry !== "object" || entry === null || Array.isArray(entry)) continue;
    const record = entry as Record<string, unknown>;
    if (
      typeof record.storage_key !== "string" ||
      typeof record.sha256 !== "string" ||
      typeof record.byte_size !== "number"
    ) {
      continue;
    }
    out.push({
      storage_key: record.storage_key,
      sha256: record.sha256,
      byte_size: record.byte_size,
      kind: typeof record.kind === "string" ? record.kind : "",
    });
  }
  return out;
}

const cachedIndexes = new Map<string, CarriageIndex>();

function deriveCarriageIndex(packId: string, dirPath: string): CarriageIndex {
  const summary = getPackSummaryIfExists(packId);
  const index: CarriageIndex = {
    schema: "pack-carriage-index-v1",
    pack_id: packId,
    assets_ver: summary?.assets_ver ?? "",
    entries: {},
  };
  const zipPath = join(dirPath, `asset-pack-${packId}.zip`);
  if (!existsSync(zipPath)) return index;
  const zipBytes = new Uint8Array(readFileSync(zipPath));

  // First pass reads the archive's own manifest only: the
  // carried set with its declared hashes, no payload inflated.
  const manifestFiles = unzipSync(zipBytes, {
    filter: (file) => (ASSET_MANIFEST_NAMES as readonly string[]).includes(file.name),
  });
  const manifestRaw =
    manifestFiles[ASSET_MANIFEST_NAMES[0]] ?? manifestFiles[ASSET_MANIFEST_NAMES[1]];
  if (!manifestRaw) return index;
  const carried = projectCarried(JSON.parse(strFromU8(manifestRaw)));
  const carriedKeys = new Set<string>();
  for (const entry of carried) {
    carriedKeys.add(entry.storage_key);
    index.entries[entry.storage_key] = {
      url: objectUrlFor(packId, entry.sha256, entry.storage_key),
      sha256: entry.sha256,
      byte_size: entry.byte_size,
      kind: entry.kind,
    };
  }

  // Second pass reads the archive members standing beside the
  // carried set: referenced payloads the manifest's carried list
  // does not name (the content-addressed raster members). Their
  // hashes are computed from their bytes; no other member is
  // inflated.
  const members = unzipSync(zipBytes, {
    filter: (file) =>
      file.name.startsWith("assets/") &&
      !carriedKeys.has(file.name.slice("assets/".length)),
  });
  for (const [name, bytes] of Object.entries(members)) {
    const key = name.slice("assets/".length);
    if (!key || index.entries[key]) continue;
    const sha256 = createHash("sha256").update(bytes).digest("hex");
    const dot = key.lastIndexOf(".");
    index.entries[key] = {
      url: objectUrlFor(packId, sha256, key),
      sha256,
      byte_size: bytes.length,
      kind: dot >= 0 ? key.slice(dot + 1).toLowerCase() : "",
    };
  }
  return index;
}

/** The pack's carriage index, or null where the pack stands
 * outside the deployment's carriage scope (or is not a
 * discovered pack): absence is the scope ruling's own answer,
 * and the caller states it as such. */
export function getCarriageIndex(packId: string): CarriageIndex | null {
  const scope = readCarriagePackIds();
  if (!scope.includes(packId)) return null;
  const cached = cachedIndexes.get(packId);
  if (cached) return cached;
  const dirPath = getPackDirPath(packId);
  if (!dirPath) return null;
  const index = deriveCarriageIndex(packId, dirPath);
  cachedIndexes.set(packId, index);
  return index;
}
