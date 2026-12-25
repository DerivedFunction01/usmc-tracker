// Shared workflow domain contracts.
import type {
  BrokenToolReportRecord,
  CustodyEventKind,
  CustodyEventRecord,
  DowntimeBackfitProposal,
  DowntimeClosingStanding,
  DowntimePeriodRecord,
  DowntimeRegisterLine,
  DowntimeReservedRange,
  DowntimeSeverity,
  LifecycleActKind,
  LifecycleActRecord,
  LocationMovementRecord,
  QueueResolutionAct,
} from "../waveATypes";
import { deepFreeze } from "./recordGovernance";
import { isValidIsoTimestamp } from "../../utils/dates";

const AUTHORITY_REQUIRED_CUSTODY_KINDS = new Set<CustodyEventKind>([
  "transfer",
  "loan",
  "subcustody",
  "replacement_issue",
]);

const TARGET_REQUIRED_LIFECYCLE_KINDS = new Set<LifecycleActKind>([
  "cannibalization",
  "installation",
]);

function requireText(value: string | null | undefined, fieldName: string): string {
  const trimmed = typeof value === "string" ? value.trim() : "";
  if (!trimmed) {
    throw new Error(`Workflow validation failed: ${fieldName} is required.`);
  }
  return trimmed;
}

function requireIso(value: string | undefined, fieldName: string): string {
  const raw = (value ?? new Date().toISOString()).trim();
  if (!raw || !isValidIsoTimestamp(raw)) {
    throw new Error(`Workflow validation failed: ${fieldName} must be a valid ISO-8601 string.`);
  }
  return raw;
}

export interface AuthorshipIdentity {
  readonly actor: string;
  readonly actorRole: string;
}

/**
 * CP-32: Resolve non-empty attributed operator identity and role before writing
 * governed records or workflow acts.
 */
export function resolveAuthorshipIdentity(
  identityLabel: string | null | undefined,
  roleLabel: string | null | undefined
): Readonly<AuthorshipIdentity> {
  return deepFreeze({
    actor: requireText(identityLabel, "actor"),
    actorRole: requireText(roleLabel, "actorRole"),
  });
}

export interface CustodyEventDraft {
  readonly eventId: string;
  readonly packSha256: string;
  readonly itemId: string;
  readonly kind: CustodyEventKind;
  readonly fromPerson?: string | null;
  readonly toPerson?: string | null;
  readonly locationId?: string | null;
  readonly dueBackAtIso?: string | null;
  readonly note?: string;
  readonly recordedAtIso?: string;
  readonly directingAuthority?: string | null;
  readonly recordsTravel?: boolean;
}

/**
 * CP-19 / IO-18: Validate and build a deep-frozen CustodyEventRecord supporting
 * extended custody kinds, directing authority, recordsTravel, and expected return.
 */
export function buildCustodyEventRecord(draft: CustodyEventDraft): Readonly<CustodyEventRecord> {
  const eventId = requireText(draft.eventId, "eventId");
  const packSha256 = requireText(draft.packSha256, "packSha256");
  const itemId = requireText(draft.itemId, "itemId");
  const recordedAtIso = requireIso(draft.recordedAtIso, "recordedAtIso");
  const directingAuthority = draft.directingAuthority?.trim() || null;

  if (AUTHORITY_REQUIRED_CUSTODY_KINDS.has(draft.kind) && !directingAuthority) {
    throw new Error(
      `Workflow validation failed: directingAuthority is required for custody kind ${draft.kind}.`
    );
  }

  let dueBackAtIso: string | null = null;
  if (draft.dueBackAtIso) {
    dueBackAtIso = requireIso(draft.dueBackAtIso, "dueBackAtIso");
    if (Date.parse(dueBackAtIso) < Date.parse(recordedAtIso)) {
      throw new Error(
        "Workflow validation failed: dueBackAtIso must not precede recordedAtIso."
      );
    }
  }

  const record: CustodyEventRecord = {
    eventId,
    packSha256,
    itemId,
    kind: draft.kind,
    fromPerson: draft.fromPerson?.trim() || null,
    toPerson: draft.toPerson?.trim() || null,
    locationId: draft.locationId?.trim() || null,
    dueBackAtIso,
    note: (draft.note ?? "").trim(),
    recordedAtIso,
    resolvedByEventId: null,
    directingAuthority,
    recordsTravel: Boolean(draft.recordsTravel),
  };
  return deepFreeze(record);
}

