/** Headless port for reading and optionally SHA-256-verifying a client-picked .zip archive.
 * Keeps views/themes isolated from direct `core/packio` and `core/hash` imports (G1 boundary).
 */
import { sha256Hex, subtleAvailable } from "../../hash";
import { readPack, type PackFiles } from "../../packio";

export { isPackManifestEntryName, parsePackManifest } from "../../packio";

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
