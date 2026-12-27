/** Shift turnover snapshot with since-last diff, served and signed
 * (IO-10).
 *
 * A turnover is a served record, not a local note: a snapshot of the
 * standing population (item, open-loaner, damaged, and unlocated
 * counts), the diff against the previous snapshot (new loaners,
 * returns, newly flagged damaged, unlocated delta), and a signing act
 * by the outgoing and the incoming custodian. A snapshot stands
 * unsigned until both have signed; a one-sided signature never reads
 * as a completed turnover.
 */

export type TurnoverItemStatus = "present" | "loaned" | "damaged" | "unlocated";

export interface TurnoverItem {
  itemId: string;
  status: TurnoverItemStatus;
  /** The holder while the item is out on loan; empty otherwise. */
  holder: string;
}

export interface TurnoverSnapshot {
  snapshotId: string;
  scopeLabel: string;
  takenAt: string;
  totalItems: number;
  presentCount: number;
  openLoanerCount: number;
  damagedCount: number;
  unlocatedCount: number;
  /** Item ids by status, sorted: the snapshot's own evidence. */
  loanedItemIds: string[];
  damagedItemIds: string[];
  unlocatedItemIds: string[];
  outgoingSignature: { signer: string; signedAt: string } | null;
  incomingSignature: { signer: string; signedAt: string } | null;
}

export interface TurnoverDiff {
  newLoanerItemIds: string[];
  returnedItemIds: string[];
  newlyDamagedItemIds: string[];
  repairedItemIds: string[];
  unlocatedDelta: number;
  newlyUnlocatedItemIds: string[];
  locatedItemIds: string[];
}

export function buildTurnoverSnapshot(
  snapshotId: string,
  scopeLabel: string,
  takenAt: string,
  items: TurnoverItem[],
): TurnoverSnapshot {
  const ids = (status: TurnoverItemStatus) =>
    items.filter((i) => i.status === status).map((i) => i.itemId).sort();
  return {
    snapshotId,
    scopeLabel,
    takenAt,
    totalItems: items.length,
    presentCount: items.filter((i) => i.status === "present").length,
    openLoanerCount: items.filter((i) => i.status === "loaned").length,
    damagedCount: items.filter((i) => i.status === "damaged").length,
    unlocatedCount: items.filter((i) => i.status === "unlocated").length,
    loanedItemIds: ids("loaned"),
    damagedItemIds: ids("damaged"),
    unlocatedItemIds: ids("unlocated"),
    outgoingSignature: null,
    incomingSignature: null,
  };
}

/** The since-last diff: what changed between the previous snapshot
 * and this one, in the turnover's own terms. */
export function diffTurnover(previous: TurnoverSnapshot, next: TurnoverSnapshot): TurnoverDiff {
  const delta = (before: string[], after: string[]) => after.filter((id) => !before.includes(id));
  return {
    newLoanerItemIds: delta(previous.loanedItemIds, next.loanedItemIds),
    returnedItemIds: delta(next.loanedItemIds, previous.loanedItemIds),
    newlyDamagedItemIds: delta(previous.damagedItemIds, next.damagedItemIds),
    repairedItemIds: delta(next.damagedItemIds, previous.damagedItemIds),
    unlocatedDelta: next.unlocatedCount - previous.unlocatedCount,
    newlyUnlocatedItemIds: delta(previous.unlocatedItemIds, next.unlocatedItemIds),
    locatedItemIds: delta(next.unlocatedItemIds, previous.unlocatedItemIds),
  };
}

export function signTurnover(
  snapshot: TurnoverSnapshot,
  role: "outgoing" | "incoming",
  signer: string,
  signedAt: string,
): TurnoverSnapshot {
  const signature = { signer: signer.trim(), signedAt };
  if (!signature.signer) return snapshot;
  return role === "outgoing"
    ? { ...snapshot, outgoingSignature: signature }
    : { ...snapshot, incomingSignature: signature };
}

/** A turnover is complete only when both sides have signed. */
export function turnoverSigned(snapshot: TurnoverSnapshot): boolean {
  return snapshot.outgoingSignature !== null && snapshot.incomingSignature !== null;
}