export interface LifecycleActInput {
  readonly actId: string;
  readonly packSha256: string;
  readonly itemId: string;
  readonly kind: LifecycleActKind;
  readonly author: string;
  readonly note: string;
  readonly recordedAtIso?: string;
  readonly targetItemId?: string | null;
  readonly calibrationDueIso?: string | null;
  readonly fodCount?: number | null;
  readonly meterReading?: number | null;
}

/**
 * CP-18 / IO-14: Validate and build a deep-frozen LifecycleActRecord for all
 * lifecycle act kinds beyond flag_broken.
 */
export function buildLifecycleActRecord(input: LifecycleActInput): Readonly<LifecycleActRecord> {
  const actId = requireText(input.actId, "actId");
  const packSha256 = requireText(input.packSha256, "packSha256");
  const itemId = requireText(input.itemId, "itemId");
  const author = requireText(input.author, "author");
  const note = requireText(input.note, "note");
  const recordedAtIso = requireIso(input.recordedAtIso, "recordedAtIso");
  const targetItemId = input.targetItemId?.trim() || null;

  if (TARGET_REQUIRED_LIFECYCLE_KINDS.has(input.kind) && !targetItemId) {
    throw new Error(
      `Workflow validation failed: targetItemId is required for lifecycle act ${input.kind}.`
    );
  }

  let calibrationDueIso: string | null = null;
  if (input.kind === "calibration_close") {
    if (!input.calibrationDueIso) {
      throw new Error(
        "Workflow validation failed: calibrationDueIso is required for calibration_close."
      );
    }
    calibrationDueIso = requireIso(input.calibrationDueIso, "calibrationDueIso");
  } else if (input.calibrationDueIso) {
    calibrationDueIso = requireIso(input.calibrationDueIso, "calibrationDueIso");
  }

  if (input.fodCount !== undefined && input.fodCount !== null) {
    if (!Number.isInteger(input.fodCount) || input.fodCount < 0) {
      throw new Error("Workflow validation failed: fodCount must be a non-negative integer.");
    }
  }

  let meterReading: number | null = null;
  if (input.kind === "service") {
    if (input.meterReading === undefined || input.meterReading === null) {
      throw new Error(
        "Workflow validation failed: meterReading is required for a service act."
      );
    }
    meterReading = input.meterReading;
  } else if (input.meterReading !== undefined && input.meterReading !== null) {
    meterReading = input.meterReading;
  }
  if (meterReading !== null && (!Number.isFinite(meterReading) || meterReading < 0)) {
    throw new Error("Workflow validation failed: meterReading must be a non-negative number.");
  }

  const record: LifecycleActRecord = {
    actId,
    packSha256,
    itemId,
    kind: input.kind,
    author,
    note,
    recordedAtIso,
    targetItemId,
    calibrationDueIso,
    fodCount: input.fodCount ?? null,
    meterReading,
  };
  return deepFreeze(record);
}

export interface BrokenToolReportInput {
  readonly btrId: string;
  readonly packSha256: string;
  readonly itemId: string;
  readonly reportedBy: string;
  readonly conditionSummary: string;
  readonly missingPieces: boolean;
  readonly retentionUntil: string;
  readonly reportedAtIso?: string;
  readonly containerId?: string | null;
  readonly drawerItemNum?: string | null;
  readonly linkedMtrId?: string | null;
  readonly disposition?: BrokenToolReportRecord["disposition"];
}

/**
 * CP-18 / IO-15: Validate and build a standalone BrokenToolReportRecord.
 * Requires linkedMtrId when missingPieces is true so missing components are tracked.
 */
