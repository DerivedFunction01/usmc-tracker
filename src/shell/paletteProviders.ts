import type { PaletteHomeGroup, PaletteProvider } from "../ui";
import {
  buildLocateRoute,
  useAnalytics,
  useCountSession,
  useHashRoute,
  usePlateDetail,
  type ViewKey,
} from "../core/ports";
import type { PaletteHomeState } from "./paletteHome";
import type { flattenLocations } from "./persistedState";
import { servedGroups } from "./destinations";
import { SHELL_CHORDS, SURFACE_KEY_EXTENSIONS } from "./keyboardModel";

/** The command palette's provider set, built from the shell's
 * standing ports: destinations, the whole standing population,
 * plates, locations, sessions, and the shell acts. The whole
 * population stands uncapped: the palette's model matches over
 * every record the pack serves. */
export function buildPaletteProviders(args: {
  groups: ReturnType<typeof servedGroups>;
  items: ReturnType<typeof useAnalytics>["items"];
  plates: ReturnType<typeof usePlateDetail>["plates"];
  sessions: ReturnType<typeof useCountSession>["sessions"];
  flatLocations: ReturnType<typeof flattenLocations>;
  routePack: string;
  navigate: ReturnType<typeof useHashRoute>["navigate"];
  onOpenPacks: () => void;
  onOpenIdentify: () => void;
}): PaletteProvider[] {
  const { groups, items, plates, sessions, flatLocations, routePack, navigate } = args;
  const land = (kind: "item" | "plate" | "location", entityId: string) => () => {
    window.location.hash = buildLocateRoute({ pack: routePack, kind, entityId });
  };
  return [
    {
      id: "destinations",
      entries: () =>
        groups.flatMap((g) =>
          g.destinations.map((d) => ({
            id: d.key,
            name: d.label,
            type: "Destination",
            hint: g.label ?? undefined,
            run: () => navigate(d.key as ViewKey),
          })),
        ),
    },
    {
      id: "records",
      entries: (query: string) => {
        if (!query.trim()) return [];
        return items.map((it) => ({
          id: it.id,
          name: it.label,
          code: it.id,
          type: "Record",
          hint: it.rootBayName || undefined,
          run: land("item", it.id),
        }));
      },
    },
    {
      id: "plates",
      entries: (query: string) => {
        if (!query.trim()) return [];
        return plates.map((p) => ({
          id: String(p.id),
          name: String(p.system || p.title || p.id),
          code: String(p.id),
          type: "Plate",
          hint: p.figure_no ? `Fig. ${String(p.figure_no)}` : undefined,
          run: land("plate", String(p.id)),
        }));
      },
    },
    {
      id: "locations",
      entries: (query: string) => {
        if (!query.trim()) return [];
        return flatLocations.map((loc) => ({
          id: loc.id,
          name: loc.id === "__unlocated__" ? "Unlocated" : loc.name || loc.id,
          code: loc.id === "__unlocated__" ? undefined : loc.id,
          type: "Place",
          hint: undefined,
          run:
            loc.id === "__unlocated__"
              ? () => navigate("place", loc.id)
              : land("location", loc.id),
        }));
      },
    },
    {
      id: "sessions",
      entries: (query: string) => {
        if (!query.trim()) return [];
        return sessions.map((s) => ({
          id: String(s.id),
          name: String(s.scope_ref || s.id),
          code: String(s.id),
          type: "Session",
          hint: s.scope_label ? String(s.scope_label) : s.state_label ? String(s.state_label) : undefined,
          run: () => navigate("sessions", String(s.id)),
        }));
      },
    },
    {
      id: "acts",
      entries: () => [
        {
          id: "act-packs",
          name: "Open Packs and Storage Drawer",
          type: "Act",
          hint: "Drawer",
          run: () => args.onOpenPacks(),
        },
        {
          id: "act-identify",
          name: "Identify a Part",
          type: "Act",
          hint: "Sheet",
          run: () => args.onOpenIdentify(),
        },
      ],
    },
  ];
}

/** The palette's home groups: recent searches, saved searches,
 * and recently viewed records, from the palette home state. */
export function buildPaletteHomeGroups(
  paletteHome: PaletteHomeState,
  onSeedSearch: (text: string) => void,
  navigate?: (view: ViewKey) => void,
): PaletteHomeGroup[] {
  const keyboardGroup: PaletteHomeGroup = {
    id: "keyboard",
    label: "Keyboard",
    entries: [
      ...Object.entries(SHELL_CHORDS).map(([key, chord]) => ({
        id: `chord:${key}`,
        name: `G then ${key.toUpperCase()}: ${chord.label}`,
        type: "Keyboard",
        run: () => navigate?.(chord.view),
      })),
      ...SURFACE_KEY_EXTENSIONS.map((ext) => ({
        id: `surface-keys:${ext.view}`,
        name: `${ext.surface} keys: ${ext.keys}`,
        type: "Keyboard",
        run: () => navigate?.(ext.view),
      })),
    ],
  };
  return [
    keyboardGroup,
    {
      id: "recent-searches",
      label: "Recent searches",
      entries: paletteHome.recentSearches.map((e) => ({
        id: `recent-search:${e.text}`,
        name: e.text,
        type: "Search",
        keepOpen: true,
        run: () => onSeedSearch(e.text),
      })),
    },
    {
      id: "saved-searches",
      label: "Saved searches",
      entries: paletteHome.savedSearches.map((e) => ({
        id: `saved-search:${e.text}`,
        name: e.name,
        type: "Search",
        keepOpen: true,
        run: () => onSeedSearch(e.text),
      })),
    },
    {
      id: "recently-viewed",
      label: "Recently viewed",
      entries: paletteHome.recentViews.map((v) => ({
        id: `recent-view:${v.hash}`,
        name: v.label,
        type: v.type,
        run: () => {
          window.location.hash = v.hash;
        },
      })),
    },
  ];
}
