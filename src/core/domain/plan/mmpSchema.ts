import { csvEscape, splitDelimitedLine } from "../../utils/csv";
import { addDaysIso, formatIcsDtStamp, icsEscape, isValidIsoDate } from "../../utils/dates";
import { downloadBlob } from "../../utils/download";

/** Canonical MMP Tasks Schema, Parser, Recurrence, RFC 5545 .ics Builder & Roll-Up (G-C4 v2.3).
 * Strict 11-column ops-mmp-tasks-v1 contract; fail-fast SCHEMA_MISMATCH; zero PII/GPS/addresses. */

export const MMP_SCHEMA_VERSION = "ops-mmp-tasks-v1";

export const MMP_COLUMNS = [
  "task_uid",
  "title",
  "category",
  "cadence",
  "due_date",
  "owner_role",
  "status",
  "linked_asset_or_loc_uid",
  "linked_item_uid",
  "priority",
  "notes",
] as const;

export type MmpCategory = "PMCS" | "CAL" | "FSMAO" | "INVENTORY" | "TURN_IN" | "SAFETY" | "FACILITY";
export type MmpCadence = "ONCE" | "DAILY" | "WEEKLY" | "DRILL" | "MONTHLY" | "QUARTERLY" | "SEMIANNUAL" | "ANNUAL";
export type MmpStatus = "BACKLOG" | "THIS_DRILL" | "IN_PROGRESS" | "HOLD_PARTS" | "DONE_VERIFIED";
export type MmpPriority = "P1_CRIT" | "P2_HIGH" | "P3_NORM" | "P4_LOW";

export interface MmpTask {
  task_uid: string;
  title: string;
  category: MmpCategory;
  cadence: MmpCadence;
  due_date: string;
  owner_role: string;
  status: MmpStatus;
  linked_asset_or_loc_uid: string;
  linked_item_uid: string;
  priority: MmpPriority;
  notes: string;
  /** Optional usage-based PMCS fields (GAP-2). */
  meter_type?: "miles" | "hours" | "fuel" | "none";
  meter_current?: number;
  meter_due?: number;
  /** Optional pack extension fields (GAP-4). */
  ero_sr?: string;
  nmcs_eta?: string;
  sl3_waiver?: string;
  /** The procedure this task blocks, named on blocked rows (SN-12's
   * Requirement Link): standing only on tasks whose standing blocks
   * the named procedure. */
  requirement_ref?: string;
}

/** The served priority record (SN-12): priorities are data with an
 * author and a date, not a sort order chosen at the board. The record
 * ranks the priorities; the board orders its cards by it. */
export interface MmpPriorityRecord {
  priority: MmpPriority;
  author: string;
  date: string;
  basis: string;
}

export const MMP_PRIORITY_RECORD: readonly MmpPriorityRecord[] = [
  { priority: "P1_CRIT", author: "Maintenance Chief", date: "2026-12-15", basis: "Safety and calibration holds outrank all scheduled work." },
  { priority: "P2_HIGH", author: "Maintenance Chief", date: "2026-12-15", basis: "Drill-weekend readiness work and parts holds." },
  { priority: "P3_NORM", author: "Maintenance Chief", date: "2026-12-15", basis: "Routine programme work at its cadence." },
  { priority: "P4_LOW", author: "Maintenance Chief", date: "2026-12-15", basis: "Work that rides along when the board is clear." },
] as const;

export function mmpPriorityRank(
  priority: MmpPriority,
  record: readonly MmpPriorityRecord[] = MMP_PRIORITY_RECORD,
): number {
  const idx = record.findIndex((r) => r.priority === priority);
  return idx < 0 ? record.length : idx;
}

/** Order tasks by the served priority record, then due date, then uid. */
export function sortTasksByPriorityRecord(
  tasks: readonly MmpTask[],
  record: readonly MmpPriorityRecord[] = MMP_PRIORITY_RECORD,
): MmpTask[] {
  return [...tasks].sort(
    (a, b) =>
      mmpPriorityRank(a.priority, record) - mmpPriorityRank(b.priority, record) ||
      a.due_date.localeCompare(b.due_date) ||
      a.task_uid.localeCompare(b.task_uid),
  );
}

export interface MmpColumnDef {
  key: MmpStatus;
  num: number;
  label: string;
  shortLabel: string;
}

export const MMP_KANBAN_COLUMNS: readonly MmpColumnDef[] = [
  { key: "BACKLOG", num: 1, label: "Backlog / Upcoming", shortLabel: "Backlog" },
  { key: "THIS_DRILL", num: 2, label: "This Drill", shortLabel: "Drill" },
  { key: "IN_PROGRESS", num: 3, label: "In Progress", shortLabel: "Active" },
  { key: "HOLD_PARTS", num: 4, label: "Awaiting Parts / Hold", shortLabel: "Hold" },
  { key: "DONE_VERIFIED", num: 5, label: "Done / Verified", shortLabel: "Done" },
] as const;