export function buildBrokenToolReport(
  input: BrokenToolReportInput
): Readonly<BrokenToolReportRecord> {
  const btrId = requireText(input.btrId, "btrId");
  const packSha256 = requireText(input.packSha256, "packSha256");
  const itemId = requireText(input.itemId, "itemId");
  const reportedBy = requireText(input.reportedBy, "reportedBy");
  const conditionSummary = requireText(input.conditionSummary, "conditionSummary");
  const reportedAtIso = requireIso(input.reportedAtIso, "reportedAtIso");
  const retentionUntil = requireIso(input.retentionUntil, "retentionUntil");
  const linkedMtrId = input.linkedMtrId?.trim() || null;

  if (input.missingPieces && !linkedMtrId) {
    throw new Error(
      "Workflow validation failed: linkedMtrId is required when missingPieces is true."
    );
  }

  const record: BrokenToolReportRecord = {
    btrId,
    packSha256,
    itemId,
    containerId: input.containerId?.trim() || null,
    drawerItemNum: input.drawerItemNum?.trim() || null,
    reportedBy,
    reportedAtIso,
    conditionSummary,
    missingPieces: Boolean(input.missingPieces),
    linkedMtrId,
    disposition: input.disposition ?? "PENDING",
    replacementAuthorized: false,
    replacementEventId: null,
    reviewedBy: null,
    reviewedAtIso: null,
    retentionUntil,
  };
  return deepFreeze(record);
}

export interface QueueResolutionInput {
  readonly resolutionId: string;
  readonly packSha256: string;
  readonly itemId: string;
  readonly queue: QueueResolutionAct["queue"];
  readonly settledValue: string;
  readonly settledBy: string;
  readonly note?: string;
  readonly settledAtIso?: string;
}

/**
 * CB-SF7 / CP-10: Validate and build a deep-frozen QueueResolutionAct, the
 * performed settlement record for the nomenclature and location queues.
 * A queue settles only with the value it settled to and the settler named.
 */
export function buildQueueResolutionAct(
  input: QueueResolutionInput
): Readonly<QueueResolutionAct> {
  const resolutionId = requireText(input.resolutionId, "resolutionId");
  const packSha256 = requireText(input.packSha256, "packSha256");
  const itemId = requireText(input.itemId, "itemId");
  const settledValue = requireText(input.settledValue, "settledValue");
  const settledBy = requireText(input.settledBy, "settledBy");
  const settledAtIso = requireIso(input.settledAtIso, "settledAtIso");

  if (input.queue !== "nomenclature" && input.queue !== "location") {
    throw new Error(
      `Workflow validation failed: queue must be nomenclature or location.`
    );
  }

  const record: QueueResolutionAct = {
    resolutionId,
    packSha256,
    itemId,
    queue: input.queue,
    settledValue,
    settledBy,
    settledAtIso,
    note: (input.note ?? "").trim(),
  };
  return deepFreeze(record);
}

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

export interface LocationMovementInput {
  readonly movementId: string;
  readonly packSha256: string;
  readonly itemId: string;
  readonly fromLocationId: string | null;
  readonly toLocationId: string;
  readonly author: string;
  readonly reason: string;
  readonly recordedAtIso?: string;
}

/**
 * CP-24: Validate and build an append-only LocationMovementRecord while rejecting
 * empty destinations or no-op moves where origin equals destination.
 */
export function buildLocationMovementRecord(
  input: LocationMovementInput
): Readonly<LocationMovementRecord> {
  const movementId = requireText(input.movementId, "movementId");
  const packSha256 = requireText(input.packSha256, "packSha256");
  const itemId = requireText(input.itemId, "itemId");
  const fromLocationId = input.fromLocationId?.trim() || null;
  const toLocationId = requireText(input.toLocationId, "toLocationId");
  const author = requireText(input.author, "author");
  const reason = requireText(input.reason, "reason");
  const recordedAtIso = requireIso(input.recordedAtIso, "recordedAtIso");

  if (fromLocationId && fromLocationId === toLocationId) {
    throw new Error(
      `Workflow validation failed: movement toLocationId ${toLocationId} matches fromLocationId.`
    );
  }

  const record: LocationMovementRecord = {
    movementId,
    packSha256,
    itemId,
    fromLocationId,
    toLocationId,
    author,
    recordedAtIso,
    reason,
  };
  return deepFreeze(record);
}
