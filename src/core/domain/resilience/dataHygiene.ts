/**
 * EAFG-B09: long-tail data hygiene. One scan over the standing
 * population names the three long-tail classes: duplicate serials
 * (one serial carried by more than one item), cannibalized parts
 * (an item marked as a parts source that still stands at a deploy
 * location), and temporary loan-outs standing past their return
 * date. The scan reports; it never rewrites a record.
 */
import { diffDaysIso, isValidIsoDate } from "../../utils/dates";

export interface HygieneItem {
  readonly id: string;
  readonly serial?: string;
  readonly status: string;
  readonly location: string;
  readonly loanReturnDue?: string;
}

export interface HygieneFinding {
  readonly kind: "duplicate-serial" | "cannibalized-deployed" | "loan-overdue";
  readonly itemIds: readonly string[];
  readonly detail: string;
}

export function scanDataHygiene(
  items: readonly HygieneItem[],
  referenceDateIso: string,
): readonly HygieneFinding[] {
  const findings: HygieneFinding[] = [];
  const bySerial = new Map<string, string[]>();
  for (const item of items) {
    if (item.serial?.trim()) {
      const list = bySerial.get(item.serial) ?? [];
      list.push(item.id);
      bySerial.set(item.serial, list);
    }
  }
  for (const [serial, ids] of [...bySerial.entries()].sort()) {
    if (ids.length > 1) {
      findings.push({
        kind: "duplicate-serial",
        itemIds: [...ids].sort(),
        detail: `serial ${serial} carried by ${ids.length} items`,
      });
    }
  }
  for (const item of items) {
    if (item.status === "cannibalized" && item.location !== "parts-store") {
      findings.push({
        kind: "cannibalized-deployed",
        itemIds: [item.id],
        detail: `parts source stands at ${item.location}`,
      });
    }
    if (
      item.loanReturnDue &&
      isValidIsoDate(item.loanReturnDue) &&
      diffDaysIso(item.loanReturnDue, referenceDateIso) < 0
    ) {
      findings.push({
        kind: "loan-overdue",
        itemIds: [item.id],
        detail: `loan return due ${item.loanReturnDue}, ${-diffDaysIso(item.loanReturnDue, referenceDateIso)} day(s) past`,
      });
    }
  }
  return findings;
}
