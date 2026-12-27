// CP-17 / SF2 / CB-SF2 decision-act and requisition contracts, with
// SN-11's shortfall-to-requisition flow form. One behavior per file:
// workflowContracts.ts carries the custody, lifecycle, queue, and
// downtime contracts; this file carries the decision act (order,
// transfer, accept, with author and grounds) and the requisition
// leg (raise and state change, the document number standing on the
// record). Every record is built here and deep-frozen, so validation
// binds at performance and no act is assembled in a component.
import type {
  DecisionActKind,
  DecisionActRecord,
  RequisitionPipelineState,
  RequisitionRecord,
} from "../waveATypes";
import { deepFreeze } from "./recordGovernance";
import { isValidIsoTimestamp } from "../../utils/dates";

function requireText(value: string | null | undefined, fieldName: string): string {
  const trimmed = typeof value === "string" ? value.trim() : "";
  if (!trimmed) {
    throw new Error(`Decision validation failed: ${fieldName} is required.`);
  }
  return trimmed;
}

function requireIso(value: string | undefined, fieldName: string): string {
  const raw = (value ?? new Date().toISOString()).trim();
  if (!raw || !isValidIsoTimestamp(raw)) {
    throw new Error(`Decision validation failed: ${fieldName} must be a valid ISO-8601 string.`);
  }
  return raw;
}

const DECISION_KINDS = new Set<DecisionActKind>(["order", "transfer", "accept"]);

export interface DecisionActInput {
  readonly decisionId: string;
  readonly packSha256: string;
  readonly matterItemId: string;
  readonly kind: DecisionActKind;
  readonly author: string;
  readonly grounds: string;
  readonly recordedAtIso?: string;
  readonly supersedesDecisionId?: string | null;
  readonly transferToLocationId?: string | null;
  readonly requisitionId?: string | null;
}

/**
 * SF2 / CP-17: Validate and build a deep-frozen DecisionActRecord.
 * A decision stands only with its author and its grounds. A transfer
 * names the location the matter transfers to; an order may name the
 * requisition it raises. Supersession is by reference to the earlier
 * decision on the same matter, never by editing it.
 */
export function buildDecisionActRecord(input: DecisionActInput): Readonly<DecisionActRecord> {
  const decisionId = requireText(input.decisionId, "decisionId");
  const packSha256 = requireText(input.packSha256, "packSha256");
  const matterItemId = requireText(input.matterItemId, "matterItemId");
  const author = requireText(input.author, "author");
  const grounds = requireText(input.grounds, "grounds");
  const recordedAtIso = requireIso(input.recordedAtIso, "recordedAtIso");

  if (!DECISION_KINDS.has(input.kind)) {
    throw new Error(`Decision validation failed: unknown decision kind ${input.kind}.`);
  }
  const transferToLocationId = input.transferToLocationId?.trim() || null;
  if (input.kind === "transfer" && !transferToLocationId) {
    throw new Error(
      "Decision validation failed: transferToLocationId is required for a transfer decision."
    );
  }
  if (input.kind !== "transfer" && transferToLocationId) {
    throw new Error(
      "Decision validation failed: transferToLocationId stands only on a transfer decision."
    );
  }

  const record: DecisionActRecord = {
    decisionId,
    packSha256,
    matterItemId,
    kind: input.kind,
    author,
    grounds,
    recordedAtIso,
    supersedesDecisionId: input.supersedesDecisionId?.trim() || null,
    transferToLocationId,
    requisitionId: input.requisitionId?.trim() || null,
  };
  return deepFreeze(record);
}

/**
 * The standing decision per matter: the latest act in each matter's
 * supersession chain. Earlier acts remain on the record; this
 * derivation names which one currently stands.
 */
