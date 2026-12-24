/**
 * The palette's standing home state, shell-owned and pack-scoped in
 * the browser's local store: recent searches, saved searches, and
 * recently viewed records, kept as three distinct groups. Entries
 * carry what re-running them needs (a query to seed, or a hash to
 * land on), never a copied result list, so a group re-reads the
 * standing data when it runs.
 */
import { packStorageKey } from "../core/ports/facades/packScope";

export interface RecentSearchEntry {
  text: string;
  at: number;
}

export interface SavedSearchEntry {
  name: string;
  text: string;
  at: number;
}

export interface RecentViewEntry {
  label: string;
  type: string;
  /** The hash the view stands at: a view hash or a locate link. */
  hash: string;
  at: number;
}

export interface PaletteHomeState {
  recentSearches: RecentSearchEntry[];
  savedSearches: SavedSearchEntry[];
  recentViews: RecentViewEntry[];
}

const MAX_RECENT_SEARCHES = 8;
const MAX_SAVED_SEARCHES = 12;
const MAX_RECENT_VIEWS = 8;

const EMPTY: PaletteHomeState = { recentSearches: [], savedSearches: [], recentViews: [] };

function storageKey(packKey: string | null | undefined): string {
  return packStorageKey(packKey, "palette-home-v1");
}

export function readPaletteHome(packKey: string | null | undefined): PaletteHomeState {
  if (typeof window === "undefined") return EMPTY;
  try {
    const raw = window.localStorage.getItem(storageKey(packKey));
    if (!raw) return EMPTY;
    const parsed = JSON.parse(raw) as Partial<PaletteHomeState>;
    return {
      recentSearches: Array.isArray(parsed.recentSearches) ? parsed.recentSearches : [],
      savedSearches: Array.isArray(parsed.savedSearches) ? parsed.savedSearches : [],
      recentViews: Array.isArray(parsed.recentViews) ? parsed.recentViews : [],
    };
  } catch {
    return EMPTY;
  }
}

function writePaletteHome(packKey: string | null | undefined, state: PaletteHomeState): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(storageKey(packKey), JSON.stringify(state));
  } catch {
    // Restricted origins keep no store; the groups stand empty there.
  }
}

export function recordRecentSearch(
  packKey: string | null | undefined,
  text: string,
  at: number,
): PaletteHomeState {
  const q = text.trim();
  const state = readPaletteHome(packKey);
  if (!q) return state;
  const next: PaletteHomeState = {
    ...state,
    recentSearches: [
      { text: q, at },
      ...state.recentSearches.filter((e) => e.text.toLowerCase() !== q.toLowerCase()),
    ].slice(0, MAX_RECENT_SEARCHES),
  };
  writePaletteHome(packKey, next);
  return next;
}

export function saveSearch(
  packKey: string | null | undefined,
  text: string,
  at: number,
): PaletteHomeState {
  const q = text.trim();
  const state = readPaletteHome(packKey);
  if (!q) return state;
  const next: PaletteHomeState = {
    ...state,
    savedSearches: [
      { name: q, text: q, at },
      ...state.savedSearches.filter((e) => e.text.toLowerCase() !== q.toLowerCase()),
    ].slice(0, MAX_SAVED_SEARCHES),
  };
  writePaletteHome(packKey, next);
  return next;
}

export function recordRecentView(
  packKey: string | null | undefined,
  view: Omit<RecentViewEntry, "at">,
  at: number,
): PaletteHomeState {
  const state = readPaletteHome(packKey);
  const next: PaletteHomeState = {
    ...state,
    recentViews: [
      { ...view, at },
      ...state.recentViews.filter((e) => e.hash !== view.hash),
    ].slice(0, MAX_RECENT_VIEWS),
  };
  writePaletteHome(packKey, next);
  return next;
}
