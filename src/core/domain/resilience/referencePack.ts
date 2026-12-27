/**
 * EAFG-003: scoped reference pack builder.
 *
 * A reference pack carries reference facts only (identity, name,
 * system, location, model), never quantities, custody, or status.
 * The builder takes the standing population, applies the caller's
 * scope, and returns a deterministic, fingerprinted pack whose
 * records are sorted by id so two builds over the same population
 * and scope are byte-identical in content.
 */
import { canonicalJson, sha256HexSync } from "../../hash";

export interface ReferenceRecord {
  readonly id: string;
  readonly name: string;
  readonly system?: string;
  readonly location?: string;
  readonly model?: string;
}

export interface ReferencePackScope {
  readonly systems?: readonly string[];
  readonly locations?: readonly string[];
  readonly requireModel?: boolean;
}

export interface ScopedReferencePack {
  readonly referenceOnly: true;
  readonly records: readonly ReferenceRecord[];
  readonly countsBySystem: Readonly<Record<string, number>>;
  readonly excludedCount: number;
  readonly fingerprint: string;
}

function inScope(record: ReferenceRecord, scope: ReferencePackScope): boolean {
  if (scope.systems && scope.systems.length > 0) {
    if (!record.system || !scope.systems.includes(record.system)) return false;
  }
  if (scope.locations && scope.locations.length > 0) {
    if (!record.location || !scope.locations.includes(record.location)) return false;
  }
  if (scope.requireModel && !record.model) return false;
  return true;
}

export function buildScopedReferencePack(
  population: readonly ReferenceRecord[],
  scope: ReferencePackScope = {},
): ScopedReferencePack {
  const seen = new Set<string>();
  const kept: ReferenceRecord[] = [];
  for (const record of population) {
    if (!record.id || seen.has(record.id)) continue;
    if (!inScope(record, scope)) continue;
    seen.add(record.id);
    kept.push({
      id: record.id,
      name: record.name,
      ...(record.system !== undefined ? { system: record.system } : {}),
      ...(record.location !== undefined ? { location: record.location } : {}),
      ...(record.model !== undefined ? { model: record.model } : {}),
    });
  }
  kept.sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
  const countsBySystem: Record<string, number> = {};
  for (const record of kept) {
    const key = record.system ?? "(none)";
    countsBySystem[key] = (countsBySystem[key] ?? 0) + 1;
  }
  const fingerprint = sha256HexSync(canonicalJson(kept));
  return {
    referenceOnly: true,
    records: kept,
    countsBySystem,
    excludedCount: population.length - kept.length,
    fingerprint,
  };
}
