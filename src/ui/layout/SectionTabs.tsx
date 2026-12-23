import type { ReactNode } from "react";
import { Button } from "../primitives/Button";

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

export function SectionTabs({
  tabs,
  activeId,
  onSelect,
  ariaLabel = "Section navigation",
  className = "",
  itemClassName = "",
  activeItemClassName = "ui-btn-primary active",
}: SectionTabsProps) {
  return (
    <div className={`ui-tabs ${className}`.trim()} role="tablist" aria-label={ariaLabel}>
      {tabs.map((t) => {
        const active = t.id === activeId;
        return (
          <Button
            key={t.id}
            role="tab"
            size="compact"
            aria-selected={active}
            data-testid={t.testId}
            className={`${itemClassName}${active ? ` ${activeItemClassName}` : ""}`.trim()}
            onClick={() => onSelect(t.id)}
          >
            {t.icon}
            <span>{t.label}</span>
          </Button>
        );
      })}
    </div>
  );
}
