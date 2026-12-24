import type { ReactNode } from "react";
import { Search } from "lucide-react";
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
}

/** The one filter row: search field, facet selects, trailing acts,
 * composed on the Toolbar so every view filters the same way. */
export function FilterBar({
  search,
  children,
  actions,
  overflowItems,
  ariaLabel = "Filters",
  className = "",
}: FilterBarProps) {
  return (
    <Toolbar ariaLabel={ariaLabel} overflowItems={overflowItems} className={`ui-filterbar ${className}`.trim()}>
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
      {children}
      {actions && <span className="ui-filterbar-actions">{actions}</span>}
    </Toolbar>
  );
}
