/** Headless port for the grouped parametric tool families (Q5):
 * the population's grouped-families data merged over the mounts
 * closure, in the spatial overlay port's collection form. Zero SQL;
 * the check acts on the face are session-local and never written. */
import { useMemo } from "react";
import groupedRawByPack from "virtual:pack-data/grouped-families-v2.1";
import archetypeRawByPack from "virtual:pack-q5-archetypes";
import { useLazyPackData } from "../../lazyPackData";
import { getAllowedPackIds, normalizePackKey } from "../../packIsolation";
import {
  mergeGroupedFamilies,
  type GroupedFamiliesData,
} from "../../domain/spatial/groupedFamilies";
import type { Q5FamilyRecord } from "../../domain/itemProjections";

export type { Q5FamilyRecord, Q5InstanceRow } from "../../domain/itemProjections";

const EMPTY_GROUPED_BY_PACK: Record<string, GroupedFamiliesData> = {};
const EMPTY_ARCHETYPE_BY_PACK: Record<string, Record<string, string>> = {};

export interface GroupedFamiliesPort {
  populationKey: string;
  families: Q5FamilyRecord[];
  /** The family's archetype OBJ text (its own geometry, for the
   * silhouette preview), or null where no allowed pack carries it. */
  archetypeObjFor: (familyId: string) => string | null;
}

export function useGroupedFamilies(population: string): GroupedFamiliesPort {
  const populationKey = normalizePackKey(population) || "unloaded";
  // Both families ride the per-destination split (RP-308): on the
  // hosted face their data files are fetched on first use of this
  // port and the port re-reads when they land.
  const groupedByPack = useLazyPackData(
    (groupedRawByPack ?? {}) as unknown as Record<string, GroupedFamiliesData>,
    EMPTY_GROUPED_BY_PACK,
  );
  const archetypeByPack = useLazyPackData(
    (archetypeRawByPack ?? {}) as unknown as Record<string, Record<string, string>>,
    EMPTY_ARCHETYPE_BY_PACK,
  );

  return useMemo(() => {
    const allowed = getAllowedPackIds(populationKey);
    const { families, archetypeObjByFamily } = mergeGroupedFamilies(
      groupedByPack,
      archetypeByPack,
      allowed,
    );
    return {
      populationKey,
      families,
      archetypeObjFor: (familyId: string) => archetypeObjByFamily.get(familyId) ?? null,
    };
  }, [populationKey, groupedByPack, archetypeByPack]);
}
