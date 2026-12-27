// OH-01 S2 Canonical Single Model Home (consolidated from src/core/waveA/types.ts)
// Layer: models (leaf package, zero imports from adapters/themes/features)

/** Unified Wave A shared TypeScript contracts (A1, A2, A3, A4, A6 + CB-SF2/6/7/8/10/11).
 * Persisted strictly through the compile-time StorageAdapter boundary (StateSnapshotEnvelope). */

export type PackKey = string; // Active pack SHA-256 / pack_id

export type TriageStatus =
  | "assigned"
  | "unverified"
  | "duplicate"
  | "deferred"
  | "damaged";

export type TriageDecisionAct =
  | "order"
  | "transfer"
  | "accept"
  | "defer"
  | "flag_damaged"
  | "mark_duplicate"
  | "mark_unverified";

export type RequisitionState =
  | "draft"
  | "requested"
  | "ordered"
  | "received"
  | "cancelled";

// CP-17 / SF2: the served decision act kinds, as SF2's disposition
// names them (order, transfer, accept a shortage), each recorded
// with author and grounds against its matter.
export type DecisionActKind = "order" | "transfer" | "accept";

export interface DecisionActRecord {
  decisionId: string;
  packSha256: PackKey;
  matterItemId: string;
  kind: DecisionActKind;
  author: string;
  grounds: string;
  recordedAtIso: string;
  // A disposition is superseded only by a later disposition on the
  // same matter; the earlier record stands unedited and is named here.
  supersedesDecisionId: string | null;
  transferToLocationId: string | null;
  requisitionId: string | null;
}

// SN-11: the requisition pipeline states of the Expediter's loop
// (raise, ordered, referred, in transit, received), with cancelled
// as the terminal withdrawal.
export type RequisitionPipelineState =
  | "raised"
  | "ordered"
  | "referred"
  | "in_transit"
  | "received"
  | "cancelled";

export interface RequisitionStateChange {
  state: RequisitionPipelineState;
  by: string;
  atIso: string;
  note: string;
}

export interface RequisitionRecord {
  requisitionId: string;
  packSha256: PackKey;
  // The requisition document number (DD Form 1348 form) stands on
  // the record; it has no other home.
  documentNumber: string;
  itemId: string;
  quantity: number;
  raisedBy: string;
  raisedAtIso: string;
  state: RequisitionPipelineState;
  history: RequisitionStateChange[];
  sourceDecisionId: string | null;
  sourceShortfallRef: string | null;
}

export interface TriageDecisionRecord {
  id: string; // `${packSha256}:${itemId}`
  packSha256: PackKey;
  itemId: string;
  status: TriageStatus;
  suggestedLocationId: string | null;
  assignedLocationId: string | null;
  note: string;
  operatorId: string;
  updatedAtIso: string;
  // CB-SF2: served decision & requisition act metadata
  decisionAct?: TriageDecisionAct;
  requisitionId?: string | null;
  requisitionState?: RequisitionState | null;
  servedBy?: string | null;
}

export interface TriageQueueItem {
  itemId: string;
  nomenclature: string;
  partNumber: string | null;
  nsn: string | null;
  systemId: string | null;
  systemLabel: string | null;
  suggestedLocationIds: string[];
  decision: TriageDecisionRecord | null;
}

export interface TriageQueueSummary {
  totalUnlocatedFromPack: number;
  triagedCount: number;
  remainingCount: number;
  countsByStatus: Record<TriageStatus, number>;
}

// CB-SF8: extended custody kinds, directing authority, records-travel flag
export type JobRefKind = "JCN" | "MCN" | "JON" | "WO";

export type CustodyEventKind =
  | "checkout"
  | "return"
  | "flag_broken"
  | "transfer"
  | "loan"
  | "subcustody"
  | "replacement_issue";

