/** Canonical Work Packages Schema, DAG Cycle Check, Variant Resolver, CSV/TSV & .ics Builders (G-C4 v2.4).
 * Pure offline, zero-AI, zero-PII, MOS- & unit-agnostic. Supports Motor T fleet gaps (GAP-2/3/4/5). */

export const WP_SCHEMA_VERSION = "eaf-wp-v1.0";
export const WP_MAX_DAG_DEPTH = 6;

export type WorkPackageType = "training_mission" | "annual_exercise" | "monthly_pmcs" | "pack_out" | "custom";
export type WorkPackageCadence = "ONCE" | "DRILL" | "MONTHLY" | "QUARTERLY" | "SEMIANNUAL" | "ANNUAL" | "CUSTOM";
export type RequirementKind = "sub_package" | "equipment" | "pool_archetype" | "part" | "tool_family" | "consumable" | "task_template";
export type MinStatus = "FMC" | "CALIBRATED" | "IN_STOCK";
export type RequirementCriticality = "go_no_go" | "degraded" | "nice_to_have";
export type ScaleBasis = "fixed" | "per_site" | "per_lane" | "per_team" | "per_day" | "custom_param";
export type RoundMode = "ceil" | "floor" | "exact";
export type MeterType = "miles" | "hours" | "fuel" | "none";
export type PoolSelectionPolicy = "lowest_usage_furthest_pm" | "alphabetical";
export type ReadinessVerdict = "GO" | "AT_RISK" | "NO_GO";

export interface ScaleRule {
  scale_basis: ScaleBasis;
  custom_param_key?: string;
  multiplier: number;
  min_qty: number;
  round_mode: RoundMode;
  spare_qty?: number;
  attrition_pct?: number;
}

export interface ArchetypeMeta {
  archetype_uid: string;
  label: string;
  curb_wt?: number;
  gvw?: number;
  payload?: number;
  tow_rating?: number;
}

export interface WpCatalogItem {
  uid: string;
  kind: Exclude<RequirementKind, "sub_package" | "task_template" | "pool_archetype">;
  label: string;
  status: "FMC" | "NMCM" | "NMCS" | "Out" | "OK";
  on_hand: number;
  location: string;
  archetype_uid?: string;
  cal_due_date?: string;
  meter_type?: MeterType;
  meter_current?: number;
  meter_due?: number;
  ero_sr?: string;
  nmcs_eta?: string;
  sl3_waiver?: string;
}

export interface WorkPackageRequirement {
  req_uid: string;
  wp_uid: string;
  kind: RequirementKind;
  ref_uid: string;
  qty_req: number;
  scale_rule?: ScaleRule;
  selection_policy?: PoolSelectionPolicy;
  min_status: MinStatus;
  criticality: RequirementCriticality;
  meter_type?: MeterType;
  meter_current?: number;
  meter_due?: number;
  ero_sr?: string;
  nmcs_eta?: string;
  sl3_waiver?: string;
  notes?: string;
}

export interface WorkPackageOverride {
  target_req_uid?: string;
  op: "add" | "replace" | "remove" | "scale_override";
  patch?: Partial<WorkPackageRequirement>;
}

export interface WorkPackage {
  wp_uid: string;
  name: string;
  type: WorkPackageType;
  cadence: WorkPackageCadence;
  lead_time_days: number;
  owner_role: string;
  target_dates: string[];
  parent_wp_uid?: string;
  variant_overrides?: WorkPackageOverride[];
  default_scale_params?: Record<string, number>;
  notes?: string;
}

export interface RequirementSnapshotItem {
  req_uid: string;
  source_wp_uid: string;
  ref_uid: string;
  kind: RequirementKind;
  criticality: RequirementCriticality;
  qty_req: number;
  on_hand: number;
  short_qty: number;
  actual_status: string;
  location: string;
  assigned_uids: string[];
  cal_due_date?: string;
  cal_expiring_in_window: boolean;
  meter_type?: MeterType;
  meter_current?: number;
  meter_due?: number;
  meter_overdue: boolean;
  ero_sr?: string;
  nmcs_eta?: string;
  sl3_waiver?: string;
  passed: boolean;
  reason_code?: "DOWN_ASSET" | "CAL_EXPIRED" | "CAL_EXPIRING" | "METER_OVERDUE" | "PART_SHORT" | "CONTENTION" | "ORPHAN_LINK";
}

