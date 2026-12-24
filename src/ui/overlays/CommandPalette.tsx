import { useEffect, useMemo, useRef, useState } from "react";
import { Badge } from "../primitives/Badge";
import { Input } from "../primitives/Input";
import { Overlay } from "./Overlay";

export interface PaletteEntry {
  id: string;
  name: string;
  /** The record's own type, rendered as its badge. */
  type: string;
  hint?: string;
  run: () => void;
}

export interface PaletteProvider {
  id: string;
  /** Entries for the current query; providers own their matching. */
  entries: (query: string) => PaletteEntry[];
}

export interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  providers: readonly PaletteProvider[];
  placeholder?: string;
}

function fuzzyScore(haystack: string, needle: string): number {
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

/**
 * The kit palette: providers register the destinations, the records,
 * the locations, and the invoking surface's acts; the palette renders
 * one ranked list with arrow-key navigation, Enter as the act, and Esc
 * as dismissal. No build codes, no mode commands, no hard-coded sets.
 */
export function CommandPalette({
  open,
  onClose,
  providers,
  placeholder = "Search destinations, records, places",
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActiveIdx(0);
      const timer = window.setTimeout(() => inputRef.current?.focus({ preventScroll: true }), 30);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [open ]);

  const results = useMemo(() => {
    const scored: Array<{ entry: PaletteEntry; providerId: string; score: number }> = [];
    for (const provider of providers) {
      for (const entry of provider.entries(query)) {
        const score = fuzzyScore(`${entry.name} ${entry.type} ${entry.hint ?? ""}`, query);
        if (score > 0) scored.push({ entry, providerId: provider.id, score });
      }
    }
    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, 40);
  }, [providers, query]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  useEffect(() => {
    const el = listRef.current?.querySelector<HTMLElement>(`[data-idx="${activeIdx}"]`);
    el?.scrollIntoView({ block: "nearest" });
  }, [activeIdx]);

  if (!open) return null;

  const runAt = (idx: number) => {
    const hit = results[idx];
    if (!hit) return;
    hit.entry.run();
    onClose();
  };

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
              setActiveIdx((i) => Math.min(results.length - 1, i + 1));
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              setActiveIdx((i) => Math.max(0, i - 1));
            } else if (e.key === "Enter") {
              e.preventDefault();
              runAt(activeIdx);
            }
          }}
        />
      </div>
      <div className="ui-palette-list" ref={listRef} role="listbox" aria-label="Palette results">
        {results.map((hit, idx) => (
          <button
            key={`${hit.providerId}:${hit.entry.id}`}
            type="button"
            role="option"
            data-idx={idx}
            aria-selected={idx === activeIdx}
            className={`ui-palette-item${idx === activeIdx ? " is-active" : ""}`}
            onMouseEnter={() => setActiveIdx(idx)}
            onClick={() => runAt(idx)}
          >
            <span className="ui-palette-name">{hit.entry.name}</span>
            <span className="ui-palette-meta">
              {hit.entry.hint && <span className="ui-palette-hint">{hit.entry.hint}</span>}
              <Badge tone="neutral">{hit.entry.type}</Badge>
            </span>
          </button>
        ))}
        {results.length === 0 && <div className="ui-palette-empty">No matching destination or record.</div>}
      </div>
    </Overlay>
  );
}
