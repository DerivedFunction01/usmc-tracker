import type { DestinationGroup } from "../ui";
import type { ViewKey } from "../core/ports";

export interface DestinationModelEntry {
  key: string;
  label: string;
  /** The view the destination lands on. A destination's standings
   * fold onto it step by step; until a fold lands, the destination
   * lands on the standing that carries its first work. */
  view: ViewKey;
}

export interface DestinationModelGroup {
  id: string;
  label: string | null;
  entries: readonly DestinationModelEntry[];
}

/** The destination model of record (route consolidation, adopted
 * 2026-12-26): six destinations in one group. Chrome is not in the
 * model: Search (the palette), the Packs drawer, Settings (a shell
 * panel), and the standings strip stand in the shell. A future
 * feature earns its place inside a destination by its work; it
 * does not earn a destination. */
export const DESTINATION_MODEL: readonly DestinationModelGroup[] = [
  {
    id: "destinations",
    label: null,
    entries: [
      { key: "register", label: "Register", view: "register" },
      { key: "place", label: "Place", view: "place" },
      { key: "work", label: "Work", view: "sessions" },
      { key: "plan", label: "Plan", view: "mmp" },
      { key: "readiness", label: "Readiness", view: "readiness" },
      { key: "data", label: "Data", view: "io" },
    ],
  },
];

/** The view each destination key lands on. */
export const DESTINATION_LANDINGS: Readonly<Record<string, ViewKey>> = Object.fromEntries(
  DESTINATION_MODEL.flatMap((g) => g.entries.map((e) => [e.key, e.view])),
);

/** The destination a view belongs to: folded standings read as
 * their destination, so the nav's active row and the header's
 * destination name name the destination, not the standing. */
const VIEW_DESTINATIONS: Readonly<Partial<Record<ViewKey, string>>> = {
  register: "register",
  inspect: "register",
  plates: "register",
  media: "register",
  identify: "register",
  visual: "register",
  place: "place",
  sessions: "work",
  custody: "work",
  triage: "work",
  mmp: "plan",
  wp: "plan",
  readiness: "readiness",
  audit: "readiness",
  io: "data",
  "print-studio": "data",
};

export function destinationForView(view: ViewKey): string | null {
  return VIEW_DESTINATIONS[view] ?? null;
}

const VIEW_LABELS: Readonly<Record<ViewKey, string>> = {
  register: "Register",
  place: "Place",
  plates: "Plates",
  sessions: "Sessions",
  identify: "Identify",
  triage: "Triage",
  audit: "Audit Packet",
  custody: "Custody",
  "print-studio": "Print",
  media: "Media",
  io: "I/O",
  mmp: "MMP",
  wp: "Work Packages",
  readiness: "Readiness",
  inspect: "Inspect",
  visual: "Visual",
  settings: "Settings",
  locate: "Locate",
};

/** The shell's name for a standing view: its destination's label,
 * so the header names where the operator stands in the model. */
export function destinationLabel(view: ViewKey): string {
  const dest = destinationForView(view);
  if (dest) {
    for (const group of DESTINATION_MODEL) {
      for (const entry of group.entries) {
        if (entry.key === dest) return entry.label;
      }
    }
  }
  return VIEW_LABELS[view] ?? "Register";
}

/** The renderable groups: the six destinations, each carrying its
 * served value where the shell reads one (a count or a standing
 * total from the ports). `values` is keyed by destination key; a
 * row with no served value stands bare, never a zero. */
export function servedGroups(values?: Readonly<Record<string, string>>): DestinationGroup[] {
  return DESTINATION_MODEL.map((group) => ({
    id: group.id,
    label: group.label,
    destinations: group.entries.map((e) => ({
      key: e.key,
      label: e.label,
      value: values?.[e.key],
    })),
  })).filter((g) => g.destinations.length > 0);
}
