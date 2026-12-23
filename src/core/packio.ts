/* Pack I/O adapter over fflate. A pack is a zip with a JSON */
import { unzipSync, zipSync, strToU8, strFromU8 } from "fflate";
import { downloadBlob } from "./utils/download";

export type PackFiles = Record<string, Uint8Array>;

export function readPack(bytes: Uint8Array): PackFiles {
  if (bytes.length > 0 && (bytes[0] === 0x7b || bytes[0] === 0x5b)) {
    throw new Error(
      "Upload refused: raw JSON file detected. Expected a .zip pack containing pack-manifest.json and tracker.db."
    );
  }
  try {
    return unzipSync(bytes);
  } catch {
    throw new Error(
      "Upload refused: file is not a valid .zip pack archive. Export a pack .zip from this workspace or select a valid .zip bundle."
    );
  }
}

export function readManifest<T>(files: PackFiles, name: string, fallbackName?: string): T {
  const raw = files[name] ?? (fallbackName ? files[fallbackName] : undefined);
  if (!raw) {
    const expected = fallbackName ? `${name} (or legacy ${fallbackName})` : name;
    throw new Error(`pack carries no ${expected}`);
  }
  try {
    return JSON.parse(strFromU8(raw)) as T;
  } catch {
    throw new Error(`pack manifest ${name} is not valid JSON`);
  }
}

export interface RecordsManifest {
  pack_kind: "records";
  pack_id: string;
  parent_pack_id: string | null;
  lineage: string[];
  exporter: string;
  exported_at: string;
  population: string;
  display_name?: string;
  db_file: string;
  db_sha256: string;
  db_bytes: number;
  counts: Record<string, number>;
  served_as_of: string;
  served_derivations: string[];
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
      "pack-manifest.json": strToU8(JSON.stringify({ ...manifest, schema_name: "pack-manifest" }, null, 1)),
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
    { ...files, "pack-manifest.json": strToU8(JSON.stringify({ ...manifest, schema_name: "pack-manifest" }, null, 1)) },
    { level: 0 }
  );
}

export function download(bytes: Uint8Array, filename: string): void {
  downloadBlob(bytes, filename, "application/zip");
}
