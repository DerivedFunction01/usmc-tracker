/** Hash-based routing helpers compatible with file:// single-file HTML builds.
 * No History API pathname writes and no service worker (D3). */
import { parseLocateRoute, type LocateRoute } from "./domain/locateRoute";

export type ViewKey =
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
  | "readiness"
  | "inspect"
  | "visual"
  | "settings"
  | "locate";

export const VALID_VIEWS: readonly ViewKey[] = [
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
  "readiness",
  "inspect",
  "visual",
  "settings",
  "locate",
] as const;

export interface ParsedRoute {
  view: ViewKey;
  param: string | null;
}

/** Retired hashes land on their re-homed standings: a hash naming a
 * retired route resolves to the destination that carries its work,
 * so no deep link drops (the route consolidation's landing rule).
 * Folds add their landings here as their steps land. */
export const RETIRED_VIEW_LANDINGS: Readonly<Record<string, ViewKey>> = {
  home: "register",
};

export function parseHash(hash: string): ParsedRoute {
  const cleaned = hash.replace(/^#\/?/, "").trim();
  if (!cleaned) return { view: "register", param: null };
  // The locate deep-link form (#/locate/<pack>/<kind>/<entity>) stands
  // as its own route: the shell resolves it onto the surface that
  // honours the kind, so a copied link lands inside the record.
  if (cleaned.startsWith("locate/")) return { view: "locate", param: cleaned };
  const [rawView, ...rest] = cleaned.split("/");
  const view = VALID_VIEWS.includes(rawView as ViewKey)
    ? (rawView as ViewKey)
    : (RETIRED_VIEW_LANDINGS[rawView] ?? "register");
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
  if (typeof window === "undefined") return { view: "register", param: null };
  return parseHash(window.location.hash);
}

export function navigateHash(view: ViewKey, param?: string | null): void {
  if (typeof window === "undefined") return;
  const target = formatHash(view, param);
  if (window.location.hash !== target) {
    window.location.hash = target;
  }
}

export interface LocateLanding {
  view: ViewKey;
  param: string;
  route: LocateRoute;
}

/** The surface that honours each locate kind: a location or a
 * structure lands on its place, a plate or a hotspot on its plate, an
 * asset on its record inspection, an item or a kit on its register
 * record (the shell reads the register landing's param as the drill
 * item). A kind no surface honours resolves to null and the link
 * stands unlanded rather than mislanded. */
export function locateLanding(hash: string): LocateLanding | null {
  const route = parseLocateRoute(hash.startsWith("#") ? hash : `#${hash}`);
  if (!route) return null;
  switch (route.kind) {
    case "location":
    case "structure":
      return { view: "place", param: route.entityId, route };
    case "plate":
    case "hotspot":
      return { view: "plates", param: route.entityId, route };
    case "asset":
      return { view: "inspect", param: route.entityId, route };
    case "item":
    case "kit":
      return { view: "register", param: route.entityId, route };
    default:
      return null;
  }
}
