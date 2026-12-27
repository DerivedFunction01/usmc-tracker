/** Transcription intake as a propose-and-confirm loop (IO-01, CP-15,
 * SN-13) with back-entry dual timestamps (IO-13).
 *
 * A transcription never posts through the grid's own path. Staged
 * readings become proposals; the system classifies every proposal's
 * discrepancy, the operator decides each class (confirm, correct, or
 * reject), and only then does anything post. Nothing posts silently:
 * posting refuses while any class standing in the batch is undecided.
 * Every posted record carries the full provenance chain (counter,
 * artifact, reading instrument, confirmer) and both timestamps: when
 * the count was taken (the paper's declared time) and when it was
 * entered.
 */
import { normalizeKey } from "../identifiers";

export type ProposalStanding = "clean" | "flagged" | "ambiguous";

export type DiscrepancyClass =
  | "none"
  | "quantity_variance"
  | "blank_unconfirmed"
  | "duplicate_disagreement"
  | "illegible"
  | "unmatched"
  | "verbatim_variant"
  | "invalid_quantity";

/** One staged reading, in the shape the paste staging already serves:
 * the verbatim source line, the identifier exactly as transcribed,
 * the parsed quantity state, the matched item (when the staging
 * resolved one), and the staging flags. */
export interface TranscriptionSourceRow {
  rowNum: number;
  sourceText: string;
  identifierText: string;
  qtyText: string;
  state: "skip" | "zero" | "qty";
  qty: number | null;
  note: string;
  matchedItemId: string | null;
  candidateItemIds: string[];
  confidence: number;
  flags: string[];
}

export interface TranscriptionCatalogItem {
  id: string;
  etchedId: string;
  anchorId: string;
  name: string;
  bookQty: number;
}

export interface TranscriptionProposal {
  rowNum: number;
  sourceText: string;
  identifierText: string;
  itemId: string | null;
  itemName: string | null;
  state: "skip" | "zero" | "qty";
  qty: number | null;
  bookQty: number | null;
  variance: number | null;
  confidence: number;
  standing: ProposalStanding;
  discrepancyClass: DiscrepancyClass;
  reason: string;
  riskRank: number;
}

export interface IntakeProvenance {
  counter: string;
  artifactLabel: string;
  instrument: string;
}

export interface TranscriptionSession {
  periodId: string;
  /** When the count was taken, as declared on the paper artifact. */
  takenAt: string;
  provenance: IntakeProvenance;
  proposals: TranscriptionProposal[];
}

export type ClassDecisionKind = "confirm" | "correct" | "reject";

export interface ClassDecision {
  discrepancyClass: DiscrepancyClass;
  decision: ClassDecisionKind;
  /** Required when the decision is "correct": the quantity that posts
   * in place of every proposed quantity in the class. */
  correctedQty?: number | null;
  decidedBy: string;
  decidedAt: string;
}

export interface PostedTranscriptionRecord {
  itemId: string;
  state: "zero" | "qty" | "skip";
  qty: number | null;
  takenAt: string;
  enteredAt: string;
  counter: string;
  artifactLabel: string;
  instrument: string;
  confirmer: string;
  discrepancyClass: DiscrepancyClass;
}

export interface PostResult {
  ok: boolean;
  undecidedClasses: DiscrepancyClass[];
  posted: PostedTranscriptionRecord[];
  rejectedRowNums: number[];
}

export const DISCREPANCY_CLASS_LABELS: Record<DiscrepancyClass, string> = {
  none: "Clean",
  quantity_variance: "Quantity variance",
  blank_unconfirmed: "Blank unconfirmed",
  duplicate_disagreement: "Duplicate disagreement",
  illegible: "Illegible",
  unmatched: "Unmatched",
  verbatim_variant: "Verbatim variant",
  invalid_quantity: "Invalid quantity",
};

export const PROPOSAL_STANDING_LABELS: Record<ProposalStanding, string> = {
  clean: "Clean",
  flagged: "Flagged",
  ambiguous: "Ambiguous",
};

const RISK_RANK: Record<DiscrepancyClass, number> = {
  illegible: 0,
  invalid_quantity: 1,
  unmatched: 2,
  duplicate_disagreement: 3,
  verbatim_variant: 4,
  blank_unconfirmed: 5,
  quantity_variance: 6,
  none: 7,
};

/** Verbatim validation: a transcribed identifier stands exact only
 * when it matches a served identifier character for character. A
 * token that merely normalizes to a served identifier (a digit
 * variant, a dropped separator) is a variant, never an exact match:
 * normalization is how transcription errors hide. */
export function validateVerbatimIdentifier(
  raw: string,
  item: TranscriptionCatalogItem,
): "exact" | "variant" | "none" {
  const token = raw.trim();
  if (!token) return "none";
  const served = [item.id, item.etchedId, item.anchorId];
  if (served.some((s) => s === token)) return "exact";
  const key = normalizeKey(token);
  if (served.some((s) => normalizeKey(s) === key)) return "variant";
  return "none";
}

