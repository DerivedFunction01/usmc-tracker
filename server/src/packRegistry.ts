import { existsSync, readdirSync, readFileSync } from "node:fs";
import { readConfiguredDefaultPackId } from "./packEnv";
import { join, resolve } from "node:path";
import { INITIAL_MMP_TASKS, type MmpTask } from "../../src/core/domain/mmpSchema";
import {
  INITIAL_WORK_PACKAGES,
  INITIAL_WP_CATALOG,
  INITIAL_WP_REQUIREMENTS,
  type ArchetypeMeta,
  type WorkPackage,
  type WorkPackageRequirement,
  type WpCatalogItem,
} from "../../src/core/domain/workPackageSchema";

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

interface RawPackManifest {
  pack_id?: string;
  mos_id?: string;
  display_name?: string;
  short_label?: string;
  register_ver?: string;
  labeling_ver?: string;
  assets_ver?: string;
  dimensional_claim?: boolean;
  aliases?: string[];
  system_prefix?: string;
  default_parent_sys?: string;
  default_support_sys?: string;
}

interface DiscoveredPackEntry {
  packId: SupportedPackId;
  dirName: string;
  dirPath: string;
  manifest: RawPackManifest;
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
      readJsonFile<RawPackManifest>(manifestPath) ??
      readJsonFile<RawPackManifest>(legacyManifestPath);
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
    if (Array.isArray(raw.aliases)) {
      for (const a of raw.aliases) {
        if (typeof a === "string" && a.trim()) aliases.add(a.trim().toLowerCase());
      }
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
  const sorted = [...entries.keys()].sort();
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

export function getPackSummaryIfExists(packId: string): PackSummary | null {
  const matched = matchSupportedPack(packId);
  if (!matched) return null;
  return getPackBundle(matched).summary;
}

function loadPackFromManifest(entry: DiscoveredPackEntry): PackBundle {
  const { packId, dirName, dirPath, manifest } = entry;
  const legacy = readJsonFile<RawPackManifest>(join(dirPath, "manifest.json"));
  const wpFile = readJsonFile<{
    work_packages: WorkPackage[];
    requirements: WorkPackageRequirement[];
    catalog: WpCatalogItem[];
    archetypes?: ArchetypeMeta[];
  }>(join(dirPath, "work_packages.json"));
  const invFile = readJsonFile<{ rows: InventorySeedRow[] }>(join(dirPath, "inventory_seed.json"));
  const mmpFile = readJsonFile<{ tasks: MmpTask[] }>(join(dirPath, "mmp_tasks.json"));
  const triageFile = readJsonFile<{ holds: PackBundle["seed_triage_holds"] }>(join(dirPath, "triage_holds.json"));

  const mosId = (manifest.mos_id || legacy?.mos_id || packId.toUpperCase()).trim();
  const shortPrefix = (manifest.short_label || mosId).trim().toUpperCase().replace(/[^A-Z0-9]+/g, "-");
  const defaultEquipParent = manifest.default_parent_sys || `${shortPrefix}-SYS-01`;
  const defaultSupParent = manifest.default_support_sys || `${shortPrefix}-SUP-01`;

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

  return {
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
    seed_triage_holds: triageFile?.holds ?? [],
  };
}

export function getPackBundle(packId: SupportedPackId): PackBundle {
  const matched = matchSupportedPack(packId);
  if (!matched) {
    throw new UnknownPackError(packId);
  }
  const existing = cachedBundles.get(matched);
  if (existing) return existing;
  const entry = discoverPacks().get(matched)!;
  const bundle = loadPackFromManifest(entry);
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
