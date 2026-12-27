/** Workbook intake as a diff, not an overwrite (IO-12, CP-16), with
 * the row-shaped import error file (CP-16's error form).
 *
 * A filled count workbook returns under the packet contract: the ID
 * and name columns are locked (a row whose name does not match the
 * served name for its ID is rejected, never silently re-keyed),
 * quantity cells are numeric, the status column speaks the fixed
 * vocabulary, and colour is never read as data. Intake produces a
 * diff against the standing counts. A deletion claim (a served item
 * absent from the workbook) is recorded as a claim and never executed
 * at intake. Two workbooks over one scope land as standing conflicts
 * with both records kept; neither overwrites the other. A workbook
 * that fails the contract's structure refuses whole; individual bad
 * rows are staged as row-level rejections and ride the error file.
 */
import { csvEscape, formulaGuardCell } from "../../utils/csv";

export const WORKBOOK_STATUS_VOCABULARY = ["present", "missing", "issued", "cal_hold"] as const;
export type WorkbookStatus = (typeof WORKBOOK_STATUS_VOCABULARY)[number];

export interface WorkbookRow {
  rowNum: number;
  itemId: string;
  name: string;
  qtyText: string;
  statusText: string;
}

export interface StandingCount {
  itemId: string;
  name: string;
  bookQty: number;
  status: WorkbookStatus;
}

export interface WorkbookDiffEntry {
  itemId: string;
  name: string;
  beforeQty: number;
  afterQty: number;
  variance: number;
  beforeStatus: WorkbookStatus;
  afterStatus: WorkbookStatus;
}

export interface WorkbookRejection {
  rowNum: number;
  itemId: string;
  reason: string;
}

export interface WorkbookIntakeResult {
  refused: boolean;
  refusalReason: string;
  diff: WorkbookDiffEntry[];
  unchangedItemIds: string[];
  rejections: WorkbookRejection[];
  /** Served items the workbook does not mention. Recorded, never
   * executed at intake. */
  deletionClaims: string[];
  /** Every accepted row's quantity by item, diff and unchanged alike:
   * the record a second workbook over the same scope is read against. */
  acceptedQty: Record<string, number>;
}

export interface WorkbookConflict {
  itemId: string;
  firstQty: number;
  secondQty: number;
  firstSource: string;
  secondSource: string;
}

function parseWorkbookQty(text: string): number | null {
  const t = text.trim();
  if (!/^-?\d+$/.test(t)) return null;
  const n = Number(t);
  return n >= 0 ? n : null;
}

/** Intake one workbook over a scope. `rows` are the workbook's data
 * rows as read from its sheet; the standing counts are the scope's
 * served population. */
export function intakeWorkbook(
  rows: WorkbookRow[],
  standing: StandingCount[],
): WorkbookIntakeResult {
  const empty: WorkbookIntakeResult = {
    refused: false,
    refusalReason: "",
    diff: [],
    unchangedItemIds: [],
    rejections: [],
    deletionClaims: [],
    acceptedQty: {},
  };
  if (rows.length === 0) {
    return { ...empty, refused: true, refusalReason: "Workbook carries no data rows" };
  }
  const seen = new Set<string>();
  for (const r of rows) {
    if (!r.itemId.trim()) {
      return { ...empty, refused: true, refusalReason: `Row ${r.rowNum} carries no item ID` };
    }
    if (seen.has(r.itemId)) {
      return { ...empty, refused: true, refusalReason: `Workbook names item ${r.itemId} twice` };
    }
    seen.add(r.itemId);
  }
  const standingById = new Map(standing.map((s) => [s.itemId, s]));
  const diff: WorkbookDiffEntry[] = [];
  const unchangedItemIds: string[] = [];
  const rejections: WorkbookRejection[] = [];
  const acceptedQty: Record<string, number> = {};
  for (const r of rows) {
    const served = standingById.get(r.itemId);
    if (!served) {
      rejections.push({ rowNum: r.rowNum, itemId: r.itemId, reason: "Item is not in the served population for this scope" });
      continue;
    }
    if (r.name.trim() !== served.name) {
      rejections.push({ rowNum: r.rowNum, itemId: r.itemId, reason: "Name does not match the served name for this ID (locked column)" });
      continue;
    }
    const qty = parseWorkbookQty(r.qtyText);
    if (qty === null) {
      rejections.push({ rowNum: r.rowNum, itemId: r.itemId, reason: `Quantity cell is not a non-negative integer: "${r.qtyText.trim()}"` });
      continue;
    }
    const statusText = r.statusText.trim().toLowerCase();
    if (!(WORKBOOK_STATUS_VOCABULARY as readonly string[]).includes(statusText)) {
      rejections.push({ rowNum: r.rowNum, itemId: r.itemId, reason: `Status is outside the fixed vocabulary: "${r.statusText.trim()}"` });
      continue;
    }
    const status = statusText as WorkbookStatus;
    acceptedQty[r.itemId] = qty;
    if (qty === served.bookQty && status === served.status) {
      unchangedItemIds.push(r.itemId);
      continue;
    }
    diff.push({
      itemId: r.itemId,
      name: served.name,
      beforeQty: served.bookQty,
      afterQty: qty,
      variance: qty - served.bookQty,
      beforeStatus: served.status,
      afterStatus: status,
    });
  }
  const deletionClaims = standing.filter((s) => !seen.has(s.itemId)).map((s) => s.itemId);
  return { refused: false, refusalReason: "", diff, unchangedItemIds, rejections, deletionClaims, acceptedQty };
}

/** Two workbooks over one scope: every item whose two accepted
 * readings disagree stands as a conflict, both records kept.
 * Agreement is not a conflict, and an item only one workbook names
 * is not a conflict. */
export function workbookConflicts(
  first: WorkbookIntakeResult,
  firstSource: string,
  second: WorkbookIntakeResult,
  secondSource: string,
): WorkbookConflict[] {
  const out: WorkbookConflict[] = [];
  for (const [itemId, qty] of Object.entries(second.acceptedQty)) {
    const fq = first.acceptedQty[itemId];
    if (fq !== undefined && fq !== qty) {
      out.push({ itemId, firstQty: fq, secondQty: qty, firstSource, secondSource });
    }
  }
  return out;
}

/** The row-shaped error file: one row per rejection, in the standing
 * export form (formula-guarded, escaped, BOM-prefixed). */
export function buildImportErrorFile(rejections: WorkbookRejection[]): string {
  const header = ["ROW", "ITEM_ID", "REASON"];
  const lines = [header.join(",")];
  for (const r of rejections) {
    lines.push([String(r.rowNum), formulaGuardCell(r.itemId), formulaGuardCell(r.reason)].map(csvEscape).join(","));
  }
  return `\uFEFF${lines.join("\n")}`;
}
