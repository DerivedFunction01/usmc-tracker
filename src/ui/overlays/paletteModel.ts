/**
 * The palette's pure model: query mode, matching, grouping, and scope
 * narrowing, with no DOM or React in it. The kit component renders
 * what this module decides, and the unit spine proves the decisions.
 *
 * Forms carried (the targeting surface's contract):
 * - Record mode searches every record type in one list grouped by
 *   type; the groups stand in a fixed type order and results rank
 *   inside their group.
 * - Command mode is a distinct mode behind the one command prefix
 *   (">"): only act entries stand in it, never mixed into records.
 * - Scope is narrowed by named type tokens (the scope chips); a
 *   scope names a type in words, never a punctuation prefix.
 * - Matching runs over the whole population a provider serves; the
 *   rendered window is a window, never the match set.
 */

export interface PaletteModelEntry {
  id: string;
  name: string;
  /** The record's own type: its group and its badge. */
  type: string;
  code?: string;
  hint?: string;
}

/** Group order for record results: the order types stand in the
 * grouped list. A type outside the list stands after it, in the
 * order its provider first serves it. */
export const PALETTE_TYPE_ORDER: readonly string[] = [
  "Destination",
  "Record",
  "Plate",
  "Place",
  "Session",
  "Work Package",
  "Act",
];

export const COMMAND_PREFIX = ">";

export type PaletteMode = "record" | "command";

export interface PaletteQuery {
  mode: PaletteMode;
  /** The match text with the mode prefix stripped. */
  text: string;
}

export function paletteQuery(raw: string): PaletteQuery {
  const trimmed = raw.trimStart();
  if (trimmed.startsWith(COMMAND_PREFIX)) {
    return { mode: "command", text: trimmed.slice(COMMAND_PREFIX.length).trim() };
  }
  return { mode: "record", text: raw };
}

export function paletteFuzzyScore(haystack: string, needle: string): number {
  const h = haystack.toLowerCase();
  const q = needle.toLowerCase().trim();
  if (!q) return 50;
  if (h === q) return 120;
  if (h.startsWith(q)) return 105;
  if (h.includes(q)) return 85;
  if (q.length <= 4) return 0;
  let hi = 0;
  let qi = 0;
  while (hi < h.length && qi < q.length) {
    if (h[hi] === q[qi]) qi++;
    hi++;
  }
  return qi === q.length ? 40 : 0;
}

export interface PaletteGroup<T extends PaletteModelEntry> {
  type: string;
  entries: T[];
}

/**
 * Match, narrow, and group a provider-served population.
 * - Command mode keeps act entries only; record mode keeps the rest.
 * - A non-null scope keeps only that type.
 * - Matching scores every entry the providers serve (no population
 *   cap anywhere in the match path); `windowSize` bounds only the
 *   rendered list, applied after grouping so each standing group
 *   keeps its ranked head.
 */
export function paletteResults<T extends PaletteModelEntry>(
  entries: readonly T[],
  rawQuery: string,
  scope: string | null,
  windowSize = 40,
): PaletteGroup<T>[] {
  const query = paletteQuery(rawQuery);
  const scored: Array<{ entry: T; score: number; index: number }> = [];
  entries.forEach((entry, index) => {
    const isAct = entry.type === "Act";
    if (query.mode === "command" && !isAct) return;
    if (query.mode === "record" && isAct) return;
    if (scope && entry.type !== scope) return;
    const score = paletteFuzzyScore(`${entry.name} ${entry.type} ${entry.code ?? ""} ${entry.hint ?? ""}`, query.text);
    if (score > 0) scored.push({ entry, score, index });
  });

  const byType = new Map<string, Array<{ entry: T; score: number; index: number }>>();
  for (const hit of scored) {
    const list = byType.get(hit.entry.type);
    if (list) list.push(hit);
    else byType.set(hit.entry.type, [hit]);
  }

  const orderedTypes = [...byType.keys()].sort((a, b) => {
    const ia = PALETTE_TYPE_ORDER.indexOf(a);
    const ib = PALETTE_TYPE_ORDER.indexOf(b);
    if (ia !== -1 && ib !== -1) return ia - ib;
    if (ia !== -1) return -1;
    if (ib !== -1) return 1;
    return a.localeCompare(b);
  });

  const groups: PaletteGroup<T>[] = [];
  let remaining = windowSize;
  for (const type of orderedTypes) {
    if (remaining <= 0) break;
    const hits = (byType.get(type) ?? [])
      .sort((a, b) => b.score - a.score || a.index - b.index)
      .slice(0, remaining);
    if (hits.length === 0) continue;
    remaining -= hits.length;
    groups.push({ type, entries: hits.map((h) => h.entry) });
  }
  return groups;
}

/** The scopes a population offers: the types standing in it, in
 * group order, named in words for the scope chips. */
export function paletteScopes(entries: readonly PaletteModelEntry[]): string[] {
  const seen = new Set<string>();
  for (const entry of entries) seen.add(entry.type);
  return [...seen].sort((a, b) => {
    const ia = PALETTE_TYPE_ORDER.indexOf(a);
    const ib = PALETTE_TYPE_ORDER.indexOf(b);
    if (ia !== -1 && ib !== -1) return ia - ib;
    if (ia !== -1) return -1;
    if (ib !== -1) return 1;
    return a.localeCompare(b);
  });
}
