// Shared workflow domain contracts.
import type {
  BrokenToolReportRecord,
  CustodyEventKind,
  CustodyEventRecord,
  LifecycleActKind,
  LifecycleActRecord,
  LocationMovementRecord,
  QueueResolutionAct,
} from "../waveATypes";
import { deepFreeze } from "./recordGovernance";
import { requireIso, requireText } from "./workflowValidation";

export {
  buildDowntimeBackfitProposal,
  buildDowntimeClosing,
  buildDowntimePeriodRecord,
  buildDowntimeRegisterLine,
  decideDowntimeBackfitProposal,
  deriveDowntimeReconciliation,
  type DowntimeClosingInput,
  type DowntimePeriodInput,
  type DowntimeProposalInput,
  type DowntimeRegisterLineInput,
} from "./downtimeContracts";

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
