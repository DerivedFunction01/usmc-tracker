/** Pack I/O adapter over fflate. A pack is a zip with a JSON
 * manifest at its root. Reading is by file picker only: the
 * caller hands this adapter the picked file's bytes. Writing
 * produces the bytes behind a browser download. Declared
 * dependency: fflate (zip read/write, inlined at build). */
import { unzipSync, zipSync, strToU8, strFromU8 } from "fflate";

export type PackFiles = Record<string, Uint8Array>;

export function readPack(bytes: Uint8Array): PackFiles {
  return unzipSync(bytes);
}

export function readManifest<T>(files: PackFiles, name: string): T {
  const raw = files[name];
  if (!raw) throw new Error(`pack carries no ${name}`);
  return JSON.parse(strFromU8(raw)) as T;
}

export interface RecordsManifest {
  pack_kind: "records";
  pack_id: string;
  parent_pack_id: string | null;
  lineage: string[];
  exporter: string;
  exported_at: string;
  population: string;
  db_file: string;
  db_sha256: string;
  db_bytes: number;
  counts: Record<string, number>;
  served_as_of: string;
  served_derivations: string[];
}

/** The population's name in the pack's own terms, the pairing
 * the tree's registers themselves use (EAF; Motor Transport).
 * The manifest serves the slug; this is its one label home.
 * A population the pairing does not name serves its slug
 * as-is. The shell's identity line is served from this
 * (home-defect register, the identity line). */
export function populationDisplayName(population: string): string {
  if (population === "eaf") return "EAF";
  if (population === "motor-transport") return "Motor Transport";
  return population;
}

export interface AssetManifestEntry {
  id: string;
  storage_key: string;
  sha256: string;
  byte_size: number;
  kind: string;
  rendition_of: string | null;
}

export interface AssetManifest {
  pack_kind: "assets" | "assets-delta";
  pack_id?: string;
  population?: string;
  exporter?: string;
  exported_at?: string;
  carried: AssetManifestEntry[];
  not_carried_in_package: { id: string; sha256: string; storage_key: string; byte_size: number }[];
  base_records_pack?: string;
}

export function writeRecordsPack(dbBytes: Uint8Array, manifest: RecordsManifest): Uint8Array {
  return zipSync(
    {
      "tracker.db": [dbBytes, { level: 9 }],
      "records-manifest.json": strToU8(JSON.stringify(manifest, null, 1)),
    },
    { level: 9 }
  );
}

export function writeAssetPack(
  payloads: { storage_key: string; bytes: Uint8Array }[],
  manifest: AssetManifest
): Uint8Array {
  const files: Record<string, [Uint8Array, { level: 0 }]> = {};
  for (const p of payloads) files[`assets/${p.storage_key}`] = [p.bytes, { level: 0 }];
  return zipSync(
    { ...files, "assets-manifest.json": strToU8(JSON.stringify(manifest, null, 1)) },
    { level: 0 }
  );
}

export function download(bytes: Uint8Array, filename: string): void {
  const blob = new Blob([bytes as BlobPart], { type: "application/zip" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}