export const ALLOWED_CATEGORIES: readonly MmpCategory[] = ["PMCS", "CAL", "FSMAO", "INVENTORY", "TURN_IN", "SAFETY", "FACILITY"];
export const ALLOWED_CADENCES: readonly MmpCadence[] = ["ONCE", "DAILY", "WEEKLY", "DRILL", "MONTHLY", "QUARTERLY", "SEMIANNUAL", "ANNUAL"];
export const ALLOWED_STATUSES: readonly MmpStatus[] = ["BACKLOG", "THIS_DRILL", "IN_PROGRESS", "HOLD_PARTS", "DONE_VERIFIED"];

/** The hold status by name: surfaces compare against this home
 * rather than restating the stored literal. */
export const MMP_HOLD_STATUS: MmpStatus = "HOLD_PARTS";
export const ALLOWED_PRIORITIES: readonly MmpPriority[] = ["P1_CRIT", "P2_HIGH", "P3_NORM", "P4_LOW"];

export { isValidIsoDate };

export function isTaskOverdue(task: MmpTask, refDate: string): boolean {
  return task.status !== "DONE_VERIFIED" && isValidIsoDate(task.due_date) && task.due_date < refDate;
}

export function mmpDotTone(task: MmpTask, refDate: string): "crit" | "warn" | "ok" | "muted" {
  if (task.status === "DONE_VERIFIED") return "ok";
  if (isTaskOverdue(task, refDate) || task.priority === "P1_CRIT") return "crit";
  if (task.status === "HOLD_PARTS" || task.priority === "P2_HIGH") return "warn";
  return "muted";
}

export interface MmpParseResult {
  ok: boolean;
  errorCode?: "SCHEMA_MISMATCH" | "INVALID_DATE";
  errorMessage?: string;
  tasks: MmpTask[];
}

/** Strict fail-fast parser for canonical 11-column .csv / .tsv (ops-mmp-tasks-v1). */
export function parseMmpDelimited(rawText: string): MmpParseResult {
  const cleaned = rawText.replace(/^\uFEFF/, "").trim();
  if (!cleaned) {
    return { ok: false, errorCode: "SCHEMA_MISMATCH", errorMessage: "Empty input.", tasks: [] };
  }
  const lines = cleaned.split(/\r?\n/).filter((l) => l.trim().length > 0);
  const delim: "\t" | "," = lines[0].includes("\t") ? "\t" : ",";
  const headerCells = splitDelimitedLine(lines[0], delim).map((h) => h.toLowerCase());
  const seenHeaders = new Set<string>();
  for (const h of headerCells) {
    if (seenHeaders.has(h)) {
      return { ok: false, errorCode: "SCHEMA_MISMATCH", errorMessage: `Duplicate header "${h}".`, tasks: [] };
    }
    seenHeaders.add(h);
  }
  const colIdx = new Map<string, number>();
  for (const req of MMP_COLUMNS) {
    const idx = headerCells.indexOf(req);
    if (idx < 0) {
      return {
        ok: false,
        errorCode: "SCHEMA_MISMATCH",
        errorMessage: `Missing canonical column "${req}" (expected 11 headers: ${MMP_COLUMNS.join(", ")}).`,
        tasks: [],
      };
    }
    colIdx.set(req, idx);
  }

  const seenUids = new Set<string>();
  const tasks: MmpTask[] = [];
  for (let i = 1; i < lines.length; i++) {
    const cells = splitDelimitedLine(lines[i], delim);
    const get = (k: (typeof MMP_COLUMNS)[number]) => (cells[colIdx.get(k) ?? -1] ?? "").trim();
    const uid = get("task_uid");
    if (!uid) {
      return { ok: false, errorCode: "SCHEMA_MISMATCH", errorMessage: `Row ${i + 1}: empty task_uid.`, tasks: [] };
    }
    if (seenUids.has(uid)) {
      return { ok: false, errorCode: "SCHEMA_MISMATCH", errorMessage: `Row ${i + 1}: duplicate task_uid "${uid}".`, tasks: [] };
    }
    seenUids.add(uid);
    const title = get("title");
    if (!title) {
      return { ok: false, errorCode: "SCHEMA_MISMATCH", errorMessage: `Row ${i + 1}: empty title.`, tasks: [] };
    }
    const category = get("category").toUpperCase() as MmpCategory;
    if (!ALLOWED_CATEGORIES.includes(category)) {
      return { ok: false, errorCode: "SCHEMA_MISMATCH", errorMessage: `Row ${i + 1}: invalid category "${category}".`, tasks: [] };
    }
    const cadence = get("cadence").toUpperCase() as MmpCadence;
    if (!ALLOWED_CADENCES.includes(cadence)) {
      return { ok: false, errorCode: "SCHEMA_MISMATCH", errorMessage: `Row ${i + 1}: invalid cadence "${cadence}".`, tasks: [] };
    }
    const dueDate = get("due_date");
    if (!isValidIsoDate(dueDate)) {
      return { ok: false, errorCode: "INVALID_DATE", errorMessage: `Row ${i + 1}: invalid due_date "${dueDate}" (use YYYY-MM-DD).`, tasks: [] };
    }
    const ownerRole = get("owner_role");
    if (!ownerRole) {
      return { ok: false, errorCode: "SCHEMA_MISMATCH", errorMessage: `Row ${i + 1}: empty owner_role.`, tasks: [] };
    }
    const status = get("status").toUpperCase() as MmpStatus;
    if (!ALLOWED_STATUSES.includes(status)) {
      return { ok: false, errorCode: "SCHEMA_MISMATCH", errorMessage: `Row ${i + 1}: invalid status "${status}".`, tasks: [] };
    }
    const priority = get("priority").toUpperCase() as MmpPriority;
    if (!ALLOWED_PRIORITIES.includes(priority)) {
      return { ok: false, errorCode: "SCHEMA_MISMATCH", errorMessage: `Row ${i + 1}: invalid priority "${priority}".`, tasks: [] };
    }
    tasks.push({
      task_uid: uid,
      title: title.slice(0, 96),
      category,
      cadence,
      due_date: dueDate,
      owner_role: ownerRole,
      status,
      linked_asset_or_loc_uid: get("linked_asset_or_loc_uid"),
      linked_item_uid: get("linked_item_uid"),
      priority,
      notes: get("notes").slice(0, 280),
    });
  }
  return { ok: true, tasks };
}

