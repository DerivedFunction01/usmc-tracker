/** Readiness horizon timeline derivation (IO-29).
 *
 * The readiness suite's horizon form: every dated obligation the
 * register carries, on one timeline ordered by when it falls due:
 * open custody due-backs (from the custody events standing
 * unresolved) and calibration dues (from the items' served cal due
 * dates). Each entry names its item and whether it already stands
 * overdue at the reading instant. Pure over its inputs; the serving
 * port supplies the records and the clock. */

export interface HorizonCustodyInput {
  readonly itemId: string;
  readonly kind: string;
  readonly dueBackAtIso: string | null;
  readonly resolvedByEventId: string | null;
  readonly toPerson?: string | null;
}

export interface HorizonCalDueInput {
  readonly itemId: string;
  readonly calDueDate: string | null;
}

export interface HorizonEntry {
  readonly atIso: string;
  readonly kind: "loaner_due" | "calibration_due";
  readonly itemId: string;
  readonly detail: string;
  readonly overdue: boolean;
}

export function buildHorizonTimeline(
  custodyEvents: readonly HorizonCustodyInput[],
  calDues: readonly HorizonCalDueInput[],
  nowIso: string
): HorizonEntry[] {
  const nowMs = Date.parse(nowIso);
  const entries: HorizonEntry[] = [];
  for (const e of custodyEvents) {
    if (!e.dueBackAtIso || e.resolvedByEventId) continue;
    if (e.kind !== "checkout" && e.kind !== "loan" && e.kind !== "subcustody") continue;
    entries.push({
      atIso: e.dueBackAtIso,
      kind: "loaner_due",
      itemId: e.itemId,
      detail: e.toPerson ? `Due back from ${e.toPerson}` : "Due back",
      overdue: Date.parse(e.dueBackAtIso) < nowMs,
    });
  }
  const seenCal = new Set<string>();
  for (const c of calDues) {
    if (!c.calDueDate || seenCal.has(c.itemId)) continue;
    seenCal.add(c.itemId);
    const atIso = c.calDueDate.includes("T") ? c.calDueDate : `${c.calDueDate}T00:00:00.000Z`;
    entries.push({
      atIso,
      kind: "calibration_due",
      itemId: c.itemId,
      detail: "Calibration due",
      overdue: Date.parse(atIso) < nowMs,
    });
  }
  return entries.sort(
    (a, b) => a.atIso.localeCompare(b.atIso) || a.itemId.localeCompare(b.itemId)
  );
}