export interface ContentionFlag {
  ref_uid: string;
  kind: "serialized_overlap" | "stock_oversubscribed";
  conflicting_run_uids: string[];
  combined_req: number;
  available_qty: number;
  excess_qty: number;
}

export interface WorkPackageRun {
  run_uid: string;
  wp_uid: string;
  target_date: string;
  lead_start_date: string;
  state: "PLANNED" | "SPAWNED" | "FROZEN" | "CLOSED";
  verdict: ReadinessVerdict;
  ready_count: number;
  total_count: number;
  items_snapshot: RequirementSnapshotItem[];
  contention_flags: ContentionFlag[];
  spawned_task_uids: string[];
  frozen_at?: string;
  base_hash_ref: string;
}

export interface DagCheckResult {
  ok: boolean;
  errorCode?: "CYCLE_DETECTED" | "MAX_DEPTH_EXCEEDED" | "ORPHAN_WP_REF";
  errorMessage?: string;
  maxDepth: number;
  cyclePath?: string[];
}

export interface WpImportResult {
  ok: boolean;
  errorCode?: "SCHEMA_MISMATCH" | "INVALID_DATE";
  errorMessage?: string;
  requirements: WorkPackageRequirement[];
}

const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

export function isValidWpIsoDate(s: string): boolean {
  if (!ISO_DATE_RE.test(s)) return false;
  const [y, m, d] = s.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
}

export function addDaysWpIso(iso: string, days: number): string {
  if (!isValidWpIsoDate(iso)) return iso;
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d + days)).toISOString().slice(0, 10);
}

export function diffDaysWpIso(targetIso: string, refIso: string): number {
  if (!isValidWpIsoDate(targetIso) || !isValidWpIsoDate(refIso)) return 0;
  const [y1, m1, d1] = targetIso.split("-").map(Number);
  const [y2, m2, d2] = refIso.split("-").map(Number);
  return Math.round((Date.UTC(y1, m1 - 1, d1) - Date.UTC(y2, m2 - 1, d2)) / 86400000);
}

/** Resolve direct requirements for a WorkPackage, applying delta-only parent_wp_uid overrides. */
export function resolveDirectRequirements(
  wp: WorkPackage,
  allWps: readonly WorkPackage[],
  allReqs: readonly WorkPackageRequirement[],
  seen: Set<string> = new Set(),
): WorkPackageRequirement[] {
  if (seen.has(wp.wp_uid)) return [];
  seen.add(wp.wp_uid);
  const own = allReqs.filter((r) => r.wp_uid === wp.wp_uid).map((r) => ({ ...r }));
  if (!wp.parent_wp_uid) return own;
  const parent = allWps.find((w) => w.wp_uid === wp.parent_wp_uid);
  if (!parent) return own;
  const base = resolveDirectRequirements(parent, allWps, allReqs, seen).map((r) => ({ ...r, wp_uid: wp.wp_uid }));
  const map = new Map<string, WorkPackageRequirement>();
  for (const r of base) map.set(r.req_uid, r);
  for (const ov of wp.variant_overrides ?? []) {
    if (ov.op === "remove" && ov.target_req_uid) {
      map.delete(ov.target_req_uid);
    } else if (ov.op === "replace" && ov.target_req_uid && ov.patch) {
      const prev = map.get(ov.target_req_uid);
      if (prev) map.set(ov.target_req_uid, { ...prev, ...ov.patch, wp_uid: wp.wp_uid });
    } else if (ov.op === "scale_override" && ov.target_req_uid && ov.patch?.scale_rule) {
      const prev = map.get(ov.target_req_uid);
      if (prev) map.set(ov.target_req_uid, { ...prev, scale_rule: ov.patch.scale_rule });
    } else if (ov.op === "add" && ov.patch?.req_uid && ov.patch?.ref_uid && ov.patch?.kind) {
      map.set(ov.patch.req_uid, {
        req_uid: ov.patch.req_uid,
        wp_uid: wp.wp_uid,
        kind: ov.patch.kind,
        ref_uid: ov.patch.ref_uid,
        qty_req: ov.patch.qty_req ?? 1,
        scale_rule: ov.patch.scale_rule,
        selection_policy: ov.patch.selection_policy,
        min_status: ov.patch.min_status ?? "FMC",
        criticality: ov.patch.criticality ?? "go_no_go",
        notes: ov.patch.notes,
      });
    }
  }
  for (const r of own) map.set(r.req_uid, r);
  return Array.from(map.values());
}

