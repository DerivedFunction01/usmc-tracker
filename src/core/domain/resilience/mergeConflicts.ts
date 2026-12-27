/**
 * EAFG-B03: multi-operator offline conflict merge. Three-way merge
 * over flat record fields: a field changed on one side only takes
 * that side; changed on both sides to the same value converges;
 * changed on both sides to different values is a named conflict
 * and the base value stands until an operator resolves it. No
 * field is ever silently overwritten.
 */
export type FlatRecord = Readonly<Record<string, string>>;

export interface MergeConflict {
  readonly recordId: string;
  readonly field: string;
  readonly base: string | null;
  readonly local: string | null;
  readonly remote: string | null;
}

export interface MergeResult {
  readonly merged: Readonly<Record<string, FlatRecord>>;
  readonly conflicts: readonly MergeConflict[];
}

function mergeOne(
  recordId: string,
  base: FlatRecord,
  local: FlatRecord,
  remote: FlatRecord,
  conflicts: MergeConflict[],
): FlatRecord {
  const fields = new Set([...Object.keys(base), ...Object.keys(local), ...Object.keys(remote)]);
  const out: Record<string, string> = {};
  for (const field of fields) {
    const b = base[field] ?? null;
    const l = local[field] ?? null;
    const r = remote[field] ?? null;
    if (l === r) {
      if (l !== null) out[field] = l;
    } else if (b === l) {
      if (r !== null) out[field] = r;
    } else if (b === r) {
      if (l !== null) out[field] = l;
    } else {
      conflicts.push({ recordId, field, base: b, local: l, remote: r });
      if (b !== null) out[field] = b;
    }
  }
  return out;
}

export function mergeOfflineEdits(
  base: Readonly<Record<string, FlatRecord>>,
  local: Readonly<Record<string, FlatRecord>>,
  remote: Readonly<Record<string, FlatRecord>>,
): MergeResult {
  const ids = new Set([...Object.keys(base), ...Object.keys(local), ...Object.keys(remote)]);
  const conflicts: MergeConflict[] = [];
  const merged: Record<string, FlatRecord> = {};
  for (const id of [...ids].sort()) {
    merged[id] = mergeOne(id, base[id] ?? {}, local[id] ?? {}, remote[id] ?? {}, conflicts);
  }
  return { merged, conflicts };
}
