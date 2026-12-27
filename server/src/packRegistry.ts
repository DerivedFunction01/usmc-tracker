import { existsSync, readdirSync, readFileSync } from "node:fs";
import { readConfiguredDefaultPackId } from "./packEnv";
import { join, resolve } from "node:path";
import type { PackManifest } from "../../src/core/packio";
import { INITIAL_MMP_TASKS, type MmpTask } from "../../src/core/domain/plan/mmpSchema";
import {
  INITIAL_WORK_PACKAGES,
  INITIAL_WP_CATALOG,
  INITIAL_WP_REQUIREMENTS,
  type ArchetypeMeta,
  type WorkPackage,
  type WorkPackageRequirement,
  type WpCatalogItem,
} from "../../src/core/domain/plan/workPackageSchema";

export type SupportedPackId = string;

export class UnknownPackError extends Error {
  readonly statusCode: 404 = 404;
  readonly code = "UNKNOWN_PACK";
  readonly requested: string;

  constructor(requested: string) {
    super(`Unknown pack_id or mos_id: "${requested}"`);
    this.name = "UnknownPackError";
    this.requested = requested;
  }
}

export interface InventorySeedRow {
  uid: string;
  parent_sys: string | null;
  archetype_uid: string | null;
  item_kind: string;
  manufacturer?: string;
  model?: string;
  part_number?: string;
  nsn?: string;
  nsn_pn: string;
  label: string;
  category: string;
  location_zone: string;
  auth_qty: number;
  on_hand_qty: number | null;
  status: string;
  cal_due_date: string | null;
  meter_type: string;
  meter_current: number | null;
  meter_due: number | null;
  ero_sr: string | null;
  nmcs_eta: string | null;
  sl3_waiver: string | null;
}

export interface PackSummary {
  pack_id: SupportedPackId;
  mos_id: string;
  display_name: string;
  register_ver: string;
  labeling_ver: string;
  assets_ver: string;
  asset_base_url: string;
  inventory_count: number;
  work_package_count: number;
  mmp_task_count: number;
  dimensional_claim: boolean;
}

export interface PackBundle {
  summary: PackSummary;
  work_packages: WorkPackage[];
  requirements: WorkPackageRequirement[];
  catalog: WpCatalogItem[];
  archetypes: ArchetypeMeta[];
  mmp_tasks: MmpTask[];
  inventory_rows: InventorySeedRow[];
  /** The pack's served vehicle-state derivation (vehicle_state.json),
   * where the pack declares one: per-vehicle state with its
   * derivations standing, computed by the pack's own build. Null
   * where the pack carries none; the working pack's own slice stands
   * under composition, never a mounted pack's. */
  vehicle_state: Record<string, unknown> | null;
  seed_triage_holds: Array<{
    hold_id: string;
    asset_uid: string | null;
    hold_type: string;
    severity: string;
    status: string;
    ero_sr: string | null;
    parts_eta: string | null;
    owner_role: string;
    summary: string;
    evidence_note: string;
  }>;
}

/** The server's reading form of the pack manifest schema of record
 * (src/core/packio.ts, pack-asset contract section 6.1). The server
 * keeps its process boundary and cannot import the client module, so
 * its projection restates the schema's form here: core fields stand
 * as declared, every other top-level field folds into extensions.
 * tools/test-manifest-parity.mjs pins this projection to packio's
 * parsePackManifest over the standing pack manifests, field for
 * field. The legacy manifest.json dual read stands as the one
 * declared exception named in packio, under the same retirement
 * condition. */
const PACK_MANIFEST_CORE_FIELD_SET: ReadonlySet<string> = new Set([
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
]);

export function projectPackManifest(raw: unknown): PackManifest | null {
  if (typeof raw !== "object" || raw === null || Array.isArray(raw)) return null;
  const record = raw as Record<string, unknown>;
  if (typeof record.pack_id !== "string" || record.pack_id.length === 0) return null;
  const extensions: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(record)) {
    if (!PACK_MANIFEST_CORE_FIELD_SET.has(key)) extensions[key] = value;
  }
  const declared = record.extensions;
  if (typeof declared === "object" && declared !== null && !Array.isArray(declared)) {
    Object.assign(extensions, declared as Record<string, unknown>);
  }
  const manifest = {
    schema: typeof record.schema === "string" ? record.schema : "",
    pack_id: record.pack_id,
    extensions,
  } as PackManifest;
  const writable = manifest as unknown as Record<string, unknown>;
  for (const key of PACK_MANIFEST_CORE_FIELD_SET) {
    if (key === "schema" || key === "pack_id" || key === "extensions") continue;
    const value = record[key];
    if (value !== undefined) writable[key] = value;
  }
  return manifest;
}

function extString(manifest: PackManifest, key: string): string | undefined {
  const value = manifest.extensions[key];
  return typeof value === "string" && value.length > 0 ? value : undefined;
}

