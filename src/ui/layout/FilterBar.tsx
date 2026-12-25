import { useId, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { ChevronDown, ChevronUp, Search } from "lucide-react";
import { Button } from "../primitives/Button";
import { Input } from "../primitives/Input";
import { Toolbar } from "./Toolbar";
import type { MenuItem } from "../overlays/Overlay";

export interface FilterBarSearch {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  label: string;
}

export interface FilterBarProps {
  search?: FilterBarSearch;
  /** Facet selects and segmented filters, in reading order. */
  children?: ReactNode;
  /** Trailing acts (clear, export, add). */
  actions?: ReactNode;
  overflowItems?: readonly MenuItem[];
  ariaLabel?: string;
  className?: string;
  /** Labels of the filters currently in force, in reading order. The
   * collapsed bar carries them as its active-filter reading. */
  activeFilterLabels?: readonly string[];
}

/** Whether the bar's in-flow controls stand beyond one row: an item
 * whose top starts at or below the first row's bottom stands on a
 * later row (centered items in one row share the row's extent, so
 * their tops may differ while their extents overlap). Contents-display
 * wrappers contribute their children; hidden subtrees contribute
 * nothing. */
function standsBeyondOneRow(main: HTMLElement): boolean {
  const items: HTMLElement[] = [];
  const collect = (el: HTMLElement) => {
    for (const child of Array.from(el.children)) {
      const display = getComputedStyle(child).display;
      if (display === "contents") collect(child as HTMLElement);
      else if (display !== "none") items.push(child as HTMLElement);
    }
  };
  collect(main);
  if (items.length < 2) return false;
  let rowBottom = items[0].offsetTop + items[0].offsetHeight;
  for (const el of items.slice(1)) {
    if (el.offsetTop >= rowBottom - 2) return true;
    rowBottom = Math.max(rowBottom, el.offsetTop + el.offsetHeight);
  }
  return false;
}

/** The one filter row: search field, facet selects, trailing acts,
 * composed on the Toolbar so every view filters the same way. Wherever
 * the composed controls stand open beyond one row, the bar's collapse
 * control renders with them, in the same form at every width: it
 * collapses the facet group to the one-row form (search, the control,
 * and the active-filter reading) and expands it back. At one-row
 * widths no control stands and the bar is unchanged. */
export function FilterBar({
  search,
  children,
  actions,
  overflowItems,
  ariaLabel = "Filters",
  className = "",
  activeFilterLabels,
}: FilterBarProps) {
  const mainRef = useRef<HTMLDivElement | null>(null);
  const lastWidthRef = useRef(-1);
  const [multiRow, setMultiRow] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [probing, setProbing] = useState(false);
  const facetsId = useId();

  // Measure on every render while the bar stands in its natural form:
  // a composition change (a facet appearing, a label widening) can move
  // the bar across the one-row line without a resize.
  useLayoutEffect(() => {
    const main = mainRef.current;
    if (!main || collapsed || probing) return;
    setMultiRow(standsBeyondOneRow(main));
  });

  // A width change while collapsed probes the natural form for one
  // layout pass: if the facet group now stands in one row, the bar
  // reopens and the control stands down.
  useLayoutEffect(() => {
    if (!probing) return;
    const main = mainRef.current;
    if (main && !standsBeyondOneRow(main)) {
      setCollapsed(false);
      setMultiRow(false);
    }
    setProbing(false);
  }, [probing]);

  useLayoutEffect(() => {
    const main = mainRef.current;
    if (!main) return;
    lastWidthRef.current = main.clientWidth;
    const observer = new ResizeObserver(() => {
      if (main.clientWidth === lastWidthRef.current) return;
      lastWidthRef.current = main.clientWidth;
      if (collapsed) setProbing(true);
      else if (!probing) setMultiRow(standsBeyondOneRow(main));
    });
    observer.observe(main);
    return () => observer.disconnect();
  }, [collapsed, probing]);

  const showToggle = multiRow || collapsed;
  const showReading = collapsed && !probing && activeFilterLabels !== undefined && activeFilterLabels.length > 0;
  const facetsClass = [
    "ui-filterbar-facets",
    probing ? "is-probing" : collapsed ? "is-collapsed" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <Toolbar
      ariaLabel={ariaLabel}
      overflowItems={overflowItems}
      className={`ui-filterbar ${className}`.trim()}
      mainRef={mainRef}
    >
      {showToggle && (
        <Button
          variant="ghost"
          className="ui-filterbar-toggle"
          aria-expanded={!collapsed}
          aria-controls={facetsId}
          onClick={() => setCollapsed((v) => !v)}
        >
          Filters
          {collapsed ? (
            <ChevronDown size={14} aria-hidden="true" />
          ) : (
            <ChevronUp size={14} aria-hidden="true" />
          )}
        </Button>
      )}
      {search && (
        <span className="ui-filterbar-search">
          <Search size={14} aria-hidden="true" className="ui-filterbar-search-icon" />
          <Input
            value={search.value}
            onChange={(e) => search.onChange(e.target.value)}
            placeholder={search.placeholder}
            aria-label={search.label}
          />
        </span>
      )}
      {showReading && (
        <span className="ui-filterbar-active-reading">{activeFilterLabels.join(", ")}</span>
      )}
      <span id={facetsId} className={facetsClass}>
        {children}
        {actions && <span className="ui-filterbar-actions">{actions}</span>}
      </span>
    </Toolbar>
  );
}
