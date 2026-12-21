export interface TabItem {
  id: string;
  label: string;
}

export interface SectionTabsProps {
  tabs: readonly TabItem[];
  activeId: string;
  onSelect: (id: string) => void;
  ariaLabel?: string;
}

export function SectionTabs({ tabs, activeId, onSelect, ariaLabel = "Section navigation" }: SectionTabsProps) {
  return (
    <div className="ui-tabs" role="tablist" aria-label={ariaLabel}>
      {tabs.map((t) => {
        const active = t.id === activeId;
        return (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={active}
            className={`ui-btn ui-btn-compact${active ? " ui-btn-primary" : ""}`}
            onClick={() => onSelect(t.id)}
          >
            {t.label}
          </button>
        );
      })}
    </div>
  );
}
