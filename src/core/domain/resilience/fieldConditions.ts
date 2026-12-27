/**
 * EAFG-B07: accessibility and degraded field conditions. The
 * field profile resolves the standing conditions (glare, gloves,
 * low battery) to the concrete presentation the face applies:
 * larger touch targets and type under gloves, a high-contrast
 * sun-readable form under glare, and motion and refresh restraint
 * under low battery. The default profile is the standing form.
 */
export interface FieldConditions {
  readonly glare?: boolean;
  readonly gloves?: boolean;
  readonly lowBattery?: boolean;
}

export interface FieldProfile {
  readonly minTouchTargetPx: number;
  readonly fontScale: number;
  readonly contrast: "standard" | "high";
  readonly motion: "full" | "reduced";
  readonly autoRefresh: boolean;
}

export function resolveFieldProfile(conditions: FieldConditions): FieldProfile {
  return {
    minTouchTargetPx: conditions.gloves ? 48 : 36,
    fontScale: conditions.gloves ? 1.125 : 1,
    contrast: conditions.glare ? "high" : "standard",
    motion: conditions.lowBattery ? "reduced" : "full",
    autoRefresh: !conditions.lowBattery,
  };
}