export interface CustodyEventRecord {
  eventId: string;
  packSha256: PackKey;
  itemId: string;
  kind: CustodyEventKind;
  fromPerson: string | null;
  toPerson: string | null;
  locationId: string | null;
  dueBackAtIso: string | null;
  note: string;
  recordedAtIso: string;
  resolvedByEventId: string | null;
  directingAuthority?: string | null;
  recordsTravel?: boolean;
  // P0 NAMP TCP §12.1.4.13.2.4 optional fields (backwards compatible)
  jobRef?: string | null;
  jobRefKind?: JobRefKind | null;
  containerId?: string | null;
  drawerItemNum?: string | null;
  calDueSnapshot?: string | null;
  calOverrideRef?: string | null;
  brokenReportId?: string | null;
}

// CB-SF6: lifecycle acts beyond flag_broken
export type LifecycleActKind =
  | "turn_in"
  | "cannibalization"
  | "installation"
  | "consumption"
  | "survey"
  | "disposition"
  | "calibration_open"
  | "calibration_close"
  | "fod_walkdown"
  | "service";

export interface LifecycleActRecord {
  actId: string;
  packSha256: PackKey;
  itemId: string;
  kind: LifecycleActKind;
  author: string;
  note: string;
  recordedAtIso: string;
  targetItemId?: string | null;
  calibrationDueIso?: string | null;
  fodCount?: number | null;
  meterReading?: number | null;
}

// CB-SF7: queue resolution acts (nomenclature / location)
export interface QueueResolutionAct {
  resolutionId: string;
  packSha256: PackKey;
  itemId: string;
  queue: "nomenclature" | "location";
  settledValue: string;
  settledBy: string;
  settledAtIso: string;
  note: string;
}

// CB-SF10: append-only location movement record
export interface LocationMovementRecord {
  movementId: string;
  packSha256: PackKey;
  itemId: string;
  fromLocationId: string | null;
  toLocationId: string;
  author: string;
  recordedAtIso: string;
  reason: string;
}

// OH-06 (C7): the placement act. A placement is a structure instance
// standing at a location in one of three states: plan_mark (annotation,
// no asset, no count), ghost (typed and configured, awaiting
// verification, zero count contribution), placed (verified, counted).
export type PlacementState = "plan_mark" | "ghost" | "placed";

export interface PlacementRecord {
  placementId: string;
  packSha256: PackKey;
  familyId: string;
  state: PlacementState;
  locationId: string;
  /** The enumerated snap target the placement binds, from the family's
   * snap class set; null where the placement stands unsnapped. */
  snapTargetId: string | null;
  /** Position inside the structure or location, as labelled data. */
  positionLabel: string;
  /** The standing asset the placement carries, where one stands;
   * a plan mark carries none by contract. */
  assetRef: string | null;
  /** The operator who verified the placement; required by the
   * builder wherever the state is placed. */
  verifiedBy: string | null;
  author: string;
  recordedAtIso: string;
  note: string;
  /** The placement a pipette copy was taken from, where it was. */
  sourcePlacementId: string | null;
}

// OH-06 (C7): a bookmark is a named saved view: an extent (the location
// it stands on) plus layer state, set from the current view in one act.
// followFamilyId names an asset class the view follows, where it does.
export interface SavedViewRecord {
  viewId: string;
  packSha256: PackKey;
  name: string;
  locationId: string | null;
  layer: string | null;
  followFamilyId: string | null;
  author: string;
  recordedAtIso: string;
}

// CB-SF11: explicit programme-to-record linkage contract
export type ProgrammeLinkageStatus = "linked" | "unlinked_register_weight";

export interface ProgrammeExposureSummary {
  linkageStatus: ProgrammeLinkageStatus;
  disclosure: string;
  programmes: Array<{ programmeId: string; itemCount: number }>;
  unlinkedCount: number;
}

export type LoanerUrgencyBand = "nominal" | "amber_4h" | "red_overdue";

export interface ActiveLoanerRow {
  eventId: string;
  itemId: string;
  nomenclature: string;
  toPerson: string;
  locationId: string | null;
  recordedAtIso: string;
  dueBackAtIso: string | null;
  elapsedMinutes: number;
  urgencyBand: LoanerUrgencyBand;
  note: string;
}