function classifyRow(
  row: TranscriptionSourceRow,
  item: TranscriptionCatalogItem | null,
  duplicateItemIds: Set<string>,
): { discrepancyClass: DiscrepancyClass; standing: ProposalStanding; reason: string } {
  if (row.flags.includes("NON_NUMERIC") || row.qtyText.trim() === "?") {
    return { discrepancyClass: "illegible", standing: "ambiguous", reason: "Reading is illegible or non-numeric" };
  }
  if (row.flags.includes("NEGATIVE")) {
    return { discrepancyClass: "invalid_quantity", standing: "ambiguous", reason: "Quantity is negative" };
  }
  if (!row.matchedItemId || !item) {
    return {
      discrepancyClass: "unmatched",
      standing: "ambiguous",
      reason: row.candidateItemIds.length > 0 ? "No exact item match was resolved" : "No catalog match found",
    };
  }
  if (duplicateItemIds.has(row.matchedItemId)) {
    return {
      discrepancyClass: "duplicate_disagreement",
      standing: "flagged",
      reason: "Two readings in this batch name the same item",
    };
  }
  if (validateVerbatimIdentifier(row.identifierText, item) === "variant") {
    return {
      discrepancyClass: "verbatim_variant",
      standing: "flagged",
      reason: "Transcribed identifier differs from the served identifier verbatim",
    };
  }
  if (row.state === "skip") {
    return {
      discrepancyClass: "blank_unconfirmed",
      standing: "flagged",
      reason: "Blank reading must be confirmed as blank",
    };
  }
  const qty = row.state === "zero" ? 0 : row.qty ?? 0;
  if (qty !== item.bookQty) {
    return {
      discrepancyClass: "quantity_variance",
      standing: "flagged",
      reason: "Counted quantity differs from the book quantity",
    };
  }
  return { discrepancyClass: "none", standing: "clean", reason: "Reading matches the book quantity" };
}

/** Stage staged readings as proposals, risk-ordered: the readings
 * most likely to be wrong stand first in the confirmation queue. */
export function buildTranscriptionProposals(
  rows: TranscriptionSourceRow[],
  catalog: TranscriptionCatalogItem[],
  session: { periodId: string; takenAt: string; provenance: IntakeProvenance },
): TranscriptionSession {
  const byId = new Map(catalog.map((c) => [c.id, c]));
  const matchedCounts = new Map<string, number>();
  for (const r of rows) {
    if (r.matchedItemId) matchedCounts.set(r.matchedItemId, (matchedCounts.get(r.matchedItemId) || 0) + 1);
  }
  const duplicateItemIds = new Set([...matchedCounts.entries()].filter(([, n]) => n >= 2).map(([id]) => id));
  const proposals = rows.map((row) => {
    const item = row.matchedItemId ? byId.get(row.matchedItemId) ?? null : null;
    const { discrepancyClass, standing, reason } = classifyRow(row, item, duplicateItemIds);
    const qty = row.state === "zero" ? 0 : row.qty;
    return {
      rowNum: row.rowNum,
      sourceText: row.sourceText,
      identifierText: row.identifierText,
      itemId: item ? item.id : null,
      itemName: item ? item.name : null,
      state: row.state,
      qty,
      bookQty: item ? item.bookQty : null,
      variance: item && row.state !== "skip" ? (qty ?? 0) - item.bookQty : null,
      confidence: row.confidence,
      standing,
      discrepancyClass,
      reason,
      riskRank: RISK_RANK[discrepancyClass],
    } satisfies TranscriptionProposal;
  });
  proposals.sort((a, b) => a.riskRank - b.riskRank || a.rowNum - b.rowNum);
  return { periodId: session.periodId, takenAt: session.takenAt, provenance: session.provenance, proposals };
}

/** The classes standing in a session that still need a decision. The
 * clean class needs none: it carries no discrepancy. */
export function undecidedClasses(
  session: TranscriptionSession,
  decisions: ClassDecision[],
): DiscrepancyClass[] {
  const decided = new Set(decisions.map((d) => d.discrepancyClass));
  const standing = new Set(session.proposals.map((p) => p.discrepancyClass));
  return [...standing].filter((c) => c !== "none" && !decided.has(c));
}

/** Post a session. Refuses whole while any discrepancy class is
 * undecided, and refuses a correct decision that carries no corrected
 * quantity. Confirmed blanks post as confirmed blanks (a recorded
 * decision, not a count); rejected classes post nothing. */
export function postTranscription(
  session: TranscriptionSession,
  decisions: ClassDecision[],
  enteredAt: string,
): PostResult {
  const undecided = undecidedClasses(session, decisions);
  if (undecided.length > 0) {
    return { ok: false, undecidedClasses: undecided, posted: [], rejectedRowNums: [] };
  }
  const byClass = new Map(decisions.map((d) => [d.discrepancyClass, d]));
  for (const d of decisions) {
    if (d.decision === "correct" && (d.correctedQty === null || d.correctedQty === undefined)) {
      return { ok: false, undecidedClasses: [d.discrepancyClass], posted: [], rejectedRowNums: [] };
    }
  }
  const posted: PostedTranscriptionRecord[] = [];
  const rejectedRowNums: number[] = [];
  for (const p of session.proposals) {
    const decision: ClassDecision | undefined =
      p.discrepancyClass === "none"
        ? { discrepancyClass: "none", decision: "confirm", decidedBy: "", decidedAt: enteredAt }
        : byClass.get(p.discrepancyClass);
    if (!decision || decision.decision === "reject" || !p.itemId) {
      rejectedRowNums.push(p.rowNum);
      continue;
    }
    const corrected = decision.decision === "correct";
    posted.push({
      itemId: p.itemId,
      state: corrected ? (decision.correctedQty === 0 ? "zero" : "qty") : p.state,
      qty: corrected ? decision.correctedQty ?? null : p.qty,
      takenAt: session.takenAt,
      enteredAt,
      counter: session.provenance.counter,
      artifactLabel: session.provenance.artifactLabel,
      instrument: session.provenance.instrument,
      confirmer: decision.decidedBy,
      discrepancyClass: p.discrepancyClass,
    });
  }
  return { ok: true, undecidedClasses: [], posted, rejectedRowNums };
}
