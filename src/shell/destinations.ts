import type { DestinationGroup } from "../ui";
import type { ViewKey } from "../core/ports";

export interface DestinationModelEntry {
  key: string;
  label: string;
  /** A row renders only where its surface stands served (FND 3.2);
   * unserved entries exist in this record only, never rendered dead. */
  served: boolean;
  view?: ViewKey;
}

export interface DestinationModelGroup {
  id: string;
  label: string | null;
  entries: readonly DestinationModelEntry[];
}

/** The flow-navigation model of record: 27 destinations in eight
 * groups. Served rows render through DestinationNav; the rest stand
 * in the model until their surfaces stand served. */
export const DESTINATION_MODEL: readonly DestinationModelGroup[] = [
  {
    id: "home",
    label: null,
    entries: [{ key: "home", label: "Home", served: true, view: "home" }],
  },
  {
    id: "find",
    label: "Find",
    entries: [
      { key: "register", label: "Register", served: true, view: "register" },
      { key: "place", label: "Place", served: true, view: "place" },
      { key: "models", label: "Models", served: true, view: "inspect" },
      { key: "plates", label: "Plates", served: true, view: "plates" },
      { key: "identify", label: "Identify", served: true, view: "identify" },
      { key: "media", label: "Media", served: true, view: "media" },
    ],
  },
  {
    id: "record",
    label: "Record",
    entries: [
      { key: "sessions", label: "Sessions", served: true, view: "sessions" },
      { key: "events", label: "Events", served: false },
      { key: "scan", label: "Scan", served: false },
      { key: "intake", label: "Intake", served: false },
    ],
  },
  {
    id: "decide",
    label: "Decide",
    entries: [
      { key: "tribunal", label: "Tribunal", served: false },
      { key: "closeout", label: "Closeout", served: false },
      { key: "targets", label: "Targets", served: false },
    ],
  },
  {
    id: "plan",
    label: "Plan",
    entries: [
      { key: "priority-matrix", label: "Priority Matrix", served: false },
      { key: "loadout", label: "Loadout", served: false },
      { key: "guardrails", label: "Guardrails", served: false },
      { key: "logic-form", label: "Logic Form", served: false },
      { key: "mmp", label: "MMP", served: true, view: "mmp" },
      { key: "wp", label: "Work Packages", served: true, view: "wp" },
      { key: "readiness", label: "Readiness", served: true, view: "readiness" },
    ],
  },
  {
    id: "handoff",
    label: "Hand Off",
    entries: [
      { key: "custody", label: "Custody", served: true, view: "custody" },
      { key: "bench", label: "Bench", served: false },
      { key: "triage", label: "Triage", served: true, view: "triage" },
      { key: "print-studio", label: "Print", served: true, view: "print-studio" },
      { key: "io", label: "I/O", served: true, view: "io" },
    ],
  },
  {
    id: "audit",
    label: "Audit",
    entries: [
      { key: "audit", label: "Audit Packet", served: true, view: "audit" },
      { key: "audit-programme", label: "Audit Programme", served: false },
    ],
  },
  {
    id: "settings",
    label: null,
    entries: [{ key: "settings", label: "Settings", served: true, view: "settings" }],
  },
];

/** The renderable groups: served rows only, empty groups dropped.
 * `values` carries the shell's served values per view (a count or a
 * standing total read from the ports): a row with a served value
 * renders it, a row without one stands bare, never a zero. */
export function servedGroups(values?: Readonly<Record<string, string>>): DestinationGroup[] {
  return DESTINATION_MODEL.map((group) => ({
    id: group.id,
    label: group.label,
    destinations: group.entries
      .filter((e) => e.served && e.view)
      .map((e) => ({
        key: e.view as string,
        label: e.label,
        value: values?.[e.view as string],
      })),
  })).filter((g) => g.destinations.length > 0);
}

export function destinationLabel(view: ViewKey): string {
  for (const group of DESTINATION_MODEL) {
    for (const entry of group.entries) {
      if (entry.view === view) return entry.label;
    }
  }
  if (view === "inspect") return "Inspect";
  return "Home";
}
