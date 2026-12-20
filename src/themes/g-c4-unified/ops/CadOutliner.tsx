/** Collapsible CAD Scene Tree / Outliner component (G-C4 v2.1).
 * Supports bidirectional hover-to-highlight BOM row <-> 3D geometry sync. */
export interface CadOutlinerProps {
  modelId: string;
  groups: string[];
  activeGroupIdx: number | null;
  hoveredGroupIdx?: number | null;
  hiddenGroups: Record<number, boolean>;
  isolated?: boolean;
  onSelectGroup: (idx: number | null) => void;
  onHoverGroup?: (idx: number | null) => void;
  onToggleHidden: (idx: number) => void;
  onShowAll: () => void;
}

export function CadOutliner({
  modelId,
  groups,
  activeGroupIdx,
  hoveredGroupIdx = null,
  hiddenGroups,
  isolated = false,
  onSelectGroup,
  onHoverGroup,
  onToggleHidden,
  onShowAll,
}: CadOutlinerProps) {
  return (
    <div
      className="cad-outliner"
      data-testid="viewer-parts-bar"
      role="tree"
      aria-label="Scene outliner"
      onMouseLeave={() => onHoverGroup?.(null)}
    >
      <div className="cad-outliner-head">
        <span>
          OUTLINER &middot; {modelId}
          {isolated ? " · ISOLATED" : ""}
        </span>
        <button type="button" className="cad-outliner-reset" onClick={onShowAll}>
          Show All
        </button>
      </div>
      <div className="cad-outliner-list">
        <div
          className={`cad-tree-row${activeGroupIdx === null ? " selected" : ""}`}
          role="treeitem"
          aria-selected={activeGroupIdx === null}
        >
          <button
            type="button"
            className="cad-tree-label"
            onClick={() => onSelectGroup(null)}
          >
            {modelId} ({groups.length})
          </button>
        </div>
        {groups.map((g, idx) => {
          const isHidden = Boolean(hiddenGroups[idx]);
          const isHovered = hoveredGroupIdx === idx;
          const isSelected = activeGroupIdx === idx;
          return (
            <div
              key={`${g}-${idx}`}
              className={`cad-tree-row child${isSelected ? " selected" : ""}${isHovered ? " hovered" : ""}${isHidden ? " muted" : ""}`}
              role="treeitem"
              aria-selected={isSelected}
              onMouseEnter={() => onHoverGroup?.(idx)}
              onMouseLeave={() => onHoverGroup?.(null)}
            >
              <button
                type="button"
                className="cad-tree-label"
                data-testid={`viewer-part-chip-${idx}`}
                onClick={() => onSelectGroup(isSelected ? null : idx)}
              >
                {g}
              </button>
              <button
                type="button"
                className="cad-eye-btn"
                title={isHidden ? "Show part" : "Hide part"}
                aria-label={isHidden ? `Show ${g}` : `Hide ${g}`}
                onClick={() => onToggleHidden(idx)}
              >
                {isHidden ? "off" : "vis"}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
