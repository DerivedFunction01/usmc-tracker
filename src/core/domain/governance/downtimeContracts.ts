// Downtime workflow contracts, decomposed from workflowContracts.ts
// along the downtime seam: period opening, register lines, backfit
// proposals and their decisions, reconciliation, and closing.
import type {
  DowntimeBackfitProposal,
  DowntimeClosingStanding,
  DowntimePeriodRecord,
  DowntimeRegisterLine,
  DowntimeReservedRange,
  DowntimeSeverity,
} from "../waveATypes";
import { deepFreeze } from "./recordGovernance";
import { requireIso, requireText } from "./workflowValidation";

const DOWNTIME_SEVERITIES = new Set<DowntimeSeverity>([
  "under_threshold",
  "over_threshold",
  "single_capability",
]);

export interface DowntimePeriodInput {
  readonly periodId: string;
  readonly packSha256: string;
  readonly openedBy: string;
  readonly scopeKind: DowntimePeriodRecord["scopeKind"];
  readonly scopeRef: string;
  readonly severity: DowntimeSeverity;
  readonly reason: string;
  readonly identifierPrefix: string;
  readonly reservedRanges: DowntimeReservedRange[];
  readonly retention: string;
  readonly openedAtIso?: string;
}

/**
 * CP-44 / D-1: Validate and build a deep-frozen DowntimePeriodRecord, the
 * declared opening of a downtime period. The opening names its authority,
 * its scope, its severity class, and its reason, and reserves the
 * identifier block (D-3) the period's actions are minted from: ranges are
 * apportioned per work center and must stand pairwise disjoint, so two
 * centers cannot mint the same identifier. A second open period against
 * the same scope is refused by the performing port on the records' face.
 */
export function buildDowntimePeriodRecord(
  input: DowntimePeriodInput
): Readonly<DowntimePeriodRecord> {
  const periodId = requireText(input.periodId, "periodId");
  const packSha256 = requireText(input.packSha256, "packSha256");
  const openedBy = requireText(input.openedBy, "openedBy");
  const scopeRef = requireText(input.scopeRef, "scopeRef");
  const reason = requireText(input.reason, "reason");
  const retention = requireText(input.retention, "retention");
  const openedAtIso = requireIso(input.openedAtIso, "openedAtIso");
  const identifierPrefix = requireText(input.identifierPrefix, "identifierPrefix");

  if (!/^[A-Z0-9][A-Z0-9-]*$/.test(identifierPrefix)) {
    throw new Error(
      "Workflow validation failed: identifierPrefix must be uppercase letters, digits, and dashes."
    );
  }
  if (!DOWNTIME_SEVERITIES.has(input.severity)) {
    throw new Error(`Workflow validation failed: unknown downtime severity ${input.severity}.`);
  }
  if (input.scopeKind !== "location" && input.scopeKind !== "kit" && input.scopeKind !== "population") {
    throw new Error(`Workflow validation failed: unknown downtime scope kind ${input.scopeKind}.`);
  }
  if (!Array.isArray(input.reservedRanges) || input.reservedRanges.length === 0) {
    throw new Error("Workflow validation failed: reservedRanges must reserve at least one range.");
  }
  const ranges: DowntimeReservedRange[] = input.reservedRanges.map((r) => {
    const workCenter = requireText(r.workCenter, "reservedRanges.workCenter");
    if (!Number.isInteger(r.fromSeq) || !Number.isInteger(r.toSeq) || r.fromSeq < 1 || r.toSeq < r.fromSeq) {
      throw new Error(
        `Workflow validation failed: reserved range for ${workCenter} must be a positive ascending sequence range.`
      );
    }
    return { workCenter, fromSeq: r.fromSeq, toSeq: r.toSeq };
  });
  const sorted = [...ranges].sort((a, b) => a.fromSeq - b.fromSeq);
  for (let i = 1; i < sorted.length; i += 1) {
    if (sorted[i].fromSeq <= sorted[i - 1].toSeq) {
      throw new Error(
        "Workflow validation failed: reservedRanges must stand pairwise disjoint (D-3: two centers cannot mint the same identifier)."
      );
    }
  }

  const record: DowntimePeriodRecord = {
    periodId,
    packSha256,
    openedBy,
    openedAtIso,
    scopeKind: input.scopeKind,
    scopeRef,
    severity: input.severity,
    reason,
    state: "open",
    identifierPrefix,
    reservedRanges: ranges,
    retention,
    registerLines: [],
    proposals: [],
    closing: null,
  };
  return deepFreeze(record);
}

