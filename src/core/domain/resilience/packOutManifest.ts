/**
 * EAFG-B10: pre-flight and embark pack-out manifest. The manifest
 * stands a required set against the population actually packed:
 * every required item is present or named missing, quantities
 * short of the requirement are named with the shortfall, and the
 * manifest is complete only when nothing is missing or short.
 */
export interface PackOutRequirement {
  readonly id: string;
  readonly name: string;
  readonly requiredQty: number;
}

export interface PackOutLine {
  readonly id: string;
  readonly name: string;
  readonly requiredQty: number;
  readonly packedQty: number;
  readonly state: "packed" | "short" | "missing";
}

export interface PackOutManifest {
  readonly lines: readonly PackOutLine[];
  readonly complete: boolean;
}

export function buildPackOutManifest(
  requirements: readonly PackOutRequirement[],
  packed: Readonly<Record<string, number>>,
): PackOutManifest {
  const lines = requirements.map((req) => {
    const packedQty = packed[req.id] ?? 0;
    const state: PackOutLine["state"] =
      packedQty === 0 ? "missing" : packedQty < req.requiredQty ? "short" : "packed";
    return { id: req.id, name: req.name, requiredQty: req.requiredQty, packedQty, state };
  });
  return { lines, complete: lines.every((line) => line.state === "packed") };
}
