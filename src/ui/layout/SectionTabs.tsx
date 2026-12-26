import type { ReactNode } from "react";

export interface TabItem {
  id: string;
  label: string;
  icon?: ReactNode;
  testId?: string;
}

export interface SectionTabsProps {
  tabs: readonly TabItem[];
  activeId: string;
  onSelect: (id: string) => void;
  ariaLabel?: string;
  className?: string;
  itemClassName?: string;
  activeItemClassName?: string;
}

/**
 * The standings tab bar: one underline tab bar for view switches
 * (the route consolidation design's interior grammar). The active
 * standing reads as accent text over a 2px underline, never as a
 * filled button; the member's form is the grammar, and call sites
 * do not restyle it.
 */
export function SectionTabs({
  tabs,
  activeId,
  onSelect,
  ariaLabel = "Section navigation",
  className = "",
  itemClassName = "",
  activeItemClassName = "is-active",
}: SectionTabsProps) {
  return (
    <div className={`ui-tabs ${className}`.trim()} role="tablist" aria-label={ariaLabel}>
      {tabs.map((t) => {
        const active = t.id === activeId;
        return (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={active}
            data-testid={t.testId}
            className={`ui-tab ${itemClassName}${active ? ` is-active ${activeItemClassName}` : ""}`.trim()}
            onClick={() => onSelect(t.id)}
          >
            {t.icon}
            <span>{t.label}</span>
          </button>
        );
      })}
    </div>
  );
}