export function serializeMmpDelimited(tasks: MmpTask[], format: "tsv" | "csv"): string {
  const delim = format === "tsv" ? "\t" : ",";
  const header = MMP_COLUMNS.join(delim);
  const lines = tasks.map((t) =>
    MMP_COLUMNS.map((col) => {
      const v = String(t[col] ?? "");
      if (format === "tsv") {
        const clean = v.replace(/[\t\r\n]+/g, " ");
        return /^[=+\-@\t\r]/.test(clean) ? `'${clean}` : clean;
      }
      return csvEscape(v);
    }).join(delim),
  );
  return (format === "csv" ? "\uFEFF" : "") + [header, ...lines].join("\n");
}

/** Deterministic RFC 5545 .ics calendar export (zero PII / street addresses / GPS). */
export function buildMmpIcs(tasks: MmpTask[], stampIso = "2026-12-20T15:00:00Z"): string {
  const dtStamp = formatIcsDtStamp(stampIso);
  const lines: string[] = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Ops Tracker//MMP Offline Calendar v2.3//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
  ];
  for (const t of tasks) {
    if (!isValidIsoDate(t.due_date)) continue;
    const start = t.due_date.replace(/-/g, "");
    const end = addDaysIso(t.due_date, 1).replace(/-/g, "");
    const loc = t.linked_asset_or_loc_uid || "INTERNAL";
    const desc = [
      `Category: ${t.category}`,
      `Role: ${t.owner_role}`,
      `Status: ${t.status}`,
      t.linked_asset_or_loc_uid ? `Node: ${t.linked_asset_or_loc_uid}` : "",
      t.linked_item_uid ? `Item: ${t.linked_item_uid}` : "",
      t.notes ? `Note: ${t.notes}` : "",
    ]
      .filter(Boolean)
      .join("; ");
    lines.push("BEGIN:VEVENT");
    lines.push(`UID:${t.task_uid}@tracker.local`);
    lines.push(`DTSTAMP:${dtStamp}`);
    lines.push(`DTSTART;VALUE=DATE:${start}`);
    lines.push(`DTEND;VALUE=DATE:${end}`);
    lines.push(`SUMMARY:${icsEscape(`[${t.category}] ${t.title}`)}`);
    lines.push(`LOCATION:${icsEscape(loc)}`);
    lines.push(`DESCRIPTION:${icsEscape(desc)}`);
    lines.push(`CATEGORIES:${icsEscape(t.category)}`);
    if (t.priority === "P1_CRIT" || t.category === "CAL") {
      lines.push("BEGIN:VALARM");
      lines.push("ACTION:DISPLAY");
      lines.push(`DESCRIPTION:${icsEscape(t.title)}`);
      lines.push("TRIGGER:-P1D");
      lines.push("END:VALARM");
    }
    lines.push("END:VEVENT");
  }
  lines.push("END:VCALENDAR");
  return lines.join("\r\n") + "\r\n";
}