/** Deterministic DFS cycle detection (CYCLE_DETECTED) with strict max depth <= 6. */
export function validateWorkPackageDag(
  allWps: readonly WorkPackage[],
  allReqs: readonly WorkPackageRequirement[],
  maxDepthCap = WP_MAX_DAG_DEPTH,
): DagCheckResult {
  const wpMap = new Map(allWps.map((w) => [w.wp_uid, w]));
  let maxDepth = 0;

  const visit = (uid: string, stack: string[], depth: number): DagCheckResult | null => {
    if (depth > maxDepth) maxDepth = depth;
    if (depth > maxDepthCap) {
      return {
        ok: false,
        errorCode: "MAX_DEPTH_EXCEEDED",
        errorMessage: `Composition depth ${depth} exceeds cap ${maxDepthCap} at ${uid}.`,
        maxDepth,
      };
    }
    const wp = wpMap.get(uid);
    if (!wp) {
      return { ok: false, errorCode: "ORPHAN_WP_REF", errorMessage: `Unknown sub-package ${uid}.`, maxDepth };
    }
    if (wp.parent_wp_uid && stack.includes(wp.parent_wp_uid)) {
      return {
        ok: false,
        errorCode: "CYCLE_DETECTED",
        errorMessage: `Variant cycle: ${[...stack, wp.parent_wp_uid].join(" -> ")}`,
        maxDepth,
        cyclePath: [...stack, wp.parent_wp_uid],
      };
    }
    const reqs = resolveDirectRequirements(wp, allWps, allReqs);
    for (const r of reqs) {
      if (r.kind !== "sub_package") continue;
      if (stack.includes(r.ref_uid)) {
        return {
          ok: false,
          errorCode: "CYCLE_DETECTED",
          errorMessage: `CYCLE_DETECTED: ${[...stack, r.ref_uid].join(" -> ")}`,
          maxDepth,
          cyclePath: [...stack, r.ref_uid],
        };
      }
      const sub = visit(r.ref_uid, [...stack, r.ref_uid], depth + 1);
      if (sub) return sub;
    }
    return null;
  };

  for (const wp of allWps) {
    const err = visit(wp.wp_uid, [wp.wp_uid], 0);
    if (err) return err;
  }
  return { ok: true, maxDepth };
}

export const WP_REQ_IMPORT_HEADERS = [
  "req_uid", "wp_uid", "kind", "ref_uid", "qty_req", "min_status", "criticality",
] as const;

const ALLOWED_KINDS = new Set<RequirementKind>(["sub_package", "equipment", "pool_archetype", "part", "tool_family", "consumable", "task_template"]);
const ALLOWED_MIN_STATUS = new Set<MinStatus>(["FMC", "CALIBRATED", "IN_STOCK"]);
const ALLOWED_CRIT = new Set<RequirementCriticality>(["go_no_go", "degraded", "nice_to_have"]);

/** Strict fail-fast TSV/CSV parser for Work Package requirements (SCHEMA_MISMATCH). */
export function parseWpRequirementsDelimited(rawText: string, defaultWpUid: string): WpImportResult {
  const cleaned = rawText.replace(/^\uFEFF/, "").trim();
  if (!cleaned) return { ok: false, errorCode: "SCHEMA_MISMATCH", errorMessage: "Empty intake input.", requirements: [] };
  const lines = cleaned.split(/\r?\n/).filter((l) => l.trim().length > 0);
  const delim = lines[0].includes("\t") ? "\t" : ",";
  const headers = lines[0].split(delim).map((h) => h.trim().toLowerCase());
  const idxOf = (col: string) => headers.indexOf(col);
  for (const req of WP_REQ_IMPORT_HEADERS) {
    if (idxOf(req) < 0) {
      return {
        ok: false,
        errorCode: "SCHEMA_MISMATCH",
        errorMessage: `Missing column "${req}" (expected: ${WP_REQ_IMPORT_HEADERS.join(", ")}).`,
        requirements: [],
      };
    }
  }
  const seen = new Set<string>();
  const out: WorkPackageRequirement[] = [];
  for (let i = 1; i < lines.length; i++) {
    const cells = lines[i].split(delim).map((c) => c.trim());
    const get = (k: string) => cells[idxOf(k)] ?? "";
    const reqUid = get("req_uid");
    if (!reqUid || seen.has(reqUid)) {
      return { ok: false, errorCode: "SCHEMA_MISMATCH", errorMessage: `Row ${i + 1}: invalid/dup req_uid "${reqUid}".`, requirements: [] };
    }
    seen.add(reqUid);
    const kind = get("kind") as RequirementKind;
    if (!ALLOWED_KINDS.has(kind)) {
      return { ok: false, errorCode: "SCHEMA_MISMATCH", errorMessage: `Row ${i + 1}: invalid kind "${kind}".`, requirements: [] };
    }
    const minStatus = get("min_status").toUpperCase() as MinStatus;
    if (!ALLOWED_MIN_STATUS.has(minStatus)) {
      return { ok: false, errorCode: "SCHEMA_MISMATCH", errorMessage: `Row ${i + 1}: invalid min_status "${minStatus}".`, requirements: [] };
    }
    const crit = get("criticality") as RequirementCriticality;
    if (!ALLOWED_CRIT.has(crit)) {
      return { ok: false, errorCode: "SCHEMA_MISMATCH", errorMessage: `Row ${i + 1}: invalid criticality "${crit}".`, requirements: [] };
    }
    const qty = Number(get("qty_req"));
    if (!Number.isFinite(qty) || qty < 1) {
      return { ok: false, errorCode: "SCHEMA_MISMATCH", errorMessage: `Row ${i + 1}: qty_req must be >= 1.`, requirements: [] };
    }
    out.push({
      req_uid: reqUid,
      wp_uid: get("wp_uid") || defaultWpUid,
      kind,
      ref_uid: get("ref_uid"),
      qty_req: qty,
      min_status: minStatus,
      criticality: crit,
      notes: idxOf("notes") >= 0 ? get("notes").slice(0, 160) : undefined,
    });
  }
  return { ok: true, requirements: out };
}

