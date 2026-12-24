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

/** The pack manifest's file names, stated once. The dual read of the
 * legacy name is one declared exception, named here and in the server
 * reader (server/src/packRegistry.ts): it retires when the pack-asset
 * contract's per-pack cure drops the duplicate root manifest.json
 * files (contract sections 2 and 10), leaving the pack manifest as
 * the pack's single record. */
export const PACK_MANIFEST_NAME = "pack-manifest.json";
export const LEGACY_PACK_MANIFEST_NAME = "manifest.json";

/** True where a zip entry path names a pack manifest, at the archive
 * root or under a folder: the one recognition form for manifest
 * entries, consumed by the zip hydrator instead of a filename sniff. */
export function isPackManifestEntryName(path: string): boolean {
  const base = path.slice(path.lastIndexOf("/") + 1).toLowerCase();
  return base === PACK_MANIFEST_NAME || base === LEGACY_PACK_MANIFEST_NAME;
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
  assets_ver?: string;
  carried: AssetManifestEntry[];
  not_carried_in_package: { id: string; sha256: string; storage_key: string; byte_size: number }[];
  base_records_pack?: string;
}

/** The pack manifest schema of record (pack-asset contract section
 * 6.1, schema mos-pack-manifest-v1): the core field set every pack
 * manifest carries, plus the single extensions home for pack-specific
 * content. Every manifest reader consumes this schema: the client
 * through parsePackManifest below, the offline adapter and the zip
 * hydrator through this module's readers, and the server reader
 * through its restated projection of the same field set, pinned by
 * tools/test-manifest-parity.mjs. A consumer reads a core field from
 * here or pack-specific content from extensions, never a top-level
 * field outside this set. */
export const PACK_MANIFEST_SCHEMA = "mos-pack-manifest-v1";

export interface PackManifestFileEntry {
  path: string;
  bytes: number;
  sha256: string;
}

export interface PackManifestCapabilities {
  bom_hierarchy?: boolean;
  media_assets?: boolean;
  spatial_models?: boolean;
  triage_holds?: boolean;
  work_packages?: boolean;
}

export interface PackManifestCounts {
  assets?: number;
  assemblies?: number;
  parts?: number;
  manuals?: number;
  figures?: number;
  callouts?: number;
}

export interface PackManifest {
  schema: string;
  schema_name?: string;
  pack_id: string;
  mos_id?: string;
  display_name?: string;
  short_label?: string;
  pack_namespace?: string;
  register_ver?: string;
  labeling_ver?: string;
  assets_ver?: string;
  dimensional_claim?: boolean;
  basis?: string;
  mounts?: string[];
  capabilities?: PackManifestCapabilities;
  counts?: PackManifestCounts;
  files?: PackManifestFileEntry[];
  source_manuals?: unknown[];
  created_at?: string;
  extensions: Record<string, unknown>;
}

export const PACK_MANIFEST_CORE_FIELDS: readonly string[] = [
  "schema",
  "schema_name",
  "pack_id",
  "mos_id",
  "display_name",
  "short_label",
  "pack_namespace",
  "register_ver",
  "labeling_ver",
  "assets_ver",
  "dimensional_claim",
  "basis",
  "mounts",
  "capabilities",
  "counts",
  "files",
  "source_manuals",
  "created_at",
  "extensions",
];

/** Project a raw pack manifest record onto the schema of record:
 * core fields stand as declared; every other top-level field folds
 * into extensions, where a key the record already declares under
 * extensions wins over the folded top-level copy. Throws where the
 * record is not an object or names another schema. */
export function parsePackManifest(raw: unknown): PackManifest {
  if (typeof raw !== "object" || raw === null || Array.isArray(raw)) {
    throw new Error("pack manifest is not a JSON object");
  }
  const record = raw as Record<string, unknown>;
  if (record.schema !== PACK_MANIFEST_SCHEMA) {
    throw new Error(`pack manifest schema is not ${PACK_MANIFEST_SCHEMA}`);
  }
  if (typeof record.pack_id !== "string" || record.pack_id.length === 0) {
    throw new Error("pack manifest carries no pack_id");
  }
  const core = new Set(PACK_MANIFEST_CORE_FIELDS);
  const extensions: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(record)) {
    if (!core.has(key)) extensions[key] = value;
  }
  const declared = record.extensions;
  if (typeof declared === "object" && declared !== null && !Array.isArray(declared)) {
    Object.assign(extensions, declared as Record<string, unknown>);
  }
  const manifest: PackManifest = { schema: PACK_MANIFEST_SCHEMA, pack_id: record.pack_id, extensions };
  for (const key of PACK_MANIFEST_CORE_FIELDS) {
    if (key === "schema" || key === "pack_id" || key === "extensions") continue;
    const value = record[key];
    if (value !== undefined) {
      (manifest as unknown as Record<string, unknown>)[key] = value;
    }
  }
  return manifest;
}

/** Read a zip-carried pack manifest through the schema of record,
 * under the declared dual-name exception above. */
export function readPackManifest(files: PackFiles): PackManifest {
  return parsePackManifest(readManifest<unknown>(files, PACK_MANIFEST_NAME, LEGACY_PACK_MANIFEST_NAME));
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