export function triggerBlobDownload(filename: string, content: string, mime: string): void {
  downloadBlob(content, filename, mime);
}

/** Exception dot roll-up by spatial node / asset ID. */
export function buildNodeExceptionMap(tasks: MmpTask[], refDate: string): Map<string, { overdue: number; hold: number }> {
  const out = new Map<string, { overdue: number; hold: number }>();
  for (const t of tasks) {
    if (t.status === "DONE_VERIFIED") continue;
    const ovd = isTaskOverdue(t, refDate);
    const hold = t.status === "HOLD_PARTS";
    if (!ovd && !hold) continue;
    for (const key of [t.linked_asset_or_loc_uid, t.linked_item_uid]) {
      if (!key) continue;
      const cur = out.get(key) ?? { overdue: 0, hold: 0 };
      if (ovd) cur.overdue += 1;
      if (hold) cur.hold += 1;
      out.set(key, cur);
    }
  }
  return out;
}

export const INITIAL_MMP_TASKS: MmpTask[] = [
  {
    task_uid: "MMP-CAL-014",
    title: "Quarterly torque wrench calibration check",
    category: "CAL",
    cadence: "QUARTERLY",
    due_date: "2026-12-18",
    owner_role: "TOOL_CUST",
    status: "THIS_DRILL",
    linked_asset_or_loc_uid: "Tool Room",
    linked_item_uid: "ITM-01200",
    priority: "P1_CRIT",
    notes: "Overdue - hold issue until TM sticker verified.",
  },
  {
    task_uid: "MMP-PMCS-002",
    title: "Primary asset #1 hydraulic line & pin visual PMCS",
    category: "PMCS",
    cadence: "DRILL",
    due_date: "2026-12-20",
    owner_role: "MECH_LEAD",
    status: "IN_PROGRESS",
    linked_asset_or_loc_uid: "Bay 1",
    linked_item_uid: "ITM-01484",
    priority: "P2_HIGH",
    notes: "Verify safety pin seating before load test.",
  },
  {
    task_uid: "MMP-INV-007",
    title: "CPTL Trio wall-to-wall socket recount",
    category: "INVENTORY",
    cadence: "MONTHLY",
    due_date: "2026-12-21",
    owner_role: "SUPPLY_CLK",
    status: "THIS_DRILL",
    linked_asset_or_loc_uid: "CPTL Trio",
    linked_item_uid: "ITM-00989",
    priority: "P2_HIGH",
    notes: "Reconcile 3/4 in drive 12pt count delta.",
  },
  {
    task_uid: "MMP-TURN-019",
    title: "Await replacement 3/4 in ratchet pawl kit",
    category: "TURN_IN",
    cadence: "ONCE",
    due_date: "2026-12-22",
    owner_role: "SUPPLY_CLK",
    status: "HOLD_PARTS",
    linked_asset_or_loc_uid: "Tool Room",
    linked_item_uid: "ITM-01058",
    priority: "P2_HIGH",
    notes: "Pending supply dock receipt voucher.",
    requirement_ref: "Tool Room turn-in procedure",
  },
  {
    task_uid: "MMP-FSMAO-005",
    title: "P-485 closeout & signed hand-receipt sweep",
    category: "FSMAO",
    cadence: "QUARTERLY",
    due_date: "2026-12-28",
    owner_role: "PLTSGT",
    status: "BACKLOG",
    linked_asset_or_loc_uid: "Bay 1",
    linked_item_uid: "",
    priority: "P3_NORM",
    notes: "Prepare signed binder before Q1 checkpoint.",
  },
  {
    task_uid: "MMP-FAC-011",
    title: "YARD-06 matting panel banding inspection",
    category: "FACILITY",
    cadence: "MONTHLY",
    due_date: "2026-12-19",
    owner_role: "MECH_LEAD",
    status: "DONE_VERIFIED",
    linked_asset_or_loc_uid: "YARD-06",
    linked_item_uid: "ITM-00612",
    priority: "P4_LOW",
    notes: "Verified & banded 12 panels; signed off.",
  },
  {
    task_uid: "MMP-SAFE-008",
    title: "Tool Room lockout/tagout tag audit",
    category: "SAFETY",
    cadence: "SEMIANNUAL",
    due_date: "2026-12-26",
    owner_role: "TOOL_CUST",
    status: "BACKLOG",
    linked_asset_or_loc_uid: "Tool Room",
    linked_item_uid: "",
    priority: "P3_NORM",
    notes: "Replace worn red hold tags.",
  },
];