function icsEscape(s: string): string {
  return s.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");
}

/** Deterministic RFC 5545 .ics export for a Work Package run (Prep Gate + Execution Date, zero PII/GPS). */
export function buildWorkPackageIcs(wp: WorkPackage, run: WorkPackageRun, stampIso = "2026-12-20T15:00:00Z"): string {
  const dtStamp = stampIso.replace(/[-:]/g, "").replace(/\.\d+Z$/, "Z");
  const lines: string[] = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//EAF Tracker//Work Packages Offline v2.4//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
  ];
  const emitEvent = (suffix: string, dateIso: string, summary: string, desc: string, alarm: boolean) => {
    if (!isValidWpIsoDate(dateIso)) return;
    const start = dateIso.replace(/-/g, "");
    const end = addDaysWpIso(dateIso, 1).replace(/-/g, "");
    lines.push("BEGIN:VEVENT");
    lines.push(`UID:${run.run_uid}-${suffix}@eaf-tracker.local`);
    lines.push(`DTSTAMP:${dtStamp}`);
    lines.push(`DTSTART;VALUE=DATE:${start}`);
    lines.push(`DTEND;VALUE=DATE:${end}`);
    lines.push(`SUMMARY:${icsEscape(summary)}`);
    lines.push("LOCATION:EAF INTERNAL");
    lines.push(`DESCRIPTION:${icsEscape(desc)}`);
    if (alarm) {
      lines.push("BEGIN:VALARM", "ACTION:DISPLAY", `DESCRIPTION:${icsEscape(summary)}`, "TRIGGER:-P1D", "END:VALARM");
    }
    lines.push("END:VEVENT");
  };
  emitEvent("prep", run.lead_start_date, `[WP] ${wp.name} — Prep Gate`, `Owner: ${wp.owner_role} | WP: ${wp.wp_uid} | Verdict: ${run.verdict}`, false);
  emitEvent("exec", run.target_date, `[WP] ${wp.name} — ${run.verdict}`, `Ready: ${run.ready_count}/${run.total_count} | Contention: ${run.contention_flags.length} | Hash: ${run.base_hash_ref}`, run.verdict === "NO_GO");
  lines.push("END:VCALENDAR");
  return lines.join("\r\n") + "\r\n";
}

export const INITIAL_ARCHETYPES: ArchetypeMeta[] = [
  { archetype_uid: "ARCH-L204", label: "L-204 VIPIR Package", curb_wt: 42, gvw: 55, payload: 13, tow_rating: 0 },
  { archetype_uid: "ARCH-DCP-F83", label: "DCP-F83 Penetrometer Kit", curb_wt: 38, gvw: 44, payload: 6, tow_rating: 0 },
  { archetype_uid: "ARCH-HMMWV", label: "HMMWV Utility Pool (SYN)", curb_wt: 5200, gvw: 7700, payload: 2500, tow_rating: 3400 },
];