export function latestDecisionByMatter(
  acts: readonly DecisionActRecord[]
): Map<string, DecisionActRecord> {
  const superseded = new Set(
    acts.map((a) => a.supersedesDecisionId).filter((id): id is string => Boolean(id))
  );
  const out = new Map<string, DecisionActRecord>();
  const sorted = [...acts].sort((a, b) => a.recordedAtIso.localeCompare(b.recordedAtIso));
  for (const act of sorted) {
    if (superseded.has(act.decisionId)) continue;
    const standing = out.get(act.matterItemId);
    if (!standing || act.recordedAtIso >= standing.recordedAtIso) {
      out.set(act.matterItemId, act);
    }
  }
  return out;
}

export interface RequisitionInput {
  readonly requisitionId: string;
  readonly packSha256: string;
  readonly documentNumber: string;
  readonly itemId: string;
  readonly quantity: number;
  readonly raisedBy: string;
  readonly raisedAtIso?: string;
  readonly sourceDecisionId?: string | null;
  readonly sourceShortfallRef?: string | null;
}

/**
 * SN-11 / CB-SF2: Validate and build a deep-frozen RequisitionRecord
 * at its raise. The requisition stands only with its document
 * number, the item and quantity it answers, and the Expediter who
 * raised it; its state history opens with the raise itself.
 */
export function buildRequisitionRecord(input: RequisitionInput): Readonly<RequisitionRecord> {
  const requisitionId = requireText(input.requisitionId, "requisitionId");
  const packSha256 = requireText(input.packSha256, "packSha256");
  const documentNumber = requireText(input.documentNumber, "documentNumber");
  const itemId = requireText(input.itemId, "itemId");
  const raisedBy = requireText(input.raisedBy, "raisedBy");
  const raisedAtIso = requireIso(input.raisedAtIso, "raisedAtIso");

  if (!Number.isInteger(input.quantity) || input.quantity < 1) {
    throw new Error("Decision validation failed: quantity must be a positive integer.");
  }

  const record: RequisitionRecord = {
    requisitionId,
    packSha256,
    documentNumber,
    itemId,
    quantity: input.quantity,
    raisedBy,
    raisedAtIso,
    state: "raised",
    history: [{ state: "raised", by: raisedBy, atIso: raisedAtIso, note: "" }],
    sourceDecisionId: input.sourceDecisionId?.trim() || null,
    sourceShortfallRef: input.sourceShortfallRef?.trim() || null,
  };
  return deepFreeze(record);
}

// The requisition pipeline: each state names the states it may move
// to. Received and cancelled are terminal; a requisition never moves
// backward and never skips from raised to received.
const REQUISITION_TRANSITIONS: Record<RequisitionPipelineState, readonly RequisitionPipelineState[]> = {
  raised: ["ordered", "referred", "cancelled"],
  ordered: ["in_transit", "received", "cancelled"],
  referred: ["ordered", "in_transit", "cancelled"],
  in_transit: ["received"],
  received: [],
  cancelled: [],
};

export function requisitionNextStates(
  state: RequisitionPipelineState
): readonly RequisitionPipelineState[] {
  return REQUISITION_TRANSITIONS[state];
}

/**
 * SN-11: Move a requisition one step in its pipeline. The move is a
 * new frozen record carrying the appended state change (who, when,
 * and the note the move stands on); the prior record is not edited.
 * A move the pipeline does not carry is refused by name.
 */
export function transitionRequisition(
  record: RequisitionRecord,
  next: RequisitionPipelineState,
  by: string,
  note = "",
  atIso?: string
): Readonly<RequisitionRecord> {
  const actor = requireText(by, "by");
  const changedAtIso = requireIso(atIso, "atIso");
  if (!REQUISITION_TRANSITIONS[record.state].includes(next)) {
    throw new Error(
      `Decision validation failed: requisition ${record.documentNumber} cannot move from ${record.state} to ${next}.`
    );
  }
  if (Date.parse(changedAtIso) < Date.parse(record.raisedAtIso)) {
    throw new Error("Decision validation failed: a state change must not precede the raise.");
  }
  const moved: RequisitionRecord = {
    ...record,
    state: next,
    history: [...record.history, { state: next, by: actor, atIso: changedAtIso, note: note.trim() }],
  };
  return deepFreeze(moved);
}