function extStringArray(manifest: PackManifest, key: string): string[] {
  const value = manifest.extensions[key];
  if (!Array.isArray(value)) return [];
  return value.filter((v): v is string => typeof v === "string");
}

/** The pack's declared composition references: mounts from the
 * schema's core field, extends from its extensions home. */
function compositionRefs(manifest: PackManifest): string[] {
  return [...extStringArray(manifest, "extends"), ...(manifest.mounts ?? [])];
}

/** Which bundle slices a pack actually declares on disk. Composition
 * merges only declared slices: a mounted pack with no file for a slice
 * contributes nothing for it, never the loader's built-in defaults. */
interface DeclaredSlices {
  inventory: boolean;
  workPackages: boolean;
  mmpTasks: boolean;
}

interface DiscoveredPackEntry {
  packId: SupportedPackId;
  dirName: string;
  dirPath: string;
  manifest: PackManifest;
  aliases: Set<string>;
}

function findPacksDir(): string {
  const candidates = [
    join(process.cwd(), "packs"),
    resolve(__dirname, "../../../../packs"),
    resolve(__dirname, "../../../packs"),
  ];
  for (const c of candidates) {
    if (existsSync(c)) return c;
  }
  return join(process.cwd(), "packs");
}

function readJsonFile<T>(filePath: string): T | null {
  try {
    if (!existsSync(filePath)) return null;
    return JSON.parse(readFileSync(filePath, "utf-8")) as T;
  } catch {
    return null;
  }
}

let cachedEntries: Map<SupportedPackId, DiscoveredPackEntry> | null = null;
const cachedBundles = new Map<SupportedPackId, PackBundle>();
const cachedOwnBundles = new Map<
  SupportedPackId,
  { bundle: PackBundle; declared: DeclaredSlices }
>();

