/* Pack I/O adapter over fflate. A pack is a zip with a JSON */
import { unzip, unzipSync, zipSync, strToU8, strFromU8 } from "fflate";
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

/** The asynchronous form of readPack (RP-407): fflate's unzip runs
 * its decompression off the caller's synchronous task, so a pack
 * read on the store's mount path never carries a whole unzip stage
 * as one main-thread task. The synchronous readPack above stands
 * for the other readers (the import act's zip path among them). */
export function readPackAsync(bytes: Uint8Array): Promise<PackFiles> {
  if (bytes.length > 0 && (bytes[0] === 0x7b || bytes[0] === 0x5b)) {
    return Promise.reject(new Error(
      "Upload refused: raw JSON file detected. Expected a .zip pack containing pack-manifest.json and tracker.db."
    ));
  }
  return new Promise<PackFiles>((resolve, reject) => {
    unzip(bytes, (err, data) => {
      if (err || !data) {
        reject(new Error(
          "Upload refused: file is not a valid .zip pack archive. Export a pack .zip from this workspace or select a valid .zip bundle."
        ));
        return;
      }
      resolve(data as PackFiles);
    });
  });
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

/** One maintenance task's anchor in a source manual's catalogue
 * entry: the task's paragraph and title as the book prints them, and
 * the register figures and items the task services, as the catalogue
 * records them. */
export interface SourceManualTaskAnchor {
  para: string;
  title: string;
  register_figures?: string[];
  register_items?: string[];
}

/** A source manual's catalogue anchoring: the figures the book's
 * content decomposes into, the register items and figures and work
 * packages it stands behind, and its maintenance tasks' own anchors.
 * Every field is optional; a book the catalogue does not anchor
 * carries the empty record. */
export interface SourceManualAnchors {
  figures_decomposed?: number;
  figures_in_book?: number;
  register_items?: string[];
  register_figures?: string[];
  work_packages?: string[];
  appendix?: string;
  tasks?: SourceManualTaskAnchor[];
}

export interface SourceManualFileRef {
  path: string;
  bytes: number;
  sha256: string;
}

/** One carried publication in the pack manifest's source_manuals
 * catalogue (MTD-07's carriage form): the manual's own citation
 * fields, its carried text file, and its anchoring. This is the
 * consumable form of the catalogue: parseSourceManuals projects a
 * raw record onto it, and every documents consumer reads it. */
export interface SourceManual {
  tm: string;
  title: string;
  kind: string;
  edition?: string;
  distribution?: string;
  file: SourceManualFileRef;
  source_pdf_sha256?: string;
  anchors?: SourceManualAnchors;
}

function stringList(value: unknown): string[] | undefined {
  if (!Array.isArray(value)) return undefined;
  return value.filter((v): v is string => typeof v === "string" && v.length > 0);
}

function parseSourceManualTaskAnchor(raw: unknown): SourceManualTaskAnchor | null {
  if (typeof raw !== "object" || raw === null || Array.isArray(raw)) return null;
  const record = raw as Record<string, unknown>;
  if (typeof record.para !== "string" || typeof record.title !== "string") return null;
  const anchor: SourceManualTaskAnchor = { para: record.para, title: record.title };
  const figures = stringList(record.register_figures);
  if (figures) anchor.register_figures = figures;
  const items = stringList(record.register_items);
  if (items) anchor.register_items = items;
  return anchor;
}

function parseSourceManualAnchors(raw: unknown): SourceManualAnchors | undefined {
  if (typeof raw !== "object" || raw === null || Array.isArray(raw)) return undefined;
  const record = raw as Record<string, unknown>;
  const anchors: SourceManualAnchors = {};
  if (typeof record.figures_decomposed === "number") anchors.figures_decomposed = record.figures_decomposed;
  if (typeof record.figures_in_book === "number") anchors.figures_in_book = record.figures_in_book;
  const items = stringList(record.register_items);
  if (items) anchors.register_items = items;
  const figures = stringList(record.register_figures);
  if (figures) anchors.register_figures = figures;
  const packages = stringList(record.work_packages);
  if (packages) anchors.work_packages = packages;
  if (typeof record.appendix === "string") anchors.appendix = record.appendix;
  if (Array.isArray(record.tasks)) {
    anchors.tasks = record.tasks
      .map(parseSourceManualTaskAnchor)
      .filter((t): t is SourceManualTaskAnchor => t !== null);
  }
  return anchors;
}

/** Project a raw source_manuals catalogue onto its consumable form.
 * An entry stands only with its citation (tm, title, kind) and its
 * carried file reference whole; an entry missing any of them is not
 * a catalogue entry and does not stand. Optional fields stand where
 * the record declares them, in the record's own values, empty
 * collections included: the projection is the schema of record the
 * server reader's restated projection is pinned to, field for
 * field, so a value the record declares is never dropped here. */
export function parseSourceManuals(raw: unknown): SourceManual[] {
  if (!Array.isArray(raw)) return [];
  const manuals: SourceManual[] = [];
  for (const entry of raw) {
    if (typeof entry !== "object" || entry === null || Array.isArray(entry)) continue;
    const record = entry as Record<string, unknown>;
    const file = record.file;
    if (
      typeof record.tm !== "string" ||
      typeof record.title !== "string" ||
      typeof record.kind !== "string" ||
      typeof file !== "object" ||
      file === null ||
      Array.isArray(file)
    ) {
      continue;
    }
    const fileRecord = file as Record<string, unknown>;
    if (
      typeof fileRecord.path !== "string" ||
      typeof fileRecord.bytes !== "number" ||
      typeof fileRecord.sha256 !== "string"
    ) {
      continue;
    }
    const manual: SourceManual = {
      tm: record.tm,
      title: record.title,
      kind: record.kind,
      file: { path: fileRecord.path, bytes: fileRecord.bytes, sha256: fileRecord.sha256 },
    };
    if (typeof record.edition === "string") manual.edition = record.edition;
    if (typeof record.distribution === "string") manual.distribution = record.distribution;
    if (typeof record.source_pdf_sha256 === "string") manual.source_pdf_sha256 = record.source_pdf_sha256;
    const anchors = parseSourceManualAnchors(record.anchors);
    if (anchors) manual.anchors = anchors;
    manuals.push(manual);
  }
  return manuals;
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
  source_manuals?: SourceManual[];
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
      (manifest as unknown as Record<string, unknown>)[key] =
        key === "source_manuals" ? parseSourceManuals(value) : value;
    }
  }
  return manifest;
}