// P0 NAMP Tool Control Program (TCP) records - COMNAVAIRFORINST 4790.2D §12.1.4.13
export interface MissingToolReportRecord {
  mtrId: string;
  packSha256: PackKey;
  itemId: string;
  containerId: string | null;
  drawerItemNum: string | null;
  jobRef: string | null;
  discoveredBy: string;
  discoveredAtIso: string;
  bunosSernosWorked: string[];
  bunosSernosSearched: string[];
  searchStartedAtIso: string | null;
  searchCompletedAtIso: string | null;
  outcome: "OPEN" | "FOUND" | "NOT_FOUND";
  stopWorkActive: boolean;
  productionNotifiedIso: string | null;
  qaNotifiedIso: string | null;
  logbookEntryMade: boolean;
  carryoverShiftCount: number;
  lastBriefedAtIso: string | null;
  closedBy: string | null;
  closedAtIso: string | null;
  resolutionNote: string;
  retentionUntil: string;
}

export interface AssetStopWorkLockRecord {
  lockId: string;
  packSha256: PackKey;
  assetRef: string;
  mtrId: string;
  reason: string;
  lockedAtIso: string;
  clearedAtIso: string | null;
  clearedBy: string | null;
  clearanceAuthority: string | null;
}

export interface BrokenToolReportRecord {
  btrId: string;
  packSha256: PackKey;
  itemId: string;
  containerId: string | null;
  drawerItemNum: string | null;
  reportedBy: string;
  reportedAtIso: string;
  conditionSummary: string;
  missingPieces: boolean;
  linkedMtrId: string | null;
  disposition: "PENDING" | "REPAIR" | "REPLACE" | "SURVEY" | "DRMO";
  replacementAuthorized: boolean;
  replacementEventId: string | null;
  reviewedBy: string | null;
  reviewedAtIso: string | null;
  retentionUntil: string;
}

export interface TurnoverSnapshotRecord {
  snapshotId: string;
  packSha256: PackKey;
  shiftFrom: string;
  shiftTo: string;
  signedAtIso: string | null; // null = unsigned draft (honest absence)
  itemCountSnapshot: number;
  openLoanerIds: string[];
  damagedItemIds: string[];
  unlocatedCountSnapshot: number;
  deltaSummaryNote: string;
  createdAtIso: string;
  // P0 NAMP dual-attestation & MTR carryover extensions
  outgoingRoName?: string | null;
  outgoingSignedAtIso?: string | null;
  incomingRoName?: string | null;
  incomingSignedAtIso?: string | null;
  openMtrIds?: string[];
  isLocked?: boolean;
}

export interface TurnoverDiff {
  previousSnapshotId: string | null;
  previousSnapshotAtIso: string | null;
  newLoaners: CustodyEventRecord[];
  returnedSinceLast: CustodyEventRecord[];
  newlyFlaggedBroken: CustodyEventRecord[];
  unlocatedDelta: number;
}

export interface FsmaoPacketData {
  generatedAtIso: string;
  generatedAtLabel: string;
  populationLabel: string;
  packSha256: string;
  workingStateBackend: string;
  totalItems: number;
  shortfallCount: number;
  shortfallsByClass: Array<{ className: string; label: string; computed: number; imported: number }>;
  unlocatedTotal: number;
  triagedCount: number;
  activeLoanersCount: number;
  damagedItems: Array<{ itemId: string; nomenclature: string; conditionNote: string | null }>;
  ksdGaps: {
    missingNsnCount: number;
    missingPartNumberCount: number;
    unanchoredPlatesCount: number;
  };
  closedSessionsCount: number;
  latestP485LineageOk: boolean;
}

export interface PrintableLabelSpec {
  id: string;
  kind: "item" | "location" | "shadow_board";
  title: string;
  subtitle: string | null;
  payload: string;
}

