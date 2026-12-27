/** Spatial asset zip intake in the viewer (IO-11).
 *
 * The viewer's zip intake stands under the same discipline as asset
 * packs: the zip is unpacked against a manifest with per-entry
 * hashes, and refused on mismatch. A zip with no manifest, a manifest
 * entry missing from the zip, a zip entry the manifest does not name,
 * or any entry whose hash differs from the manifest refuses the whole
 * intake: nothing is partially loaded.
 */

export interface SpatialZipEntry {
  path: string;
  /** SHA-256 of the entry's bytes, hex, as computed by the caller. */
  sha256: string;
}

export interface SpatialZipManifest {
  entries: SpatialZipEntry[];
}

export interface SpatialZipIntakeResult {
  accepted: boolean;
  refusalReason: string;
  /** Entry paths in manifest order, standing only when accepted. */
  entryPaths: string[];
}

export function parseSpatialZipManifest(text: string): SpatialZipManifest | null {
  try {
    const parsed = JSON.parse(text) as unknown;
    if (!parsed || typeof parsed !== "object") return null;
    const entries = (parsed as { entries?: unknown }).entries;
    if (!Array.isArray(entries)) return null;
    const out: SpatialZipEntry[] = [];
    for (const e of entries) {
      if (!e || typeof e !== "object") return null;
      const path = (e as { path?: unknown }).path;
      const sha256 = (e as { sha256?: unknown }).sha256;
      if (typeof path !== "string" || typeof sha256 !== "string") return null;
      out.push({ path, sha256: sha256.toLowerCase() });
    }
    return { entries: out };
  } catch {
    return null;
  }
}

export function verifySpatialZipIntake(
  manifest: SpatialZipManifest | null,
  actualEntries: SpatialZipEntry[],
): SpatialZipIntakeResult {
  const refused = (refusalReason: string): SpatialZipIntakeResult => ({
    accepted: false,
    refusalReason,
    entryPaths: [],
  });
  if (!manifest) return refused("Zip carries no readable manifest");
  if (manifest.entries.length === 0) return refused("Manifest names no entries");
  const actual = new Map(actualEntries.map((e) => [e.path, e.sha256.toLowerCase()]));
  for (const entry of manifest.entries) {
    const actualHash = actual.get(entry.path);
    if (actualHash === undefined) return refused(`Manifest entry missing from the zip: ${entry.path}`);
    if (actualHash !== entry.sha256.toLowerCase()) {
      return refused(`Entry hash does not match the manifest: ${entry.path}`);
    }
  }
  const named = new Set(manifest.entries.map((e) => e.path));
  for (const e of actualEntries) {
    if (!named.has(e.path)) return refused(`Zip entry is not named in the manifest: ${e.path}`);
  }
  return { accepted: true, refusalReason: "", entryPaths: manifest.entries.map((e) => e.path) };
}
