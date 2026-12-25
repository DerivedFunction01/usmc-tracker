/** Vehicle-state model for the Plan family: the pack's served vehicle
 * population (vehicle_state.json, the payload the API serves at
 * /api/vehicle-state, inlined into the build by the
 * pack-vehicle-state virtual module) and its readiness composition,
 * the counts a readiness face reads. The composition is derived whole
 * from the served rows: the total vehicle count, the deadlined count,
 * and one count per readiness category standing in the population,
 * read in the fleet's canonical category order. */
import { humanLabel } from "../labels/humanLabels";

export interface VehicleStateVehicle {
  uid: string;
  readiness: string;
  deadlined: boolean;
}

export interface VehicleReadinessCategory {
  value: string;
  label: string;
  count: number;
}

export interface VehicleReadinessComposition {
  total: number;
  deadlined: number;
  categories: VehicleReadinessCategory[];
}

/** The fleet's readiness categories in their canonical reading order.
 * A category standing in the population reads in this order; any
 * further standing value reads after them, by value. */
export const READINESS_CATEGORY_ORDER = ["FMC", "NMCM", "NMCS", "HOLD"] as const;

function vehicleRows(raw: unknown): VehicleStateVehicle[] {
  if (!raw || typeof raw !== "object") return [];
  const vehicles = (raw as { vehicles?: unknown }).vehicles;
  if (!Array.isArray(vehicles)) return [];
  const rows: VehicleStateVehicle[] = [];
  for (const v of vehicles) {
    if (!v || typeof v !== "object") continue;
    const row = v as { uid?: unknown; readiness?: unknown; deadlined?: unknown };
    rows.push({
      uid: String(row.uid ?? ""),
      readiness: String(row.readiness ?? "").trim().toUpperCase(),
      deadlined: row.deadlined === true,
    });
  }
  return rows;
}

/** The readiness composition of one pack's served vehicle-state
 * payload, or null when no vehicle population stands in it. */
export function vehicleReadinessComposition(raw: unknown): VehicleReadinessComposition | null {
  const rows = vehicleRows(raw);
  if (rows.length === 0) return null;
  const counts = new Map<string, number>();
  let deadlined = 0;
  for (const row of rows) {
    if (row.deadlined) deadlined += 1;
    if (row.readiness) counts.set(row.readiness, (counts.get(row.readiness) ?? 0) + 1);
  }
  const orderIndex = (value: string) => {
    const i = (READINESS_CATEGORY_ORDER as readonly string[]).indexOf(value);
    return i === -1 ? READINESS_CATEGORY_ORDER.length : i;
  };
  const ordered = [...counts.keys()].sort(
    (a, b) => orderIndex(a) - orderIndex(b) || a.localeCompare(b),
  );
  return {
    total: rows.length,
    deadlined,
    categories: ordered.map((value) => ({
      value,
      label: humanLabel(value),
      count: counts.get(value) ?? 0,
    })),
  };
}
