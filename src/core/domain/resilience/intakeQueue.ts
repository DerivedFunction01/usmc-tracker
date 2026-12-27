/**
 * EAFG-007: blank-sheet intake and zero-AI routing with holding
 * queue. A blank-sheet submission enters the holding queue as a
 * draft with no automated routing of any kind: its route is the
 * literal "manual" and it leaves the queue only through a named
 * operator act (assign or reject, each with the operator named).
 */
export interface HoldingEntry {
  readonly entryId: string;
  readonly title: string;
  readonly submittedBy: string;
  readonly route: "manual";
  readonly state: "held" | "assigned" | "rejected";
  readonly assignee: string | null;
  readonly decidedBy: string | null;
}

export function submitBlankSheet(input: {
  readonly entryId: string;
  readonly title: string;
  readonly submittedBy: string;
}): HoldingEntry {
  if (!input.entryId.trim() || !input.title.trim() || !input.submittedBy.trim()) {
    throw new Error("Intake validation failed: entryId, title, and submittedBy are required.");
  }
  return {
    entryId: input.entryId,
    title: input.title,
    submittedBy: input.submittedBy,
    route: "manual",
    state: "held",
    assignee: null,
    decidedBy: null,
  };
}

export function decideHoldingEntry(
  entry: HoldingEntry,
  decision: { readonly action: "assign" | "reject"; readonly operator: string; readonly assignee?: string },
): HoldingEntry {
  if (entry.state !== "held") {
    throw new Error(`Intake validation failed: entry ${entry.entryId} is already ${entry.state}.`);
  }
  if (!decision.operator.trim()) {
    throw new Error("Intake validation failed: the deciding operator is required.");
  }
  if (decision.action === "assign") {
    if (!decision.assignee?.trim()) {
      throw new Error("Intake validation failed: an assignee is required to assign.");
    }
    return { ...entry, state: "assigned", assignee: decision.assignee, decidedBy: decision.operator };
  }
  return { ...entry, state: "rejected", decidedBy: decision.operator };
}
