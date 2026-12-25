/** Grouped parametric family records (the Q5 grouped tool families):
 * the raw-to-record mapping in the zip hydrator's standing form, and
 * the mounts-closure merge the grouped-families port serves. Pure:
 * the by-pack data maps arrive as arguments, so the merge is provable
 * offline against fixed fixtures. */
import type { Q5FamilyRecord, Q5InstanceRow } from "../itemProjections";

export interface RawGroupedInstance {
  id?: unknown;
  n?: unknown;
  name?: unknown;
  k?: unknown;
  kit_membership?: unknown;
  e?: unknown;
  etched_or_control_id?: unknown;
  s?: unknown;
  parsed_size?: unknown;
  st?: unknown;
  status?: unknown;
  l?: unknown;
  location_id?: unknown;
}

export interface RawGroupedFamily {
  family_id?: unknown;
  code?: unknown;
  name?: unknown;
  short_name?: unknown;
  obj_archetype?: unknown;
  svg_archetype?: unknown;
  mesh_stats?: { vertices: number; faces: number; triangles: number };
  instance_count?: unknown;
  kit_breakdown?: Record<string, number>;
  instances?: RawGroupedInstance[];
}

export interface GroupedFamiliesData {
  families?: RawGroupedFamily[];
}

function instanceSize(inst: RawGroupedInstance): string {
  if (typeof inst.parsed_size === "object" && inst.parsed_size !== null) {
    const ps = inst.parsed_size as Record<string, unknown>;
    return (
      [
        ps.drive_in ? `${String(ps.drive_in)}" dr` : "",
        String(ps.size_label || ""),
      ]
        .filter(Boolean)
        .join(", ") || String(inst.name || inst.n || "")
    );
  }
  return String(inst.parsed_size || inst.s || inst.name || inst.n || "");
}

export function mapGroupedInstance(inst: RawGroupedInstance): Q5InstanceRow {
  return {
    id: String(inst.id || ""),
    n: String(inst.name || inst.n || ""),
    k: String(inst.kit_membership || inst.k || ""),
    e: String(inst.etched_or_control_id || inst.e || ""),
    s: instanceSize(inst),
    st: String(inst.status || inst.st || "present"),
    l: String(inst.location_id || inst.l || ""),
  };
}

export function mapGroupedFamily(fam: RawGroupedFamily): Q5FamilyRecord {
  return {
    family_id: String(fam.family_id || ""),
    code: String(fam.code || ""),
    name: String(fam.name || ""),
    short_name: String(fam.short_name || ""),
    obj_archetype: String(fam.obj_archetype || ""),
    svg_archetype: String(fam.svg_archetype || ""),
    mesh_stats: fam.mesh_stats || { vertices: 0, faces: 0, triangles: 0 },
    instance_count: Number(fam.instance_count || 0),
    kit_breakdown: fam.kit_breakdown || {},
    instances: Array.isArray(fam.instances) ? fam.instances.map(mapGroupedInstance) : [],
  };
}

export interface MergedGroupedFamilies {
  families: Q5FamilyRecord[];
  /** Archetype OBJ text by family id, from the first allowed pack
   * that carries the family's geometry. */
  archetypeObjByFamily: Map<string, string>;
}

/** Merge the grouped families over the mounts closure, in the
 * spatial overlay port's collection form: every allowed pack
 * contributes, and where two packs carry the same family the record
 * carrying the instance rows stands (a family-level record never
 * displaces an instance-carrying one). */
export function mergeGroupedFamilies(
  groupedByPack: Record<string, GroupedFamiliesData>,
  archetypeByPack: Record<string, Record<string, string>>,
  allowedIds: readonly string[],
): MergedGroupedFamilies {
  const byFamily = new Map<string, Q5FamilyRecord>();
  const archetypeObjByFamily = new Map<string, string>();
  for (const id of allowedIds) {
    const data = groupedByPack[id];
    if (data && Array.isArray(data.families)) {
      for (const raw of data.families) {
        const fam = mapGroupedFamily(raw);
        if (!fam.family_id) continue;
        const existing = byFamily.get(fam.family_id);
        if (!existing) {
          byFamily.set(fam.family_id, fam);
          continue;
        }
        // The record carrying more instance rows stands; the other
        // record fills the archetype's mesh stats and kit breakdown
        // where the standing record carries none.
        const winner = fam.instances.length > existing.instances.length ? fam : existing;
        const donor = winner === fam ? existing : fam;
        byFamily.set(fam.family_id, {
          ...winner,
          mesh_stats: winner.mesh_stats.vertices > 0 ? winner.mesh_stats : donor.mesh_stats,
          kit_breakdown:
            Object.keys(winner.kit_breakdown).length > 0
              ? winner.kit_breakdown
              : donor.kit_breakdown,
        });
      }
    }
    const archetypes = archetypeByPack[id];
    if (archetypes) {
      for (const [familyId, objText] of Object.entries(archetypes)) {
        if (!archetypeObjByFamily.has(familyId)) {
          archetypeObjByFamily.set(familyId, objText);
        }
      }
    }
  }
  const families = [...byFamily.values()].sort((a, b) =>
    a.family_id.localeCompare(b.family_id, undefined, { numeric: true }),
  );
  return { families, archetypeObjByFamily };
}
