/** Single canonical human-label formatter for backend enums and operator fields.
 * Reused across all views - zero duplicated switch maps. */

const ENUM_LABELS: Record<string, string> = {
  // Basis / provenance classes
  military_nsn_verified: "Verified NSN",
  nsn_proxy_verified: "Verified Proxy NSN",
  commercial_verified: "Verified Commercial",
  oem_verified: "Verified OEM",
  unit_serial: "Unit Serial",
  nsn_not_carried: "NSN Not Carried",
  commercial_proxy: "Commercial Equivalent",
  commercial_equivalent: "Commercial Equivalent",
  part_number_verified: "Verified Part Number",
  oem_part_verified: "Verified OEM Part",
  local_control: "Local Control",
  local_control_number: "Local Control Number",
  manual_entry: "Manual Entry",
  unverified: "Unverified",
  proxy: "Proxy",

  // Verification / stock / readiness statuses
  in_stock: "In Stock",
  out_of_stock: "Out of Stock",
  missing: "Missing",
  unserviceable: "Unserviceable",
  serviceable: "Serviceable",
  fmc: "FMC",
  pmc: "PMC",
  nmc: "NMC",
  nmcm: "NMCM",
  nmcs: "NMCS",
  hold: "HOLD",
  calibrated: "Calibrated",
  settled: "Settled",
  provisional: "Provisional",
  verified: "Verified",
  damaged: "Damaged",
  short: "Short",
  shortfall: "Shortfall",
  present: "Present",
  disposed: "Disposed",
  unknown: "Unknown",
  pending: "Pending",
  on_order: "On Order",
  in_repair: "In Repair",
  condemned: "Condemned",
  ready: "Ready",
  degraded: "Degraded",
  critical: "Critical",
  go_no_go: "Go / No-Go",
  nice_to_have: "Optional",
  unlocated: "Unlocated",
  located: "Located",

  // Operator roles (MMP / work packages)
  tool_cust: "Tool Custodian",
  mech_lead: "Mechanic Lead",
  supply_clk: "Supply Clerk",
  pltsgt: "Platoon Sergeant",
  ops_lead: "Ops Lead",
  tool_custodian: "Tool Custodian",

  // MMP priorities and categories
  p1_crit: "P1 Critical",
  p2_high: "P2 High",
  p3_norm: "P3 Normal",
  p4_low: "P4 Low",
  turn_in: "Turn-In",
  service: "Service",
  fsmao: "FSMAO",
  pmcs: "PMCS",
  cal: "Calibration",

  // Work package snapshot reason codes
  down_asset: "Asset Down",
  cal_expired: "Calibration Expired",
  cal_expiring: "Calibration Expiring",
  meter_overdue: "Meter Overdue",
  part_short: "Part Short",
  orphan_link: "Unlinked Requirement",

  // Settlement / authority sources
  human_review: "Human Review",
  operator_confirmed: "Operator Confirmed",
  auto_matched: "Auto-Matched",
  source_register: "Source Register",
  pack_import: "Pack Import",
  supply_catalog: "Supply Catalog",

  // Media relations & rendition states (IP-3 shared label layer)
  depicts: "Depicts",
  documents: "Documents",
  evidences: "Evidence for",
  stand_in: "Illustration",
  provisional_proxy: "Provisional Illustration",
  canonical: "Canonical",
  published: "Published",
  unpublished: "Unpublished",
  not_embedded: "Outline Only",
  own: "Owned Rendition",
  analogue_own: "Analogue Own",
  analogue_proxy: "Analogue Proxy",
  own_partial: "Partially Owned",
  photo_possible: "Photo Possible",
  unofficial: "Unofficial",
  complete: "Complete",
  none: "None",
};

const ACRONYMS = new Set([
  "NSN",
  "FSC",
  "FMC",
  "PMC",
  "NMC",
  "NMCM",
  "NMCS",
  "PN",
  "ID",
  "OEM",
  "TCP",
  "NAMP",
  "MMP",
  "TAMCN",
  "NIIN",
  "SL",
  "II",
  "III",
  "IV",
]);

const CONDITION_LABELS: Record<string, string> = {
  A: "A - Serviceable (New/Ready)",
  B: "B - Serviceable (Used)",
  C: "C - Priority Issue",
  D: "D - Damaged / Test Required",
  F: "F - Unserviceable (Repairable)",
  H: "H - Unserviceable (Condemned)",
};

export const CONDITION_CODE_OPTIONS: ReadonlyArray<{ value: string; label: string }> = [
  { value: "", label: "Unassigned" },
  ...Object.entries(CONDITION_LABELS).map(([value, label]) => ({ value, label })),
];

/** Work-package run verdicts (the Work Packages panel's badge labels). */
export const VERDICT_LABELS: Record<string, string> = {
  GO: "GO",
  AT_RISK: "AT RISK",
  NO_GO: "NO-GO",
};

/** Triage decision statuses (the Triage queue's decision labels). */
export const TRIAGE_STATUS_LABELS: Record<string, string> = {
  assigned: "Bay Assigned",
  unverified: "Unverified",
  duplicate: "Duplicate",
  deferred: "Deferred",
  damaged: "Damaged",
};

/** Decision act kinds (CP-17: the served decision act's labels). */
export const DECISION_KIND_LABELS: Record<string, string> = {
  order: "Order",
  transfer: "Transfer",
  accept: "Accept",
};

/** Loaner urgency bands (the Custody loaner table's badge labels). */
export const LOANER_URGENCY_LABELS: Record<string, string> = {
  nominal: "Nominal",
  amber_4h: "Due within 4 hours",
  red_overdue: "Overdue",
};

