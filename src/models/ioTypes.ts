// OH-01 S2 Canonical Single Model Home (consolidated from src/themes/g-c4-unified/io/ioTypes.ts)
// Layer: models (leaf package, zero imports from adapters/themes/features)

/** Round 2 I/O Round-Trip Types, Catalog Builder & Export Profiles (G-C4 v2.1).
 * Pure offline file:// TypeScript - zero SQL, zero CDN, zero SheetJS 0.18.5. */
import groupedRawByPack from "virtual:pack-data/grouped-families-v2.1";
function selectPackScoped<T>(byPack: Record<string, T> | null | undefined, id: string | null | undefined): T | null {
  if (!byPack || !id) return null;
  const k = id.trim().toLowerCase().replace(/_/g, "-");
  return Object.prototype.hasOwnProperty.call(byPack, k) ? byPack[k] : null;
}

export type IoCellState = "skip" | "zero" | "qty";
export type IoCommitSource = "paper_ai" | "notes" | "excel_paste" | "grid" | "undo";
export type IoWarningFlag =
  | "AMBIGUOUS"
  | "DUPLICATE"
  | "BLANK_VS_ZERO"
  | "NEGATIVE"
  | "NON_NUMERIC"
  | "LARGE_DELTA";

export interface IoCatalogItem {
  id: string;
  anchorId: string;
  etchedId: string;
  name: string;
  familyId: string;
  room: string;
  pickOrder: number;
  bookQty: number;
  unit: string;
  status: "present" | "missing" | "issued" | "cal_hold";
  critical: boolean;
}

export interface IoCountEntry {
  state: IoCellState;
  qty: number | null;
  note: string;
}

export interface BaselineSnapshot {
  snapshotId: string;
  createdAt: string;
  label: string;
  bookQtys: Record<string, number>;
}

export interface MatchCandidate {
  item: IoCatalogItem;
  confidence: number;
  reason: "exact" | "normalized" | "fuzzy";
}

export interface StagedImportRow {
  rowNum: number;
  sourceText: string;
  rawQtyText: string;
  rawNote: string;
  candidates: MatchCandidate[];
  selectedItemId: string | null;
  confidence: number;
  afterState: IoCellState;
  afterQty: number | null;
  flags: IoWarningFlag[];
  duplicateGroup?: string;
  duplicateResolution?: "keep_first" | "keep_last" | "sum";
  included: boolean;
  rejectReason: string;
}

export interface AuditDiffItem {
  itemId: string;
  anchorId: string;
  name: string;
  beforeState: IoCellState;
  beforeQty: number | null;
  afterState: IoCellState;
  afterQty: number | null;
  variance: number | null;
}

export interface AuditBatchEntry {
  batchId: string;
  timestamp: string;
  sourceMode: IoCommitSource;
  operatorLabel: string;
  rowCount: number;
  note: string;
  reversesBatchId?: string;
  undoneByBatchId?: string;
  diffs: AuditDiffItem[];
}

export interface IoExportProfile {
  id: string;
  label: string;
  description: string;
  columns: Array<"anchorId" | "itemId" | "etchedId" | "name" | "room" | "beforeQty" | "afterQty" | "variance" | "status" | "batchId" | "timestamp" | "note">;
}

export const EXPORT_PROFILES: IoExportProfile[] = [
  {
    id: "tool_crib_tab",
    label: "Tool Crib Tab",
    description: "Matches canonical tool crib hand-receipt column order (ID first).",
    columns: ["itemId", "etchedId", "name", "room", "beforeQty", "afterQty", "variance", "status", "note"],
  },
  {
    id: "canonical_hand_receipt",
    label: "Canonical Hand Receipt",
    description: "Compact anchor-keyed patch for scattered Excel tabs.",
    columns: ["anchorId", "itemId", "etchedId", "afterQty", "status", "batchId", "timestamp"],
  },
  {
    id: "p485_discrepancy_delta",
    label: "P-485 Discrepancy Delta",
    description: "Changed/discrepancy rows only for reconciliation review.",
    columns: ["itemId", "name", "beforeQty", "afterQty", "variance", "status", "batchId", "note"],
  },
];

export const CANONICAL_TSV_COLUMNS = ["ANCHOR_ID", "ITM_ID", "QTY", "ZERO", "NOTE"] as const;
export const CANONICAL_TSV_HEADER = CANONICAL_TSV_COLUMNS.join("\t");

export const AI_PROMPT_TEMPLATE = (batchId: string) =>
  `You are a strict inventory count-sheet transcriber for batch ${batchId}. Transcribe ONLY what is visibly written or typed in the attached text or image(s).
Output a single raw TSV code block with header:
${CANONICAL_TSV_HEADER}
(If TSV is unavailable, output RFC-4180 CSV with the same 5 headers or a JSON array with keys anchor_id, itm_id, qty, zero, note.)
Rules:
1. Preserve every ANCHOR_ID (e.g., A01) and ITM_ID (e.g., ITM-01058) verbatim.
2. Blank count box -> leave QTY empty (blank=skip; NEVER coerce blank to 0).
3. Marked [x] 0 box or explicit "0" / "missing" -> write ZERO=1 and QTY=0.
4. Crossed-out, smudged, unreadable, or ambiguous row -> write QTY=? (?=unclear) and state why in NOTE.
5. Do NOT invent rows, guess quantities, or add prose outside the code block.`;