export const INITIAL_WP_CATALOG: WpCatalogItem[] = [
  { uid: "SE-PRES-L204", kind: "equipment", label: "L-204 VIPIR Package Assembly", status: "FMC", on_hand: 1, location: "Tool Room › Rack A", archetype_uid: "ARCH-L204", cal_due_date: "2027-02-15", meter_type: "hours", meter_current: 42, meter_due: 100 },
  { uid: "BAT-DL123-3V", kind: "consumable", label: "DL 123 3V Lithium Battery Pack", status: "OK", on_hand: 3, location: "Tool Room › Cab B" },
  { uid: "BAT-MN1500", kind: "consumable", label: "MN1500 1.5V Alkaline Battery", status: "OK", on_hand: 12, location: "Tool Room › Cab B" },
  { uid: "CHEM-TTI735", kind: "consumable", label: "TT-I-735 Isopropyl Alcohol", status: "OK", on_hand: 2, location: "Tool Room › HazMat" },
  { uid: "KIT-DCP-F83", kind: "equipment", label: "DCP-F83 Dual-Mass Kit (Pelican 1720)", status: "FMC", on_hand: 1, location: "Bay 1 › PLT-DCP", archetype_uid: "ARCH-DCP-F83", cal_due_date: "2027-01-12", meter_type: "none" },
  { uid: "PLT-DCP", kind: "equipment", label: "PLT-DCP Pallet LOC-014..016", status: "FMC", on_hand: 1, location: "Bay 1 › LOC-014", cal_due_date: "2027-03-01" },
  { uid: "SE-PRES-F83", kind: "consumable", label: "MIL-PRF-131 Barrier / Tape / Oil", status: "OK", on_hand: 4, location: "Bay 1 › PLT-DCP" },
  { uid: "KIT-COMMON-SOP", kind: "tool_family", label: "Common Field PMCS & Wipe Kit", status: "FMC", on_hand: 2, location: "Tool Room › Shelf C" },
  { uid: "SYN-MT-01", kind: "equipment", label: "Utility Pool Truck 01 (SYN)", status: "FMC", on_hand: 1, location: "Lot A › Row 1", archetype_uid: "ARCH-HMMWV", meter_type: "miles", meter_current: 2450, meter_due: 6000, ero_sr: "—", sl3_waiver: "NONE" },
  { uid: "SYN-MT-02", kind: "equipment", label: "Utility Pool Truck 02 (SYN)", status: "FMC", on_hand: 1, location: "Lot A › Row 1", archetype_uid: "ARCH-HMMWV", meter_type: "miles", meter_current: 5980, meter_due: 6000, ero_sr: "—", sl3_waiver: "NONE" },
  { uid: "SYN-MT-03", kind: "equipment", label: "Utility Pool Truck 03 (SYN)", status: "NMCS", on_hand: 0, location: "Bay 3 › Rack 1", archetype_uid: "ARCH-HMMWV", meter_type: "miles", meter_current: 6120, meter_due: 6000, ero_sr: "ERO-SYN-041", nmcs_eta: "2027-01-22", sl3_waiver: "WAIVER-PENDING" },
];

