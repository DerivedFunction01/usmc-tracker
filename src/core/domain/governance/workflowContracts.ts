// Shared workflow domain contracts.
import type {
  BrokenToolReportRecord,
  CustodyEventKind,
  CustodyEventRecord,
  LifecycleActKind,
  LifecycleActRecord,
  LocationMovementRecord,
  QueueResolutionAct,
  TurnoverSnapshotRecord,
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

export interface RegisterItemDraft {
  readonly itemId: string;
  readonly name: string;
  readonly author: string;
  readonly locationId?: string | null;
  readonly plateId?: string | null;
  readonly calloutNo?: string | null;
  readonly qtyOnHand?: number | null;
  readonly partNumber?: string | null;
  readonly nsn?: string | null;
  readonly cage?: string | null;
  readonly configuration?: string | null;
  readonly systemOrKit?: string | null;
  readonly recordedAtIso?: string;
}

export interface RegisterItemRecord {
  readonly itemId: string;
  readonly name: string;
  readonly author: string;
  readonly locationId: string | null;
  readonly plateId: string | null;
  readonly calloutNo: string | null;
  readonly qtyOnHand: number | null;
  readonly partNumber: string | null;
  readonly nsn: string | null;
  readonly cage: string | null;
  readonly configuration: string | null;
  readonly systemOrKit: string | null;
  readonly recordedAtIso: string;
}

function optionalQty(value: number | null | undefined, fieldName: string): number | null {
  if (value === undefined || value === null) return null;
  if (!Number.isFinite(value) || value < 0) {
    throw new Error(`Workflow validation failed: ${fieldName} must be a non-negative number.`);
  }
  return value;
}

/**
 * CP-09 / IO-21: Validate and build a register item creation record.
 * The creation act is served with its author and date, in the act
 * layer's standing form; the write itself lands through the register
 * record queries, which refuse an identity that already stands.
 */
export function buildRegisterItemRecord(
  draft: RegisterItemDraft
): Readonly<RegisterItemRecord> {
  const record: RegisterItemRecord = {
    itemId: requireText(draft.itemId, "itemId"),
    name: requireText(draft.name, "name"),
    author: requireText(draft.author, "author"),
    locationId: draft.locationId?.trim() || null,
    plateId: draft.plateId?.trim() || null,
    calloutNo: draft.calloutNo?.trim() || null,
    qtyOnHand: optionalQty(draft.qtyOnHand, "qtyOnHand"),
    partNumber: draft.partNumber?.trim() || null,
    nsn: draft.nsn?.trim() || null,
    cage: draft.cage?.trim() || null,
    configuration: draft.configuration?.trim() || null,
    systemOrKit: draft.systemOrKit?.trim() || null,
    recordedAtIso: requireIso(draft.recordedAtIso, "recordedAtIso"),
  };
  return deepFreeze(record);
}

export interface RegisterItemEditPatch {
  readonly name?: string;
  readonly partNumber?: string | null;
  readonly nsn?: string | null;
  readonly cage?: string | null;
  readonly configuration?: string | null;
  readonly systemOrKit?: string | null;
  readonly qtyOnHand?: number | null;
}

export interface RegisterItemEdit {
  readonly itemId: string;
  readonly author: string;
  readonly editedAtIso: string;
  readonly patch: Readonly<RegisterItemEditPatch>;
}

/**
 * CP-09 / IO-21: Validate and build a register item edit. The patch
 * carries only the fields the edit names; an edit naming no field is
 * refused. Location stands outside the edit on purpose: a location
 * change is a movement, and movements land as CP-24's append-only
 * movement records, never as a field overwrite.
 */
export function buildRegisterItemEdit(
  itemId: string,
  patch: RegisterItemEditPatch,
  author: string,
  editedAtIso?: string
): Readonly<RegisterItemEdit> {
  const clean: { -readonly [K in keyof RegisterItemEditPatch]: RegisterItemEditPatch[K] } = {};
  if (patch.name !== undefined) clean.name = requireText(patch.name, "name");
  if (patch.partNumber !== undefined) clean.partNumber = patch.partNumber?.trim() || null;
  if (patch.nsn !== undefined) clean.nsn = patch.nsn?.trim() || null;
  if (patch.cage !== undefined) clean.cage = patch.cage?.trim() || null;
  if (patch.configuration !== undefined) clean.configuration = patch.configuration?.trim() || null;
  if (patch.systemOrKit !== undefined) clean.systemOrKit = patch.systemOrKit?.trim() || null;
  if (patch.qtyOnHand !== undefined) clean.qtyOnHand = optionalQty(patch.qtyOnHand, "qtyOnHand");
  if (Object.keys(clean).length === 0) {
    throw new Error("Workflow validation failed: an edit must name at least one field.");
  }
  const record: RegisterItemEdit = {
    itemId: requireText(itemId, "itemId"),
    author: requireText(author, "author"),
    editedAtIso: requireIso(editedAtIso, "editedAtIso"),
    patch: clean,
  };
  return deepFreeze(record);
}

export interface RegisterNamedRecordDraft {
  readonly recordId: string;
  readonly name: string;
  readonly author: string;
  readonly parentId?: string | null;
  readonly recordedAtIso?: string;
}

export interface RegisterNamedRecord {
  readonly recordId: string;
  readonly name: string;
  readonly author: string;
  readonly parentId: string | null;
  readonly recordedAtIso: string;
}

function buildRegisterNamedRecord(
  draft: RegisterNamedRecordDraft,
  kindLabel: string
): Readonly<RegisterNamedRecord> {
  const record: RegisterNamedRecord = {
    recordId: requireText(draft.recordId, `${kindLabel} id`),
    name: requireText(draft.name, `${kindLabel} name`),
    author: requireText(draft.author, "author"),
    parentId: draft.parentId?.trim() || null,
    recordedAtIso: requireIso(draft.recordedAtIso, "recordedAtIso"),
  };
  return deepFreeze(record);
}

/** CP-09 / IO-21: a kit record creation, in the same served form. */
export function buildRegisterKitRecord(
  draft: RegisterNamedRecordDraft
): Readonly<RegisterNamedRecord> {
  return buildRegisterNamedRecord(draft, "kit");
}

/** CP-09 / IO-21: a location record creation; its parent, where one
 * is named, is validated by the write against the standing tree. */
export function buildRegisterLocationRecord(
  draft: RegisterNamedRecordDraft
): Readonly<RegisterNamedRecord> {
  return buildRegisterNamedRecord(draft, "location");
}

export interface TurnoverSignature {
  readonly snapshotId: string;
  readonly outgoingRoName: string | null;
  readonly outgoingSignedAtIso: string | null;
  readonly incomingRoName: string | null;
  readonly incomingSignedAtIso: string | null;
  readonly signedAtIso: string | null;
  readonly isLocked: boolean;
}

/**
 * CP-20 / IO-10: Sign a shift turnover snapshot. The turnover object
 * is served and signed: the outgoing RO signs first, the incoming RO
 * countersigns, and the two signatures are never the same person. The
 * second signature completes the object: signedAtIso stands and the
 * snapshot locks against any further signing. A locked snapshot, and
 * a signature standing in the wrong order, are refused.
 */
export function signTurnoverSnapshot(
  snapshot: TurnoverSnapshotRecord,
  role: "outgoing" | "incoming",
  signerName: string,
  signedAtIso?: string
): Readonly<TurnoverSnapshotRecord> {
  const signer = requireText(signerName, "signerName");
  const atIso = requireIso(signedAtIso, "signedAtIso");
  if (snapshot.isLocked || snapshot.signedAtIso) {
    throw new Error(
      `Workflow validation failed: turnover snapshot ${snapshot.snapshotId} already stands signed and locked.`
    );
  }
  const outgoing = snapshot.outgoingRoName?.trim() || null;
  const incoming = snapshot.incomingRoName?.trim() || null;
  if (role === "outgoing") {
    if (outgoing) {
      throw new Error("Workflow validation failed: the outgoing RO signature already stands.");
    }
    return deepFreeze({
      ...snapshot,
      outgoingRoName: signer,
      outgoingSignedAtIso: atIso,
    });
  }
  if (!outgoing) {
    throw new Error("Workflow validation failed: the outgoing RO signs before the incoming RO.");
  }
  if (incoming) {
    throw new Error("Workflow validation failed: the incoming RO signature already stands.");
  }
  if (signer === outgoing) {
    throw new Error(
      "Workflow validation failed: the incoming RO signature is never the outgoing RO's own."
    );
  }
  return deepFreeze({
    ...snapshot,
    incomingRoName: signer,
    incomingSignedAtIso: atIso,
    signedAtIso: atIso,
    isLocked: true,
  });
}