interface RawFamily {
  family_id: string;
  short_name: string;
  instances: Array<{ id: string; n: string; k: string; e: string; s: string; st: string; l: string }>;
}

const PINNED_SEED: Omit<IoCatalogItem, "anchorId">[] = [
  {
    id: "ITM-01200",
    etchedId: "TAG-01200",
    name: "Digital Multimeter (Grey N-S Shelf)",
    familyId: "Q5-FAM-08",
    room: "Tool Room",
    pickOrder: 1,
    bookQty: 1,
    unit: "ea",
    status: "cal_hold",
    critical: true,
  },
  {
    id: "ITM-01058",
    etchedId: "TAG-01058",
    name: "Ratchet Wrench 3/4 in Drive",
    familyId: "Q5-FAM-03",
    room: "Tool Room",
    pickOrder: 2,
    bookQty: 1,
    unit: "ea",
    status: "issued",
    critical: true,
  },
  {
    id: "ITM-00989",
    etchedId: "TAG-00989",
    name: "Socket 3/4 in Drive 1-7/8 in 12pt",
    familyId: "Q5-FAM-01",
    room: "CPTL Trio",
    pickOrder: 3,
    bookQty: 1,
    unit: "ea",
    status: "missing",
    critical: true,
  },
  {
    id: "ITM-01484",
    etchedId: "PN:FADH6B",
    name: "Red 6 in Adjustable Wrench (GM-1)",
    familyId: "Q5-FAM-02",
    room: "Bay 1",
    pickOrder: 4,
    bookQty: 1,
    unit: "ea",
    status: "present",
    critical: false,
  },
  {
    id: "ITM-00612",
    etchedId: "YARD-F95",
    name: "F95 Banded Matting Panel Spec",
    familyId: "Q5-FAM-10",
    room: "YARD-06",
    pickOrder: 4,
    bookQty: 12,
    unit: "pnl",
    status: "present",
    critical: false,
  },
];

export function buildInitialCatalog(activePackId?: string | null): IoCatalogItem[] {
  const seen = new Set<string>();
  const out: IoCatalogItem[] = [];
  for (const row of PINNED_SEED) {
    seen.add(row.id);
    out.push({ ...row, anchorId: `A${String(out.length + 1).padStart(2, "0")}` });
  }
  const scopedGrouped = activePackId ? selectPackScoped(groupedRawByPack as unknown as Record<string, { families?: RawFamily[] }>, activePackId) : null;
  const fams = Array.isArray(scopedGrouped?.families) ? scopedGrouped.families : [];
  const perFamCap = 3;
  for (const fam of fams) {
    let added = 0;
    // Include 3/8 socket rows first for Q5-FAM-01 so ambiguous matching is immediately testable
    const ordered = [...fam.instances].sort((a, b) => {
      const aMiss = a.st.toLowerCase().includes("missing") ? 0 : 1;
      const bMiss = b.st.toLowerCase().includes("missing") ? 0 : 1;
      if (aMiss !== bMiss) return aMiss - bMiss;
      const aSock = a.n.toLowerCase().includes("3/8") ? 0 : 1;
      const bSock = b.n.toLowerCase().includes("3/8") ? 0 : 1;
      return aSock - bSock;
    });
    for (const inst of ordered) {
      if (seen.has(inst.id)) continue;
      if (added >= perFamCap && out.length >= 24) break;
      seen.add(inst.id);
      const stLower = inst.st.toLowerCase();
      const status: IoCatalogItem["status"] = stLower.includes("missing")
        ? "missing"
        : stLower.includes("out") || stLower.includes("iss")
          ? "issued"
          : "present";
      const room = fam.family_id === "Q5-FAM-01" ? "CPTL Trio" : fam.family_id === "Q5-FAM-08" ? "Tool Room" : "Bay 1";
      const pickOrder = room === "Tool Room" ? 1 : room === "CPTL Trio" ? 2 : 3;
      out.push({
        id: inst.id,
        anchorId: `A${String(out.length + 1).padStart(2, "0")}`,
        etchedId: inst.e || inst.id,
        name: inst.n,
        familyId: fam.family_id,
        room,
        pickOrder,
        bookQty: status === "missing" ? 1 : 2,
        unit: "ea",
        status,
        critical: status === "missing",
      });
      added++;
      if (out.length >= 28) return out;
    }
  }
  return out;
}

export function buildInitialCounts(catalog: IoCatalogItem[]): Record<string, IoCountEntry> {
  const counts: Record<string, IoCountEntry> = {};
  for (const item of catalog) {
    counts[item.id] = { state: "skip", qty: null, note: "" };
  }
  return counts;
}

export const SAMPLE_NOTES_INPUT = [
  "ITM-01058 1",
  "3/8 socket x1 missing",
  "A01 1",
  "ITM-01484 - ok",
  "ITM-00612 9",
  "ITM-01058 2",
  "A04 -1",
].join("\n");

export const SAMPLE_AI_TSV_INPUT = [
  CANONICAL_TSV_HEADER,
  "A01\tITM-01200\t1\t0\tSticker verified",
  "A02\tITM-01058\t\t0\tBlank line - skipped?",
  "A03\tITM-00989\t0\t1\tZero box checked",
  "A05\tITM-00612\t10\t0\t2 short",
  "A01\tITM-01200\t1\t0\tDuplicate line on photo edge",
  "A04\tITM-01484\tabc\t0\tSmudged digit",
].join("\n");