/** Read a zip-carried pack manifest through the schema of record,
 * under the declared dual-name exception above. */
export function readPackManifest(files: PackFiles): PackManifest {
  return parsePackManifest(readManifest<unknown>(files, PACK_MANIFEST_NAME, LEGACY_PACK_MANIFEST_NAME));
}

/** The records pack's wave-a state entry (CP-29): wave-a record
 * sets ride the records pack itself, so a pack round trip carries
 * them, not only the snapshot seam. */
export const WAVE_A_STATE_ENTRY = "wave-a-state.json";

export function readWaveAState<TState>(files: PackFiles): TState | null {
  const raw = files[WAVE_A_STATE_ENTRY];
  if (!raw) return null;
  try {
    return JSON.parse(strFromU8(raw)) as TState;
  } catch {
    return null;
  }
}

export function writeRecordsPack(
  dbBytes: Uint8Array,
  manifest: RecordsManifest,
  waveAState?: unknown,
): Uint8Array {
  const entries: Record<string, Uint8Array | [Uint8Array, { level: 9 }]> = {
    "tracker.db": [dbBytes, { level: 9 }],
    "pack-manifest.json": strToU8(JSON.stringify({ ...manifest, schema_name: "pack-manifest" }, null, 1)),
  };
  if (waveAState !== undefined && waveAState !== null) {
    entries[WAVE_A_STATE_ENTRY] = strToU8(JSON.stringify(waveAState));
  }
  return zipSync(entries, { level: 9 });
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
