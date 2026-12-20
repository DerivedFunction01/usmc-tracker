/** Hash-based routing helpers compatible with file:// single-file HTML builds.
 * No History API pathname writes and no service worker (D3). */

export type ViewKey =
  | "home"
  | "register"
  | "place"
  | "plates"
  | "sessions"
  | "identify"
  | "triage"
  | "audit"
  | "custody"
  | "print-studio"
  | "media"
  | "io"
  | "mmp"
  | "wp"
  | "intake"
  | "tribunal"
  | "closeout"
  | "events"
  | "targets"
  | "audit-programme"
  | "loadout"
  | "guardrails"
  | "logic-form"
  | "bench"
  | "priority-matrix"
  | "scan";

export const VALID_VIEWS: readonly ViewKey[] = [
  "home",
  "register",
  "place",
  "plates",
  "sessions",
  "identify",
  "triage",
  "audit",
  "custody",
  "print-studio",
  "media",
  "io",
  "mmp",
  "wp",
  "intake",
  "tribunal",
  "closeout",
  "events",
  "targets",
  "audit-programme",
  "loadout",
  "guardrails",
  "logic-form",
  "bench",
  "priority-matrix",
  "scan",
] as const;

export interface ParsedRoute {
  view: ViewKey;
  param: string | null;
}

export function parseHash(hash: string): ParsedRoute {
  const cleaned = hash.replace(/^#\/?/, "").trim();
  if (!cleaned) return { view: "home", param: null };
  const [rawView, ...rest] = cleaned.split("/");
  const view = VALID_VIEWS.includes(rawView as ViewKey) ? (rawView as ViewKey) : "home";
  const rawParam = rest.join("/").trim();
  if (!rawParam) return { view, param: null };
  try {
    return { view, param: decodeURIComponent(rawParam) };
  } catch {
    return { view, param: rawParam };
  }
}

export function formatHash(view: ViewKey, param?: string | null): string {
  if (param) return `#/${view}/${encodeURIComponent(param)}`;
  return `#/${view}`;
}

export function readCurrentRoute(): ParsedRoute {
  if (typeof window === "undefined") return { view: "home", param: null };
  return parseHash(window.location.hash);
}

export function navigateHash(view: ViewKey, param?: string | null): void {
  if (typeof window === "undefined") return;
  const target = formatHash(view, param);
  if (window.location.hash !== target) {
    window.location.hash = target;
  }
}
