import type { ViewKey } from "../core/ports";

/** The one keyboard model (flow-navigation design 3.8; IC-06).
 * The shell's G-chord map names the destination model's own
 * destinations, by their own labels, landing where each
 * destination lands. Surface key systems stand as named local
 * extensions of this model, documented in the command palette's
 * home scope, never as instruction lines on a face. */
export const SHELL_CHORDS: Readonly<Record<string, { view: ViewKey; label: string }>> = {
  r: { view: "register", label: "Register" },
  p: { view: "place", label: "Place" },
  w: { view: "sessions", label: "Work" },
  n: { view: "mmp", label: "Plan" },
  d: { view: "readiness", label: "Readiness" },
  a: { view: "io", label: "Data" },
};

export interface SurfaceKeyExtension {
  surface: string;
  view: ViewKey;
  keys: string;
}

export const SURFACE_KEY_EXTENSIONS: readonly SurfaceKeyExtension[] = [
  { surface: "Triage", view: "triage", keys: "j k move, b assign, u unverified, d damaged, x duplicate, s defer, z undo" },
  { surface: "MMP board", view: "mmp", keys: "j k move, h l column, Enter open, 1-5 move to column" },
];
