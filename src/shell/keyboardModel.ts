import type { ViewKey } from "../core/ports";

/** The one keyboard model (flow-navigation design 3.8; IC-06).
 * The shell's G-chord map names the destination model's own
 * destinations, by their own labels. Surface key systems stand as
 * named local extensions of this model, documented in the command
 * palette's home scope, never as instruction lines on a face. */
export const SHELL_CHORDS: Readonly<Record<string, { view: ViewKey; label: string }>> = {
  h: { view: "home", label: "Home" },
  r: { view: "register", label: "Register" },
  p: { view: "place", label: "Place" },
  l: { view: "plates", label: "Plates" },
  i: { view: "identify", label: "Identify" },
  s: { view: "sessions", label: "Sessions" },
  c: { view: "custody", label: "Custody" },
  t: { view: "triage", label: "Triage" },
  a: { view: "audit", label: "Audit Packet" },
  o: { view: "io", label: "I/O" },
  m: { view: "mmp", label: "MMP" },
  w: { view: "wp", label: "Work Packages" },
  d: { view: "readiness", label: "Readiness" },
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