export interface DowntimeRegisterLineInput {
  readonly workCenter: string;
  readonly seq: number;
  readonly subjectRef: string;
  readonly action: string;
  readonly initiator: string;
  readonly recordedAtIso?: string;
}

/**
 * CP-44 / D-3: Build one append-only register line for a period. The
 * line's identifier is minted from the period's reserved block (the
 * work center's range), so period-born is readable from the identifier
 * alone; a sequence outside the center's range, or one already issued on
 * the period, is refused. The register is sequential: lines land in
 * sequence order per work center.
 */
export function buildDowntimeRegisterLine(
  period: DowntimePeriodRecord,
  input: DowntimeRegisterLineInput
): Readonly<DowntimeRegisterLine> {
  if (period.state !== "open") {
    throw new Error("Workflow validation failed: register lines land only on an open period.");
  }
  const workCenter = requireText(input.workCenter, "workCenter");
  const subjectRef = requireText(input.subjectRef, "subjectRef");
  const action = requireText(input.action, "action");
  const initiator = requireText(input.initiator, "initiator");
  const recordedAtIso = requireIso(input.recordedAtIso, "recordedAtIso");
  const range = period.reservedRanges.find((r) => r.workCenter === workCenter);
  if (!range) {
    throw new Error(`Workflow validation failed: no reserved range stands for work center ${workCenter}.`);
  }
  if (!Number.isInteger(input.seq) || input.seq < range.fromSeq || input.seq > range.toSeq) {
    throw new Error(
      `Workflow validation failed: seq ${input.seq} stands outside the reserved range ${range.fromSeq} to ${range.toSeq} for ${workCenter}.`
    );
  }
  const lineId = `${period.identifierPrefix}-${input.seq}`;
  if (period.registerLines.some((l) => l.lineId === lineId)) {
    throw new Error(`Workflow validation failed: identifier ${lineId} already stands on the period register (DC-1).`);
  }
  const record: DowntimeRegisterLine = {
    lineId,
    seq: input.seq,
    subjectRef,
    action,
    initiator,
    recordedAtIso,
  };
  return deepFreeze(record);
}

export interface DowntimeProposalInput {
  readonly proposalId: string;
  readonly registerLineId: string;
  readonly itemId: string;
  readonly countedQty: number | null;
  readonly illegible?: boolean;
  readonly originator: string;
  readonly provenance: string;
}

/**
 * CP-44 / D-4: Build a back-fit proposal against an open period. Intake
 * opens against the period, never against a loose artifact: every
 * proposal carries its register line and its form copy as provenance.
 * The illegible state is a value the proposal can carry (DC-6): an
 * illegible proposal carries no quantity.
 */
export function buildDowntimeBackfitProposal(
  period: DowntimePeriodRecord,
  input: DowntimeProposalInput
): Readonly<DowntimeBackfitProposal> {
  if (period.state !== "open") {
    throw new Error("Workflow validation failed: back-fit proposals land only on an open period.");
  }
  const proposalId = requireText(input.proposalId, "proposalId");
  const registerLineId = requireText(input.registerLineId, "registerLineId");
  const itemId = requireText(input.itemId, "itemId");
  const originator = requireText(input.originator, "originator");
  const provenance = requireText(input.provenance, "provenance");
  if (!period.registerLines.some((l) => l.lineId === registerLineId)) {
    throw new Error(
      `Workflow validation failed: register line ${registerLineId} does not stand on this period.`
    );
  }
  if (period.proposals.some((p) => p.proposalId === proposalId)) {
    throw new Error(`Workflow validation failed: proposal ${proposalId} already stands on this period.`);
  }
  const illegible = Boolean(input.illegible);
  if (illegible && input.countedQty !== null) {
    throw new Error("Workflow validation failed: an illegible proposal carries no quantity (DC-6).");
  }
  if (!illegible && (input.countedQty === null || !Number.isFinite(input.countedQty) || input.countedQty < 0)) {
    throw new Error("Workflow validation failed: a legible proposal carries a non-negative counted quantity.");
  }
  const record: DowntimeBackfitProposal = {
    proposalId,
    registerLineId,
    itemId,
    countedQty: illegible ? null : input.countedQty,
    illegible,
    originator,
    provenance,
    state: "proposed",
    decidedBy: null,
    decidedAtIso: null,
    heldReason: null,
  };
  return deepFreeze(record);
}

