/** Headless port for reading and optionally SHA-256-verifying a client-picked .zip archive.
 * Keeps views/themes isolated from direct `core/packio` and `core/hash` imports (G1 boundary).
 */
import { sha256Hex, subtleAvailable } from "../../hash";
import { readPack, type PackFiles } from "../../packio";

export { isPackManifestEntryName, parsePackManifest } from "../../packio";
export {
  parseSpatialZipManifest,
  verifySpatialZipIntake,
  type SpatialZipIntakeResult,
} from "../../domain/intake/spatialZipIntake";
import {
  parseSpatialZipManifest,
  verifySpatialZipIntake,
  type SpatialZipEntry,
  type SpatialZipIntakeResult,
} from "../../domain/intake/spatialZipIntake";

/** IO-11: a spatial-assets zip may carry a spatial-manifest.json with
 * per-entry hashes. When it does, the intake verifies every entry
 * against the manifest and refuses whole on any mismatch. When it
 * does not, this returns null and the standing pack reading applies. */
export async function verifySpatialZipManifest(
  files: PackFiles,
): Promise<SpatialZipIntakeResult | null> {
  const manifestName = Object.keys(files).find(
    (name) => name.split("/").pop()?.toLowerCase() === "spatial-manifest.json",
  );
  if (!manifestName) return null;
  const manifest = parseSpatialZipManifest(new TextDecoder("utf-8").decode(files[manifestName]));
  const actual: SpatialZipEntry[] = [];
  for (const name of Object.keys(files)) {
    if (name === manifestName || name.endsWith("/")) continue;
    actual.push({ path: name, sha256: await sha256Hex(files[name]) });
  }
  return verifySpatialZipIntake(manifest, actual);
}

export interface VerifiedZipPack {
  files: PackFiles;
  sha256: string | null;
  integrityTag: string;
}

export async function readAndHashZip(rawBytes: Uint8Array): Promise<VerifiedZipPack> {
  let sha256: string | null = null;
  let integrityTag: string;
  if (subtleAvailable()) {
    try {
      sha256 = await sha256Hex(rawBytes);
      integrityTag = `sha256:${sha256.slice(0, 12)}`;
    } catch {
      integrityTag = "sha256 unavailable";
    }
  } else {
    integrityTag = "entry-count only (crypto.subtle unavailable)";
  }
  return {
    files: readPack(rawBytes),
    sha256,
    integrityTag,
  };
}
