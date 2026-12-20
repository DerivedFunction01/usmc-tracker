/** Unified Wave A shared TypeScript contracts (A1, A2, A3, A4, A6).
 * D2 freeze: zero SQLite schema changes. All operational records are
 * pack records on the pack/storage layer (see packRecords.ts). */

export type PackKey = string; // Active pack SHA-256 / pack_id

export type TriageStatus =
  | "assigned"
  | "unverified"
  | "duplicate"
  | "deferred"
  | "damaged";

export interface TriageDecisionRecord {
  id: string; // `${packSha256}:${itemId}`
  packSha256: PackKey;
  itemId: string;
  status: TriageStatus;
  suggestedLocationId: string | null;
  assignedLocationId: string | null;
  note: string;
  operatorId: string | null;
  updatedAtIso: string;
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

export type CustodyEventKind = "checkout" | "return" | "flag_broken";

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
  populationLabel: string;
  packSha256: string;
  workingStateBackend: string;
  totalItems: number;
  shortfallCount: number;
  shortfallsByClass: Array<{ className: string; computed: number; imported: number }>;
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

export interface WaveADeltaBundle {
  schema: "eaf-wave-a-deltas-v1";
  exportedAtIso: string;
  packSha256: PackKey;
  triageDecisions: TriageDecisionRecord[];
  custodyEvents: CustodyEventRecord[];
  turnoverSnapshots: TurnoverSnapshotRecord[];
}