/**
 * CP-44 / D-4: Decide a back-fit proposal. Confirmation carries the
 * segregation rule (OC-D2): the confirmer is never the action's
 * originator. A held decision names the filing the leg waits on; a
 * conflict decision names its ground (DC-2: a twin record is a conflict
 * joining both records, never an overwrite, never a skip).
 */
export function decideDowntimeBackfitProposal(
  proposal: DowntimeBackfitProposal,
  decision: "confirmed" | "held" | "conflict",
  decidedBy: string,
  heldReason?: string | null,
  decidedAtIso?: string
): Readonly<DowntimeBackfitProposal> {
  const decider = requireText(decidedBy, "decidedBy");
  const decidedIso = requireIso(decidedAtIso, "decidedAtIso");
  if (proposal.state !== "proposed") {
    throw new Error(`Workflow validation failed: proposal ${proposal.proposalId} already stands ${proposal.state}.`);
  }
  if (decider === proposal.originator) {
    throw new Error(
      "Workflow validation failed: the confirmer is never the action's originator (OC-D2 segregation)."
    );
  }
  let reason: string | null = null;
  if (decision === "held" || decision === "conflict") {
    reason = requireText(heldReason, decision === "held" ? "heldReason (the filing the leg waits on)" : "heldReason (the conflict ground)");
  }
  const record: DowntimeBackfitProposal = {
    ...proposal,
    state: decision,
    decidedBy: decider,
    decidedAtIso: decidedIso,
    heldReason: reason,
  };
  return deepFreeze(record);
}

/**
 * CP-44 / D-5: The reconciliation standing of a period, computed from its
 * register and proposals: what matched (confirmed proposals), what
 * conflicted (each conflict with its ground), what stands unresolved
 * (held proposals with their filings), and the register's gaps (lines
 * with no proposal and no disposition, DC-7).
 */
export function deriveDowntimeReconciliation(period: DowntimePeriodRecord): {
  matchedCount: number;
  conflictCount: number;
  held: Array<{ proposalId: string; heldReason: string }>;
  orphanLineIds: string[];
} {
  const proposedLines = new Set(period.proposals.map((p) => p.registerLineId));
  return {
    matchedCount: period.proposals.filter((p) => p.state === "confirmed").length,
    conflictCount: period.proposals.filter((p) => p.state === "conflict").length,
    held: period.proposals
      .filter((p) => p.state === "held")
      .map((p) => ({ proposalId: p.proposalId, heldReason: p.heldReason ?? "" })),
    orphanLineIds: period.registerLines
      .filter((l) => !proposedLines.has(l.lineId))
      .map((l) => l.lineId),
  };
}

export interface DowntimeClosingInput {
  readonly closedBy: string;
  readonly attestation: string;
  readonly closedAtIso?: string;
}

/**
 * CP-44 / D-5: Build the closing standing of a period. The closing is an
 * act on the period record by the authority that opened it (or its
 * successor in role), attested in the author-and-date form; it states the
 * reconciliation computed from the period's own register. A period does
 * not close over an undispositioned proposal: every proposal stands
 * confirmed, held, or conflicted before the closing can state it.
 */
export function buildDowntimeClosing(
  period: DowntimePeriodRecord,
  input: DowntimeClosingInput
): Readonly<DowntimeClosingStanding> {
  if (period.state !== "open") {
    throw new Error("Workflow validation failed: only an open period can close.");
  }
  const closedBy = requireText(input.closedBy, "closedBy");
  const attestation = requireText(input.attestation, "attestation");
  const closedAtIso = requireIso(input.closedAtIso, "closedAtIso");
  const undecided = period.proposals.filter((p) => p.state === "proposed");
  if (undecided.length > 0) {
    throw new Error(
      `Workflow validation failed: ${undecided.length} proposal(s) stand undispositioned; the closing states matched, conflicted, and held only.`
    );
  }
  const rec = deriveDowntimeReconciliation(period);
  const record: DowntimeClosingStanding = {
    closedBy,
    closedAtIso,
    matchedCount: rec.matchedCount,
    conflictCount: rec.conflictCount,
    held: rec.held,
    orphanLineIds: rec.orphanLineIds,
    attestation,
  };
  return deepFreeze(record);
}
