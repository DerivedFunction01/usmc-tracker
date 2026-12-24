import { useEffect, useMemo, useRef, useState } from "react";
import { Badge } from "../primitives/Badge";
import { Button } from "../primitives/Button";
import { Input } from "../primitives/Input";
import { Overlay } from "./Overlay";
import {
  paletteQuery,
  paletteResults,
  paletteScopes,
  type PaletteModelEntry,
} from "./paletteModel";

export interface PaletteEntry extends PaletteModelEntry {
  run: () => void;
  /** The entry re-opens or re-seeds the palette instead of leaving
   * it (the home groups' search entries): running it keeps the
   * palette open. */
  keepOpen?: boolean;
}

export interface PaletteProvider {
  id: string;
  /** Entries for the current query text; providers serve their whole
   * population and the palette's model owns matching, so no
   * provider-side cap stands between the query and the population. */
  entries: (query: string) => PaletteEntry[];
}

/** A standing group on the palette's empty state: recent searches,
 * saved searches, and recently viewed records stand as distinct
 * groups, each under its own label. */
export interface PaletteHomeGroup {
  id: string;
  label: string;
  entries: PaletteEntry[];
}

export interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  providers: readonly PaletteProvider[];
  placeholder?: string;
  homeGroups?: readonly PaletteHomeGroup[];
  /** A query to open with, set when a home group entry re-runs a
   * search; the shell clears it as the palette closes. */
  seedQuery?: string;
  onRun?: (entry: PaletteEntry, query: string) => void;
  onSaveSearch?: (query: string) => void;
}

interface PaletteSection {
  id: string;
  label: string | null;
  /** The type this section groups, when it is a type group; home
   * groups carry null and their rows keep their type badges. */
  type: string | null;
  entries: PaletteEntry[];
}

/**
 * The one targeting surface: providers register destinations,
 * records, plates, places, sessions and acts; results stand grouped
 * by type, scope narrows by named type tokens, command mode stands
 * distinct behind the command prefix, and the empty state keeps its
 * three standing groups distinct. Arrow-key navigation, Enter as
 * the act, Esc as dismissal.
 */
export function CommandPalette({
  open,
  onClose,
  providers,
  placeholder = "Search destinations, records, places",
  homeGroups = [],
  seedQuery,
  onRun,
  onSaveSearch,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [scope, setScope] = useState<string | null>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (open) {
      setQuery(seedQuery ?? "");
      setScope(null);
      setActiveIdx(0);
      const timer = window.setTimeout(() => inputRef.current?.focus({ preventScroll: true }), 30);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [open, seedQuery]);

  const parsed = paletteQuery(query);
  const mode = parsed.mode;

  const allEntries = useMemo(
    () => providers.flatMap((provider) => provider.entries(parsed.text)),
    [providers, parsed.text],
  );

  const scopes = useMemo(
    () => (mode === "record" ? paletteScopes(allEntries.filter((e) => e.type !== "Act")) : []),
    [allEntries, mode],
  );

  const sections: PaletteSection[] = useMemo(() => {
    const groups = paletteResults(allEntries, query, scope);
    const resultSections: PaletteSection[] = groups.map((g) => ({
      id: `type:${g.type}`,
      label: g.type,
      type: g.type,
      entries: g.entries,
    }));
    if (mode === "record" && !parsed.text.trim() && !scope) {
      const homeSections: PaletteSection[] = homeGroups
        .filter((g) => g.entries.length > 0)
        .map((g) => ({ id: `home:${g.id}`, label: g.label, type: null, entries: g.entries }));
      return [...homeSections, ...resultSections];
    }
    return resultSections;
  }, [allEntries, query, scope, mode, parsed.text, homeGroups]);

  const flat = useMemo(() => sections.flatMap((s) => s.entries), [sections]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query, scope]);

  useEffect(() => {
    const el = listRef.current?.querySelector<HTMLElement>(`[data-idx="${activeIdx}"]`);
    el?.scrollIntoView({ block: "nearest" });
  }, [activeIdx]);

  if (!open) return null;

  useEffect(() => {
    if (open && seedQuery !== undefined) setQuery(seedQuery);
  }, [open, seedQuery]);

  const runAt = (idx: number) => {
    const entry = flat[idx];
    if (!entry) return;
    onRun?.(entry, query);
    entry.run();
    if (!entry.keepOpen) onClose();
  };

  let flatIdx = -1;

  return (
    <Overlay open={open} onClose={onClose} role="palette" ariaLabel="Command palette" className="ui-palette">
      <div className="ui-palette-head">
        <Input
          ref={inputRef}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          aria-label="Palette search"
          data-testid="palette-input"
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setActiveIdx((i) => Math.min(flat.length - 1, i + 1));
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              setActiveIdx((i) => Math.max(0, i - 1));
            } else if (e.key === "Enter") {
              e.preventDefault();
              runAt(activeIdx);
            }
          }}
        />
        {onSaveSearch && mode === "record" && parsed.text.trim() && (
          <Button variant="ghost" size="compact" onClick={() => onSaveSearch(parsed.text.trim())}>
            Save search
          </Button>
        )}
      </div>
      {mode === "command" ? (
        <div className="ui-palette-mode" data-testid="palette-command-mode">
          Commands
        </div>
      ) : (
        scopes.length > 1 && (
          <div className="ui-palette-scopes" role="group" aria-label="Palette scope">
            <button
              type="button"
              className={`ui-palette-scope${scope === null ? " is-active" : ""}`}
              aria-pressed={scope === null}
              onClick={() => setScope(null)}
            >
              All
            </button>
            {scopes.map((s) => (
              <button
                key={s}
                type="button"
                className={`ui-palette-scope${scope === s ? " is-active" : ""}`}
                aria-pressed={scope === s}
                onClick={() => setScope(scope === s ? null : s)}
              >
                {s}
              </button>
            ))}
          </div>
        )
      )}
      <div className="ui-palette-list" ref={listRef} role="listbox" aria-label="Palette results">
        {sections.map((section) => (
          <div key={section.id} className="ui-palette-group">
            {section.label && <div className="ui-palette-group-label">{section.label}</div>}
            {section.entries.map((entry) => {
              flatIdx += 1;
              const idx = flatIdx;
              return (
                <button
                  key={`${section.id}:${entry.id}`}
                  type="button"
                  role="option"
                  data-idx={idx}
                  aria-selected={idx === activeIdx}
                  className={`ui-palette-item${idx === activeIdx ? " is-active" : ""}`}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => runAt(idx)}
                >
                  <span className="ui-palette-name">
                    {entry.code && <code className="ui-palette-code">{entry.code}</code>}
                    {entry.name}
                  </span>
                  <span className="ui-palette-meta">
                    {entry.hint && <span className="ui-palette-hint">{entry.hint}</span>}
                    {section.type !== entry.type && <Badge tone="neutral">{entry.type}</Badge>}
                  </span>
                </button>
              );
            })}
          </div>
        ))}
        {flat.length === 0 && (
          <div className="ui-palette-empty">
            {mode === "command" ? "No matching command." : "No matching destination or record."}
          </div>
        )}
      </div>
    </Overlay>
  );
}
