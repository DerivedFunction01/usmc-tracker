// Counting domain contracts: the variance state machine, the coded
// variance reasons, the line-act builder, and the cycle-count policy
// as served data. C9 (OH-07): a count session's lines stand in the
// variance machine and nothing posts outside it; capture events are
// append-only acts built through this contract, so the validation
// binds at performance on every surface.
import { deepFreeze } from "./recordGovernance";

export type CountLineState =
  | "uncounted"
  | "counted"
  | "auto_approved"
  | "recount"
  | "pending_review"
  | "approved"
  | "posted"
  | "rejected"
  | "not_found"
  | "skipped";

export type CountLineActKind =
  | "confirm"
  | "count"
  | "missing"
  | "damaged"
  | "skip"
  | "approve"
  | "reject"
  | "recount"
  | "provisional";

const CAPTURE_KINDS = new Set<CountLineActKind>([
  "confirm",
  "count",
  "missing",
  "damaged",
  "skip",
  "provisional",
]);

const REVIEW_KINDS = new Set<CountLineActKind>(["approve", "reject", "recount"]);

/** The states each act kind may be performed from. A line in a
 * terminal state (posted, rejected) accepts no further act; a
 * capture act may be repeated while the line stands uncounted or
 * counted (a correction at the gear), never after review opens. */
const TRANSITIONS: Record<CountLineActKind, readonly CountLineState[]> = {
  confirm: ["uncounted", "counted"],
  count: ["uncounted", "counted"],
  missing: ["uncounted", "counted"],
  damaged: ["uncounted", "counted"],
  skip: ["uncounted", "counted"],
  provisional: ["uncounted"],
  approve: ["pending_review"],
  reject: ["pending_review"],
  recount: ["pending_review"],
};

export const VARIANCE_REASON_CODES = [
  "damage",
  "loss",
  "overage",
  "mislocated",
  "count_error",
  "recount_confirmed",
  "provisional_found",
] as const;

export type VarianceReasonCode = (typeof VARIANCE_REASON_CODES)[number];

export const VARIANCE_REASON_LABELS: Record<VarianceReasonCode, string> = {
  damage: "Damaged stock",
  loss: "Loss, not found at the place",
  overage: "Overage, more than the record",
  mislocated: "Found at another place",
  count_error: "Count error, corrected on recount",
  recount_confirmed: "Recount confirmed the variance",
  provisional_found: "Found item with no register record",
};

export interface CountPolicy {
  /** Blind is the session's default state under this policy. */
  readonly blindDefault: boolean;
  /** A variance is within tolerance when its absolute size is at
   * most the larger of toleranceAbsFloor and tolerancePct percent
   * of the expected quantity. Within-tolerance lines auto-approve. */
  readonly toleranceAbsFloor: number;
  readonly tolerancePct: number;
  /** Cycle programme cadence in days per class. A scope's class is
   * the class the policy names for it; an unnamed scope stands in
   * the default class. A scope is due when it was never counted or
   * its last closed count is older than its class cadence. */
  readonly cadenceDays: Readonly<Record<string, number>>;
  readonly defaultClass: string;
  readonly scopeClasses: Readonly<Record<string, string>>;
}

export const DEFAULT_COUNT_POLICY: Readonly<CountPolicy> = deepFreeze({
  blindDefault: true,
  toleranceAbsFloor: 1,
  tolerancePct: 5,
  cadenceDays: { A: 30, B: 90, C: 180 },
  defaultClass: "B",
  scopeClasses: {},
});

export function classifyVariance(
  expected: number | null,
  counted: number | null,
  policy: CountPolicy
): "exact" | "within_tolerance" | "variance" | "unjudged" {
  if (counted === null) return "unjudged";
  if (expected === null) return "variance";
  const delta = Math.abs(counted - expected);
  if (delta === 0) return "exact";
  const tolerance = Math.max(
    policy.toleranceAbsFloor,
    Math.ceil((policy.tolerancePct / 100) * expected)
  );
  return delta <= tolerance ? "within_tolerance" : "variance";
}

/** The line state a capture act leaves behind, judged against the
 * frozen expected quantity under the policy. Review and posting
 * states are reached only through their own acts and the close. */
export function stateAfterCapture(
  kind: CountLineActKind,
  expected: number | null,
  counted: number | null,
  policy: CountPolicy
): CountLineState {
  if (kind === "missing") return "not_found";
  if (kind === "skip") return "skipped";
  if (kind === "provisional") return "pending_review";
  const cls = classifyVariance(expected, counted, policy);
  if (cls === "exact") return "counted";
  if (cls === "within_tolerance") return "auto_approved";
  return "pending_review";
}

function requireText(value: string | null | undefined, fieldName: string): string {
  const trimmed = typeof value === "string" ? value.trim() : "";
  if (!trimmed) {
    throw new Error(`Count validation failed: ${fieldName} is required.`);
  }
  return trimmed;
}

function requireQty(value: number | null | undefined, fieldName: string): number {
  if (value === null || value === undefined || !Number.isFinite(value) || value < 0) {
    throw new Error(`Count validation failed: ${fieldName} must be a non-negative quantity.`);
  }
  return value;
}

export interface CountLineActDraft {
  readonly actId: string;
  readonly sessionId: string;
  readonly itemId: string;
  readonly kind: CountLineActKind;
  readonly actor: string;
  /** The session's counter, named so segregation binds in the
   * contract: a review act by the counter is refused here, not on
   * a surface. */
  readonly sessionCounter: string;
  readonly currentState: CountLineState;
  readonly expectedQty?: number | null;
  readonly countedQty?: number | null;
  readonly damagedQty?: number | null;
  readonly conditionCode?: string | null;
  readonly reasonCode?: VarianceReasonCode | null;
  readonly foundCode?: string | null;
  readonly evidenceAssetId?: string | null;
  readonly idempotencyKey: string;
  readonly actedOn: string;
}

