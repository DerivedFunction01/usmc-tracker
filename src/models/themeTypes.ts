// OH-01 S2 Canonical Single Model Home (consolidated from src/themes/g-c4-unified/types.ts)
// Layer: models (leaf package, zero imports from adapters/themes/features)

/** Shared types for G-T25 Power BI Readiness Analytics Dashboard. */

export type ThemePolarity = "light" | "dark" | "nvg";

export interface BiSlicers {
  shortfallClass: string | null;
  fscGroup: string | null;
  locationBay: string | null;
  conditionStatus: string | null;
  unlocatedOnly: boolean;
  systemOrKit: string | null;
  search: string;
}

export interface BiBookmark {
  id: string;
  label: string;
  description: string;
  preset: boolean;
  polarity?: ThemePolarity;
  slicers: BiSlicers;
}

export const EMPTY_SLICERS: BiSlicers = {
  shortfallClass: null,
  fscGroup: null,
  locationBay: null,
  conditionStatus: null,
  unlocatedOnly: false,
  systemOrKit: null,
  search: "",
};

export const PRESET_BOOKMARKS: BiBookmark[] = [
  {
    id: "preset-all",
    label: "All Readiness",
    description: "Unfiltered baseline across every item and shortfall",
    preset: true,
    slicers: { ...EMPTY_SLICERS },
  },
  {
    id: "preset-fsmao",
    label: "FSMAO Audit",
    description: "Focus on unlocated items driving audit discrepancies",
    preset: true,
    slicers: { ...EMPTY_SLICERS, unlocatedOnly: true },
  },
  {
    id: "preset-night",
    label: "Night Shift",
    description: "Red-light (NVG) polarity focused on awaiting-order shortfalls",
    preset: true,
    polarity: "nvg",
    slicers: { ...EMPTY_SLICERS, shortfallClass: "awaiting_order" },
  },
  {
    id: "preset-mt-clean",
    label: "MT Clean Check",
    description: "Assigned FSC items excluding unlocated overflow",
    preset: true,
    polarity: "light",
    slicers: { ...EMPTY_SLICERS, unlocatedOnly: false, conditionStatus: "UNSET" },
  },
];

export function hasAnySlicer(s: BiSlicers): boolean {
  return Boolean(
    s.shortfallClass ||
    s.fscGroup ||
    s.locationBay ||
    s.conditionStatus ||
    s.unlocatedOnly ||
    s.systemOrKit ||
    s.search.trim()
  );
}
