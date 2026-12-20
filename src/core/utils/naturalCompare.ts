/** Shared natural numeric comparator (e.g. "2" < "10", "LOC-2" < "LOC-10"). */
const collator = new Intl.Collator(undefined, { numeric: true, sensitivity: "base" });

export function naturalCompare(a: string | number | null | undefined, b: string | number | null | undefined): number {
  const sa = a === null || a === undefined ? "" : String(a);
  const sb = b === null || b === undefined ? "" : String(b);
  return collator.compare(sa, sb);
}