export interface CountLineActRecord {
  readonly actId: string;
  readonly sessionId: string;
  readonly itemId: string;
  readonly kind: CountLineActKind;
  readonly actor: string;
  readonly countedQty: number | null;
  readonly damagedQty: number | null;
  readonly conditionCode: string | null;
  readonly reasonCode: VarianceReasonCode | null;
  readonly foundCode: string | null;
  readonly evidenceAssetId: string | null;
  readonly idempotencyKey: string;
  readonly actedOn: string;
  readonly resultingState: CountLineState;
}

/**
 * C9 / MA-14 / MA-15: Validate and build one count line act. The
 * builder enforces the machine (no act from a state that does not
 * admit it), segregation (the counter never approves, rejects, or
 * recounts their own count), the damaged split (a damaged quantity
 * names its condition and never exceeds the counted quantity), the
 * skip reason, and the provisional found code. The act layer
 * appends the returned record; an act whose idempotency key already
 * stands is the same act, never a second posting.
 */
export function buildCountLineAct(
  draft: CountLineActDraft,
  policy: CountPolicy = DEFAULT_COUNT_POLICY
): Readonly<CountLineActRecord> {
  const kind = draft.kind;
  const actor = requireText(draft.actor, "actor");
  const current = draft.currentState;
  if (!TRANSITIONS[kind].includes(current)) {
    throw new Error(
      `Count validation failed: a ${kind} act does not stand on a line in state ${current}.`
    );
  }
  if (REVIEW_KINDS.has(kind)) {
    const counter = requireText(draft.sessionCounter, "sessionCounter");
    if (actor === counter) {
      throw new Error(
        "Count validation failed: the counter cannot review their own count."
      );
    }
  }
  let countedQty: number | null = null;
  let damagedQty: number | null = null;
  let conditionCode: string | null = null;
  let reasonCode: VarianceReasonCode | null = null;
  let resultingState: CountLineState;
  if (kind === "confirm") {
    if (draft.expectedQty === null || draft.expectedQty === undefined) {
      throw new Error(
        "Count validation failed: a confirm act names the expected quantity it confirms."
      );
    }
    countedQty = draft.expectedQty;
    resultingState = "counted";
  } else if (kind === "count") {
    countedQty = requireQty(draft.countedQty, "countedQty");
    resultingState = stateAfterCapture(kind, draft.expectedQty ?? null, countedQty, policy);
  } else if (kind === "damaged") {
    countedQty = requireQty(draft.countedQty, "countedQty");
    damagedQty = requireQty(draft.damagedQty, "damagedQty");
    if (damagedQty > countedQty) {
      throw new Error(
        "Count validation failed: the damaged quantity cannot exceed the counted quantity."
      );
    }
    conditionCode = requireText(draft.conditionCode, "conditionCode");
    resultingState = stateAfterCapture(kind, draft.expectedQty ?? null, countedQty, policy);
  } else if (kind === "missing") {
    countedQty = 0;
    resultingState = "not_found";
  } else if (kind === "skip") {
    if (!draft.reasonCode || !VARIANCE_REASON_CODES.includes(draft.reasonCode)) {
      throw new Error("Count validation failed: a skip act names its coded reason.");
    }
    reasonCode = draft.reasonCode;
    resultingState = "skipped";
  } else if (kind === "provisional") {
    countedQty = requireQty(draft.countedQty, "countedQty");
    const foundCode = requireText(draft.foundCode, "foundCode");
    return deepFreeze({
      actId: requireText(draft.actId, "actId"),
      sessionId: requireText(draft.sessionId, "sessionId"),
      itemId: requireText(draft.itemId, "itemId"),
      kind,
      actor,
      countedQty,
      damagedQty: null,
      conditionCode: null,
      reasonCode: "provisional_found",
      foundCode,
      evidenceAssetId: draft.evidenceAssetId ?? null,
      idempotencyKey: requireText(draft.idempotencyKey, "idempotencyKey"),
      actedOn: requireText(draft.actedOn, "actedOn"),
      resultingState: "pending_review",
    });
  } else if (kind === "approve") {
    resultingState = "approved";
  } else if (kind === "reject") {
    resultingState = "rejected";
  } else {
    resultingState = "recount";
  }
  if (CAPTURE_KINDS.has(kind) && draft.reasonCode) {
    if (!VARIANCE_REASON_CODES.includes(draft.reasonCode)) {
      throw new Error("Count validation failed: the reason is not a coded variance reason.");
    }
    reasonCode = draft.reasonCode;
  }
  return deepFreeze({
    actId: requireText(draft.actId, "actId"),
    sessionId: requireText(draft.sessionId, "sessionId"),
    itemId: requireText(draft.itemId, "itemId"),
    kind,
    actor,
    countedQty,
    damagedQty,
    conditionCode,
    reasonCode,
    foundCode: null,
    evidenceAssetId: draft.evidenceAssetId ?? null,
    idempotencyKey: requireText(draft.idempotencyKey, "idempotencyKey"),
    actedOn: requireText(draft.actedOn, "actedOn"),
    resultingState,
  });
}

export const COUNT_LINE_STATE_LABELS: Record<CountLineState, string> = {
  uncounted: "Uncounted",
  counted: "Counted",
  auto_approved: "Auto-approved",
  recount: "Recount",
  pending_review: "Pending review",
  approved: "Approved",
  posted: "Posted",
  rejected: "Rejected",
  not_found: "Not found",
  skipped: "Skipped",
};