export const INITIAL_WORK_PACKAGES: WorkPackage[] = [
  {
    wp_uid: "WP-FARP-BASE",
    name: "FARP Mission — Baseline",
    type: "training_mission",
    cadence: "DRILL",
    lead_time_days: 14,
    owner_role: "EAF_OPS_LEAD",
    target_dates: ["2027-01-16"],
    default_scale_params: { sites: 1, lanes: 1, teams: 1, days: 2 },
    notes: "Composite DAG composing L-204 (SE-PRES-L204), DCP-F83 (KIT-DCP-F83 / PLT-DCP / SE-PRES-F83), and common kit.",
  },
  {
    wp_uid: "WP-L204-MOD",
    name: "L-204 VIPIR Preservation Module",
    type: "pack_out",
    cadence: "MONTHLY",
    lead_time_days: 7,
    owner_role: "TOOL_CUST",
    target_dates: ["2027-01-12"],
    notes: "Grounded in VIPIR-Preservation-Checklist-L204.pdf (SE-PRES-L204). 28-day Level I inspection.",
  },
  {
    wp_uid: "WP-DCP-MOD",
    name: "DCP-F83 Site-Assessment Module",
    type: "pack_out",
    cadence: "MONTHLY",
    lead_time_days: 10,
    owner_role: "SOILS_TECH",
    target_dates: ["2027-01-18"],
    notes: "Grounded in DCP-Preservation-Checklist-F83.pdf (SE-PRES-F83) & KIT-DCP-F83 / PLT-DCP.",
  },
  {
    wp_uid: "WP-COMMON-KIT",
    name: "Common Expeditionary PMCS Kit",
    type: "monthly_pmcs",
    cadence: "MONTHLY",
    lead_time_days: 5,
    owner_role: "MECH_LEAD",
    target_dates: ["2027-01-03"],
    notes: "Fixed baseline consumables & cleaning kit shared across mission packages.",
  },
  {
    wp_uid: "WP-FARP-HEAVY",
    name: "FARP Mission — Heavy (Variant)",
    type: "annual_exercise",
    cadence: "QUARTERLY",
    lead_time_days: 14,
    owner_role: "EAF_OPS_LEAD",
    parent_wp_uid: "WP-FARP-BASE",
    target_dates: ["2027-01-20"],
    default_scale_params: { sites: 2, lanes: 1, teams: 2, days: 3 },
    variant_overrides: [
      { op: "add", patch: { req_uid: "WPR-0201", kind: "pool_archetype", ref_uid: "ARCH-HMMWV", qty_req: 2, selection_policy: "lowest_usage_furthest_pm", min_status: "FMC", criticality: "go_no_go", notes: "Pool request (GAP-3)" } },
    ],
    notes: "Delta-only variant inheriting WP-FARP-BASE.",
  },
];

export const INITIAL_WP_REQUIREMENTS: WorkPackageRequirement[] = [
  { req_uid: "WPR-0001", wp_uid: "WP-FARP-BASE", kind: "sub_package", ref_uid: "WP-L204-MOD", qty_req: 1, min_status: "FMC", criticality: "go_no_go" },
  { req_uid: "WPR-0002", wp_uid: "WP-FARP-BASE", kind: "sub_package", ref_uid: "WP-DCP-MOD", qty_req: 1, min_status: "FMC", criticality: "go_no_go" },
  { req_uid: "WPR-0003", wp_uid: "WP-FARP-BASE", kind: "sub_package", ref_uid: "WP-COMMON-KIT", qty_req: 1, scale_rule: { scale_basis: "fixed", multiplier: 1, min_qty: 1, round_mode: "exact" }, min_status: "IN_STOCK", criticality: "degraded" },
  { req_uid: "WPR-0101", wp_uid: "WP-L204-MOD", kind: "equipment", ref_uid: "SE-PRES-L204", qty_req: 1, scale_rule: { scale_basis: "per_site", multiplier: 1, min_qty: 1, round_mode: "ceil", spare_qty: 0 }, min_status: "CALIBRATED", criticality: "go_no_go" },
  { req_uid: "WPR-0102", wp_uid: "WP-L204-MOD", kind: "consumable", ref_uid: "BAT-DL123-3V", qty_req: 2, scale_rule: { scale_basis: "per_site", multiplier: 1, min_qty: 2, round_mode: "ceil", spare_qty: 1, attrition_pct: 10 }, min_status: "IN_STOCK", criticality: "degraded" },
  { req_uid: "WPR-0103", wp_uid: "WP-L204-MOD", kind: "consumable", ref_uid: "CHEM-TTI735", qty_req: 1, min_status: "IN_STOCK", criticality: "nice_to_have" },
  { req_uid: "WPR-0111", wp_uid: "WP-DCP-MOD", kind: "equipment", ref_uid: "KIT-DCP-F83", qty_req: 1, scale_rule: { scale_basis: "per_site", multiplier: 1, min_qty: 1, round_mode: "ceil", spare_qty: 0 }, min_status: "CALIBRATED", criticality: "go_no_go" },
  { req_uid: "WPR-0112", wp_uid: "WP-DCP-MOD", kind: "equipment", ref_uid: "PLT-DCP", qty_req: 1, min_status: "FMC", criticality: "go_no_go" },
  { req_uid: "WPR-0113", wp_uid: "WP-DCP-MOD", kind: "consumable", ref_uid: "SE-PRES-F83", qty_req: 2, min_status: "IN_STOCK", criticality: "degraded" },
  { req_uid: "WPR-0121", wp_uid: "WP-COMMON-KIT", kind: "tool_family", ref_uid: "KIT-COMMON-SOP", qty_req: 1, scale_rule: { scale_basis: "fixed", multiplier: 1, min_qty: 1, round_mode: "exact" }, min_status: "IN_STOCK", criticality: "degraded" },
];