// CP-44 / downtime plan D-1 to D-5: the downtime period as one served
// record. The period record carries its reserved identifier block (D-3),
// its append-only register lines, its back-fit proposals (D-4), and its
// closing reconciliation standing (D-5); the packet (D-2) is generated
// from served records over this record and the register, never stored.
export type DowntimeSeverity = "under_threshold" | "over_threshold" | "single_capability";

export interface DowntimeReservedRange {
  workCenter: string;
  fromSeq: number;
  toSeq: number;
}

export interface DowntimeRegisterLine {
  lineId: string; // period-born: `${prefix}-${seq}` inside the reserved block
  seq: number;
  subjectRef: string;
  action: string;
  initiator: string;
  recordedAtIso: string;
}

export type DowntimeProposalState = "proposed" | "confirmed" | "held" | "conflict";

export interface DowntimeBackfitProposal {
  proposalId: string;
  registerLineId: string;
  itemId: string;
  countedQty: number | null; // null with state "illegible" carried in note (DC-6)
  illegible: boolean;
  originator: string;
  provenance: string;
  state: DowntimeProposalState;
  decidedBy: string | null;
  decidedAtIso: string | null;
  heldReason: string | null; // the filing the held leg waits on (D-4), or the conflict ground (DC-2)
}

export interface DowntimeClosingStanding {
  closedBy: string;
  closedAtIso: string;
  matchedCount: number;
  conflictCount: number;
  held: Array<{ proposalId: string; heldReason: string }>;
  orphanLineIds: string[]; // register lines with no proposal and no disposition (DC-7 gaps)
  attestation: string;
}

export interface DowntimePeriodRecord {
  periodId: string;
  packSha256: PackKey;
  openedBy: string;
  openedAtIso: string;
  scopeKind: "location" | "kit" | "population";
  scopeRef: string;
  severity: DowntimeSeverity;
  reason: string;
  state: "open" | "closed";
  identifierPrefix: string;
  reservedRanges: DowntimeReservedRange[];
  retention: string;
  registerLines: DowntimeRegisterLine[];
  proposals: DowntimeBackfitProposal[];
  closing: DowntimeClosingStanding | null;
  backfitSessionId?: string | null; // the period's back-fit count session (D-4), opened at its first confirmed proposal
}

export interface WaveAState {
  schema: "tracker-wave-a-state-v2";
  packSha256: PackKey;
  triageDecisions: TriageDecisionRecord[];
  custodyEvents: CustodyEventRecord[];
  turnoverSnapshots: TurnoverSnapshotRecord[];
  lifecycleActs: LifecycleActRecord[];
  queueResolutions: QueueResolutionAct[];
  locationMovements: LocationMovementRecord[];
  placements: PlacementRecord[];
  savedViews: SavedViewRecord[];
  missingToolReports?: MissingToolReportRecord[];
  assetStopWorkLocks?: AssetStopWorkLockRecord[];
  brokenToolReports?: BrokenToolReportRecord[];
  downtimePeriods?: DowntimePeriodRecord[];
  decisionActs?: DecisionActRecord[];
  requisitions?: RequisitionRecord[];
}

export interface WaveADeltaBundle {
  schema: "ops-wave-a-deltas-v1";
  exportedAtIso: string;
  packSha256: PackKey;
  triageDecisions: TriageDecisionRecord[];
  custodyEvents: CustodyEventRecord[];
  turnoverSnapshots: TurnoverSnapshotRecord[];
  lifecycleActs?: LifecycleActRecord[];
  queueResolutions?: QueueResolutionAct[];
  locationMovements?: LocationMovementRecord[];
  placements?: PlacementRecord[];
  savedViews?: SavedViewRecord[];
  missingToolReports?: MissingToolReportRecord[];
  assetStopWorkLocks?: AssetStopWorkLockRecord[];
  brokenToolReports?: BrokenToolReportRecord[];
  downtimePeriods?: DowntimePeriodRecord[];
  decisionActs?: DecisionActRecord[];
  requisitions?: RequisitionRecord[];
}