/** Custody event kinds (the Custody event rows' kind labels). */
export const CUSTODY_EVENT_KIND_LABELS: Record<string, string> = {
  checkout: "Checked out",
  return: "Returned",
  flag_broken: "Flagged broken",
  transfer: "Transfer",
  loan: "Loan",
  subcustody: "Subcustody",
  replacement_issue: "Replacement issued",
};

/** Requisition states (the Sessions receipt form's requisition labels
 * and SN-11's pipeline states on the Triage requisition list). */
export const REQUISITION_STATE_LABELS: Record<string, string> = {
  draft: "Draft",
  requested: "Requested",
  raised: "Raised",
  ordered: "Ordered",
  referred: "Referred",
  in_transit: "In Transit",
  received: "Received",
  cancelled: "Cancelled",
};

/** I/O batch sources (the I/O audit log's source labels). */
export const IO_SOURCE_LABELS: Record<string, string> = {
  paper_ai: "Paper / AI paste",
  notes: "Notes paste",
  excel_paste: "Excel paste",
  grid: "Count grid",
  undo: "Undo",
};

/** I/O staged-row warning flags (the Smart Paste staging table's flag labels). */
export const IO_FLAG_LABELS: Record<string, string> = {
  AMBIGUOUS: "Ambiguous match",
  DUPLICATE: "Duplicate",
  BLANK_VS_ZERO: "Blank or zero",
  NEGATIVE: "Negative quantity",
  NON_NUMERIC: "Non-numeric quantity",
  LARGE_DELTA: "Large delta",
};

/** I/O count-cell states (the count grid's and staging table's state labels). */
export const IO_CELL_STATE_LABELS: Record<string, string> = {
  skip: "Not counted",
  zero: "Zero, missing",
  qty: "Counted",
};

/** MRO pick-path queue item statuses (the pick-path form's row and peek labels). */
export const MRO_STATUS_LABELS: Record<string, string> = {
  in_crib: "In Crib",
  issued: "Issued",
  missing: "Missing",
  cal_hold: "Cal Hold",
};

/** Readiness pivot columns (the Readiness pivot's column labels). */
export const READINESS_COL_LABELS: Record<string, string> = {
  nominal: "Nominal",
  missing_status: "Missing Status",
  awaiting_order: "Awaiting Order",
  count_vs_design: "Count vs Design",
  shipped_zero: "Shipped Zero",
};

/** Map view modes (the MapView mode control's labels). */
export const MAP_MODE_LABELS: Record<string, string> = {
  board: "Board",
  walk: "Walk",
  picture: "Picture",
};

/** Picture sub-modes (the graph is a mode of the picture). */
export const MAP_PICTURE_LABELS: Record<string, string> = {
  media: "Picture",
  graph: "Graph",
};

export function hasDisplayValue(raw: unknown): boolean {
  if (raw === null || raw === undefined) return false;
  const s = String(raw).trim();
  if (!s) return false;
  const lower = s.toLowerCase();
  return lower !== "null" && lower !== "undefined" && lower !== "not set";
}

export function cleanText(raw: unknown): string {
  return hasDisplayValue(raw) ? String(raw).trim() : "";
}

export function humanLabel(raw: unknown): string {
  const s = cleanText(raw);
  if (!s) return "";
  const lower = s.toLowerCase();
  if (ENUM_LABELS[lower]) return ENUM_LABELS[lower];

  // Fallback for snake_case or SCREAMING_CASE tokens: convert underscores to spaces and title-case
  if (s.includes("_") || /^[A-Z][A-Z0-9-]{2,}$/.test(s)) {
    return s
      .split(/[_\s]+/)
      .filter(Boolean)
      .map((word) => {
        const up = word.toUpperCase();
        if (ACRONYMS.has(up)) return up;
        return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
      })
      .join(" ");
  }

  return s;
}

/** A served location name with its provenance qualifier struck: a
 * trailing parenthetical carrying the word "proxy" names how the
 * dimension was derived, not the place, and provenance does not
 * stand on the face (RP-373). The name otherwise stands as served. */
export function displayLocationName(raw: unknown): string {
  const s = cleanText(raw);
  if (!s) return "";
  return s.replace(/\s*\(([^()]*\bproxy\b[^()]*)\)\s*$/i, (_m, inner: string) => {
    const kept = inner.replace(/\bproxy\b/gi, "").replace(/\s+/g, " ").trim();
    return kept ? ` (${kept})` : "";
  });
}

/** A stored condition note served as face text: the note stands as
 * semicolon-separated stored tokens, and each token the label maps
 * name (a status code, a verification class) reads through the map;
 * free tokens (an ERO number, a plain word) stand as stored. */
export function formatConditionNote(raw: unknown): string {
  const s = cleanText(raw);
  if (!s) return "";
  return s
    .split(";")
    .map((part) => {
      const token = part.trim();
      if (!token) return token;
      const lower = token.toLowerCase();
      if (ENUM_LABELS[lower]) return ENUM_LABELS[lower];
      if (token.includes("_")) return humanLabel(token);
      return token;
    })
    .filter(Boolean)
    .join("; ");
}

export function formatConditionCode(raw: unknown): string {
  const s = cleanText(raw).toUpperCase();
  if (!s) return "";
  return CONDITION_LABELS[s] ?? s;
}

/** Build a clean provenance phrase with zero dangling commas or truncated clauses. */
export function formatProvenance(
  basisClass: unknown,
  verificationStatus: unknown,
  settledBy: unknown
): string {
  const parts: string[] = [];
  const basis = humanLabel(basisClass);
  const status = humanLabel(verificationStatus);
  const settled = humanLabel(settledBy);
  if (basis) parts.push(basis);
  if (status && status.toLowerCase() !== basis.toLowerCase()) parts.push(status);
  if (settled) parts.push(`Settled by ${settled}`);
  return parts.join(", ");
}