function discoverPacks(): Map<SupportedPackId, DiscoveredPackEntry> {
  if (cachedEntries) return cachedEntries;
  const map = new Map<SupportedPackId, DiscoveredPackEntry>();
  const packsDir = findPacksDir();
  if (!existsSync(packsDir)) {
    cachedEntries = map;
    return map;
  }

  const dirs = readdirSync(packsDir, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort();

  for (const dirName of dirs) {
    const dirPath = join(packsDir, dirName);
    const manifestPath = join(dirPath, "pack-manifest.json");
    const legacyManifestPath = join(dirPath, "manifest.json");
    const raw =
      projectPackManifest(readJsonFile<unknown>(manifestPath)) ??
      projectPackManifest(readJsonFile<unknown>(legacyManifestPath));
    if (!raw) continue;

    const packId = (raw.pack_id || dirName).trim().toLowerCase();
    const aliases = new Set<string>([packId, dirName.toLowerCase()]);
    if (raw.mos_id) {
      const m = raw.mos_id.trim().toLowerCase();
      aliases.add(m);
      const numericSuffix = m.match(/(\d{3,5})$/);
      if (numericSuffix) aliases.add(numericSuffix[1]);
    }
    if (raw.short_label) {
      aliases.add(raw.short_label.trim().toLowerCase());
    }
    for (const a of extStringArray(raw, "aliases")) {
      if (a.trim()) aliases.add(a.trim().toLowerCase());
    }

    map.set(packId, { packId, dirName, dirPath, manifest: raw, aliases });
  }

  cachedEntries = map;
  return map;
}

function matchSupportedPack(value: string): SupportedPackId | null {
  const norm = value.trim().toLowerCase();
  if (!norm) return null;
  for (const [packId, entry] of discoverPacks().entries()) {
    if (entry.aliases.has(norm)) return packId;
  }
  return null;
}

export function getDefaultPackId(): SupportedPackId {
  const envDefault = readConfiguredDefaultPackId();
  if (envDefault) {
    const matched = matchSupportedPack(envDefault);
    if (matched) return matched;
  }
  const entries = discoverPacks();
  // A pack named as another pack's extends/mounts target exists to be
  // composed into a working pack; it is never the default population.
  const mountTargets = new Set<string>();
  for (const entry of entries.values()) {
    for (const ref of compositionRefs(entry.manifest)) {
      const matched = matchSupportedPack(ref);
      if (matched) mountTargets.add(matched);
    }
  }
  const standalone = [...entries.keys()].filter((id) => !mountTargets.has(id)).sort();
  const sorted = standalone.length > 0 ? standalone : [...entries.keys()].sort();
  if (sorted.length === 0) {
    return "default";
  }
  // Prefer a pack with inventory_seed.json when multiple starter packs exist.
  for (const id of sorted) {
    const entry = entries.get(id)!;
    if (existsSync(join(entry.dirPath, "inventory_seed.json"))) return id;
  }
  return sorted[0];
}

export function resolvePackId(rawPackId?: string | null, rawMosId?: string | null): SupportedPackId {
  const p = (rawPackId ?? "").trim().toLowerCase();
  if (p) {
    const matched = matchSupportedPack(p);
    if (!matched) {
      throw new UnknownPackError((rawPackId ?? "").trim());
    }
    return matched;
  }

  const m = (rawMosId ?? "").trim().toLowerCase();
  if (m) {
    const matched = matchSupportedPack(m);
    if (!matched) {
      throw new UnknownPackError((rawMosId ?? "").trim());
    }
    return matched;
  }

  return getDefaultPackId();
}

/** The discovered pack's tree directory, for readers whose
 * declarations stand in the pack tree beside the manifest (the
 * carriage derivation reads the pack's asset pack there). Null
 * where the pack is not discovered. */
export function getPackDirPath(packId: string): string | null {
  const matched = matchSupportedPack(packId);
  if (!matched) return null;
  return discoverPacks().get(matched)?.dirPath ?? null;
}

export function getPackSummaryIfExists(packId: string): PackSummary | null {
  const matched = matchSupportedPack(packId);
  if (!matched) return null;
  return getPackBundle(matched).summary;
}

function loadOwnPack(entry: DiscoveredPackEntry): { bundle: PackBundle; declared: DeclaredSlices } {
  const { packId, dirName, dirPath, manifest } = entry;
  const legacy = projectPackManifest(readJsonFile<unknown>(join(dirPath, "manifest.json")));
  const wpFile = readJsonFile<{
    work_packages: WorkPackage[];
    requirements: WorkPackageRequirement[];
    catalog: WpCatalogItem[];
    archetypes?: ArchetypeMeta[];
  }>(join(dirPath, "work_packages.json"));
  const invFile = readJsonFile<{ rows: InventorySeedRow[] }>(join(dirPath, "inventory_seed.json"));
  const mmpFile = readJsonFile<{ tasks: MmpTask[] }>(join(dirPath, "mmp_tasks.json"));
  const triageFile = readJsonFile<{ holds: PackBundle["seed_triage_holds"] }>(join(dirPath, "triage_holds.json"));
  const vehicleStateFile = readJsonFile<Record<string, unknown>>(join(dirPath, "vehicle_state.json"));

  const mosId = (manifest.mos_id || legacy?.mos_id || packId.toUpperCase()).trim();
  const shortPrefix = (manifest.short_label || mosId).trim().toUpperCase().replace(/[^A-Z0-9]+/g, "-");
  const defaultEquipParent = extString(manifest, "default_parent_sys") || `${shortPrefix}-SYS-01`;
  const defaultSupParent = extString(manifest, "default_support_sys") || `${shortPrefix}-SUP-01`;

  const wps = wpFile?.work_packages ?? INITIAL_WORK_PACKAGES;
  const reqs = wpFile?.requirements ?? INITIAL_WP_REQUIREMENTS;
  const catalog = wpFile?.catalog ?? INITIAL_WP_CATALOG;
  const tasks = mmpFile?.tasks ?? INITIAL_MMP_TASKS;
  const invRows: InventorySeedRow[] =
    invFile?.rows ??
    catalog.map((c) => ({
      uid: c.uid,
      parent_sys: c.kind === "equipment" ? defaultEquipParent : defaultSupParent,
      archetype_uid: c.archetype_uid ?? null,
      item_kind: c.kind,
      nsn_pn: c.uid,
      label: c.label,
      category: c.kind === "consumable" ? "Hardware" : c.kind === "tool_family" ? "Tools" : "Gauges",
      location_zone: c.location,
      auth_qty: Math.max(1, c.on_hand),
      on_hand_qty: c.on_hand,
      status: c.status === "FMC" || c.status === "OK" ? "FMC" : "NMCM",
      cal_due_date: c.cal_due_date ?? null,
      meter_type: c.meter_type ?? "none",
      meter_current: c.meter_current ?? null,
      meter_due: c.meter_due ?? null,
      ero_sr: c.ero_sr ?? null,
      nmcs_eta: c.nmcs_eta ?? null,
      sl3_waiver: c.sl3_waiver ?? null,
    }));

  const bundle: PackBundle = {
    summary: {
      pack_id: packId,
      mos_id: mosId,
      display_name: manifest.display_name || legacy?.display_name || `${mosId} Pack`,
      register_ver: manifest.register_ver || legacy?.register_ver || "reg-unversioned",
      labeling_ver: manifest.labeling_ver || legacy?.labeling_ver || "lbl-unversioned",
      assets_ver: manifest.assets_ver || legacy?.assets_ver || "assets-unversioned",
      asset_base_url: `/packs/${dirName}`,
      inventory_count: invRows.length,
      work_package_count: wps.length,
      mmp_task_count: tasks.length,
      dimensional_claim: Boolean(manifest.dimensional_claim),
    },
    work_packages: wps,
    requirements: reqs,
    catalog,
    archetypes: wpFile?.archetypes ?? [],
    mmp_tasks: tasks,
    inventory_rows: invRows,
    vehicle_state: vehicleStateFile ?? null,
    seed_triage_holds: triageFile?.holds ?? [],
  };
  return {
    bundle,
    declared: {
      inventory: invFile != null,
      workPackages: wpFile != null,
      mmpTasks: mmpFile != null,
    },
  };
}

function getOwnPack(packId: SupportedPackId): { bundle: PackBundle; declared: DeclaredSlices } {
  const existing = cachedOwnBundles.get(packId);
  if (existing) return existing;
  const entry = discoverPacks().get(packId)!;
  const own = loadOwnPack(entry);
  cachedOwnBundles.set(packId, own);
  return own;
}

function unionByIdentity<T>(own: T[], mounted: T[], keyOf: (item: T) => string): T[] {
  const seen = new Set(own.map(keyOf));
  const out = [...own];
  for (const item of mounted) {
    const key = keyOf(item);
    if (!seen.has(key)) {
      seen.add(key);
      out.push(item);
    }
  }
  return out;
}

/** The pack's declared extends/mounts closure, itself first, in
 * declaration order, cycle-safe and depth-capped, mirroring the
 * client's closure rule. Undeclared packs never enter the closure. */
function resolveComposedEntries(entry: DiscoveredPackEntry): DiscoveredPackEntry[] {
  const entries = discoverPacks();
  const out: DiscoveredPackEntry[] = [];
  const seen = new Set<string>();
  const visit = (e: DiscoveredPackEntry, depth: number) => {
    if (seen.has(e.packId)) return;
    seen.add(e.packId);
    out.push(e);
    if (depth >= 4) return;
    for (const ref of compositionRefs(e.manifest)) {
      const matched = matchSupportedPack(ref);
      if (matched && entries.has(matched)) visit(entries.get(matched)!, depth + 1);
    }
  };
  visit(entry, 0);
  return out;
}

export function getPackBundle(packId: SupportedPackId): PackBundle {
  const matched = matchSupportedPack(packId);
  if (!matched) {
    throw new UnknownPackError(packId);
  }
  const existing = cachedBundles.get(matched);
  if (existing) return existing;
  const entry = discoverPacks().get(matched)!;
  const own = getOwnPack(matched);
  const closure = resolveComposedEntries(entry);
  if (closure.length <= 1) {
    cachedBundles.set(matched, own.bundle);
    return own.bundle;
  }
  // Compose the mounted slices into the working pack's bundle: rows
  // union by identity, the working pack's own rows winning collisions.
  // Read-time composition over the declared closure, never import-time.
  let inventoryRows = own.bundle.inventory_rows;
  let catalog = own.bundle.catalog;
  let archetypes = own.bundle.archetypes;
  let workPackages = own.bundle.work_packages;
  let requirements = own.bundle.requirements;
  let mmpTasks = own.bundle.mmp_tasks;
  for (const mountedEntry of closure.slice(1)) {
    const mounted = getOwnPack(mountedEntry.packId);
    // The served inventory population is the working pack's own
    // only (RP-367): a mounted pack's inventory seed never unions
    // into the standing pack's rows, whatever it declares. The
    // composition below carries the declared reference slices
    // (catalogue, work packages, MMP tasks), not populations.
    if (mounted.declared.workPackages) {
      catalog = unionByIdentity(catalog, mounted.bundle.catalog, (c) => c.uid);
      archetypes = unionByIdentity(archetypes, mounted.bundle.archetypes, (a) => a.archetype_uid);
      workPackages = unionByIdentity(workPackages, mounted.bundle.work_packages, (w) => w.wp_uid);
      requirements = unionByIdentity(requirements, mounted.bundle.requirements, (r) => r.req_uid);
    }
    if (mounted.declared.mmpTasks) {
      mmpTasks = unionByIdentity(mmpTasks, mounted.bundle.mmp_tasks, (t) => t.task_uid);
    }
  }
  const bundle: PackBundle = {
    ...own.bundle,
    summary: {
      ...own.bundle.summary,
      inventory_count: inventoryRows.length,
      work_package_count: workPackages.length,
      mmp_task_count: mmpTasks.length,
    },
    work_packages: workPackages,
    requirements,
    catalog,
    archetypes,
    mmp_tasks: mmpTasks,
    inventory_rows: inventoryRows,
  };
  cachedBundles.set(matched, bundle);
  return bundle;
}

export function listPackSummaries(): PackSummary[] {
  const summaries: PackSummary[] = [];
  const sorted = [...discoverPacks().keys()].sort();
  for (const id of sorted) {
    summaries.push(getPackBundle(id).summary);
  }
  return summaries;
}
