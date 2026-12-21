import { existsSync, readFileSync } from "node:fs";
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

export type SupportedPackId = "eaf" | "motor-t";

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

function matchSupportedPack(value: string): SupportedPackId | null {
  if (value === "eaf" || value === "eaf-7011" || value === "7011") return "eaf";
  if (value === "motor-t" || value === "mt" || value === "hmmwv") return "motor-t";
  return null;
}

export function getDefaultPackId(): SupportedPackId {
  return "motor-t";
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

function loadEafBundle(): PackBundle {
  const inventoryRows: InventorySeedRow[] = INITIAL_WP_CATALOG.map((c) => ({
    uid: c.uid,
    parent_sys: c.kind === "equipment" ? "EAF-SYS-01" : "EAF-SUP-01",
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
      pack_id: "eaf",
      mos_id: "EAF",
      display_name: "USMC EAF 7011 Baseline",
      register_ver: "reg-2026.12.20",
      labeling_ver: "lbl-v2.5",
      assets_ver: "assets-162-v3.3.0",
      asset_base_url: "/packs/eaf",
      inventory_count: inventoryRows.length,
      work_package_count: INITIAL_WORK_PACKAGES.length,
      mmp_task_count: INITIAL_MMP_TASKS.length,
      dimensional_claim: false,
    },
    work_packages: INITIAL_WORK_PACKAGES,
    requirements: INITIAL_WP_REQUIREMENTS,
    catalog: INITIAL_WP_CATALOG,
    archetypes: [],
    mmp_tasks: INITIAL_MMP_TASKS,
    inventory_rows: inventoryRows,
    seed_triage_holds: [],
  };
}

let cachedMotorT: PackBundle | null = null;

function loadMotorTBundle(): PackBundle {
  if (cachedMotorT) return cachedMotorT;
  const mtDir = join(findPacksDir(), "motor-t");
  const manifest = readJsonFile<{
    display_name?: string;
    register_ver?: string;
    labeling_ver?: string;
    assets_ver?: string;
  }>(join(mtDir, "manifest.json"));
  const wpFile = readJsonFile<{
    work_packages: WorkPackage[];
    requirements: WorkPackageRequirement[];
    catalog: WpCatalogItem[];
    archetypes?: ArchetypeMeta[];
  }>(join(mtDir, "work_packages.json"));
  const invFile = readJsonFile<{ rows: InventorySeedRow[] }>(join(mtDir, "inventory_seed.json"));
  const mmpFile = readJsonFile<{ tasks: MmpTask[] }>(join(mtDir, "mmp_tasks.json"));
  const triageFile = readJsonFile<{ holds: PackBundle["seed_triage_holds"] }>(join(mtDir, "triage_holds.json"));

  const wps = wpFile?.work_packages ?? [];
  const reqs = wpFile?.requirements ?? [];
  const catalog = wpFile?.catalog ?? [];
  const invRows = invFile?.rows ?? [];
  const tasks = mmpFile?.tasks ?? [];

  cachedMotorT = {
    summary: {
      pack_id: "motor-t",
      mos_id: "MOTOR-T",
      display_name: manifest?.display_name ?? "Motor Transport / HMMWV Fleet Showcase",
      register_ver: manifest?.register_ver ?? "mt-reg-2026.12.20-cots",
      labeling_ver: manifest?.labeling_ver ?? "mt-lbl-v3.1",
      assets_ver: manifest?.assets_ver ?? "mt-assets-154-v3.1.0",
      asset_base_url: "/packs/motor-t",
      inventory_count: invRows.length,
      work_package_count: wps.length,
      mmp_task_count: tasks.length,
      dimensional_claim: false,
    },
    work_packages: wps,
    requirements: reqs,
    catalog,
    archetypes: wpFile?.archetypes ?? [],
    mmp_tasks: tasks,
    inventory_rows: invRows,
    seed_triage_holds: triageFile?.holds ?? [],
  };
  return cachedMotorT;
}

export function getPackBundle(packId: SupportedPackId): PackBundle {
  return packId === "motor-t" ? loadMotorTBundle() : loadEafBundle();
}

export function listPackSummaries(): PackSummary[] {
  return [loadMotorTBundle().summary, loadEafBundle().summary];
}
