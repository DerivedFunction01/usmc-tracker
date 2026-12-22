import { useState } from "react";
import { ChevronDown, ChevronRight, MapPin, Package } from "lucide-react";
import { useLocationTree, type LocationTreeNode } from "../core/ports";
import { cleanText } from "../core/domain/humanLabels";
import { Badge, EmptyStrip, PaginationBar, usePagination } from "../ui";

interface Props {
  selectedNodeId: string | null;
  onSelectNode: (id: string | null) => void;
}

/** The place surface: scannable location hierarchy with collapsible nodes,
 * aligned count badges, and paginated tray/contents cards. */
export function Place({ selectedNodeId, onSelectNode }: Props) {
  const tree = useLocationTree(selectedNodeId);
  const [collapsed, setCollapsed] = useState<Set<string>>(() => new Set());

  const trayPager = usePagination(tree.tray, { initialPageSize: 15, pageSizes: [15, 30, 60] });
  const contentsPager = usePagination(tree.selectedContents, { initialPageSize: 20, pageSizes: [20, 50, 100] });

  if (!tree.ready) return <p>Import a records pack to open the register.</p>;

  const toggleCollapse = (id: string) => {
    setCollapsed((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const renderNode = (node: LocationTreeNode, depth = 0): React.ReactNode => {
    const hasChildren = node.children.length > 0;
    const isCollapsed = collapsed.has(node.id);
    const isSelected = selectedNodeId === node.id;

    return (
      <div key={node.id} className="place-tree-branch" data-depth={depth}>
        <div
          className={`place-tree-row${isSelected ? " is-selected" : ""}`}
          style={{ paddingLeft: `${Math.min(depth, 5) * 16 + 8}px` }}
        >
          {hasChildren ? (
            <button
              type="button"
              className="place-tree-chevron"
              aria-label={isCollapsed ? `Expand ${node.name}` : `Collapse ${node.name}`}
              aria-expanded={!isCollapsed}
              onClick={() => toggleCollapse(node.id)}
            >
              {isCollapsed ? <ChevronRight size={14} aria-hidden="true" /> : <ChevronDown size={14} aria-hidden="true" />}
            </button>
          ) : (
            <span className="place-tree-spacer" aria-hidden="true" />
          )}
          <button
            type="button"
            className="place-tree-label"
            onClick={() => onSelectNode(node.id)}
            aria-current={isSelected ? "true" : undefined}
          >
            <MapPin size={13} aria-hidden="true" className="place-tree-icon" />
            <span className="place-tree-name">{node.name}</span>
          </button>
          {node.rollupCount !== null && (
            <Badge tone={node.rollupCount > 0 ? "accent" : "neutral"}>
              {node.rollupCount.toLocaleString()}
            </Badge>
          )}
        </div>
        {hasChildren && !isCollapsed && (
          <div className="place-tree-children">
            {node.children.map((child) => renderNode(child, depth + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="place-surface" data-testid="place-surface">
      <div className="place-head">
        <h2>Place</h2>
        <span className="place-head-meta">
          {tree.roots.length} top-level locations | {tree.trayTotal.toLocaleString()} unlocated{" "}
          <button
            type="button"
            className="amv-mini-btn"
            onClick={() => { window.location.hash = "#/home?opsTab=spatial"; }}
          >
            Open Spatial Map ↗
          </button>
        </span>
      </div>
      <div className="place-grid">
        <section className="panel place-card" aria-label="Locations hierarchy">
          <div className="place-card-head">
            <h3>Locations</h3>
            <Badge tone="neutral">{tree.roots.length}</Badge>
          </div>
          {tree.roots.length > 0 ? (
            <div className="place-tree" role="tree" aria-label="Location hierarchy">
              {tree.roots.map((root) => renderNode(root, 0))}
            </div>
          ) : (
            <EmptyStrip message="No locations defined in active pack." />
          )}
        </section>

        <section className="panel place-card" aria-label="No-location tray">
          <div className="place-card-head">
            <h3>Unlocated tray</h3>
            <Badge tone={tree.trayTotal > 0 ? "warn" : "ok"}>
              {tree.trayTotal.toLocaleString()}
            </Badge>
          </div>
          {tree.tray.length > 0 ? (
            <>
              <div className="place-item-list">
                {trayPager.pageItems.map((item) => (
                  <div key={String(item.id)} className="place-item-row">
                    <Package size={13} aria-hidden="true" className="place-item-icon" />
                    <span className="place-item-name">
                      {String(item.canonical_name || item.name_as_written)}
                    </span>
                    <code className="place-item-id">{String(item.id)}</code>
                  </div>
                ))}
              </div>
              {tree.tray.length > trayPager.pageSize && (
                <PaginationBar
                  page={trayPager.page}
                  totalPages={trayPager.totalPages}
                  totalItems={trayPager.totalItems}
                  pageSize={trayPager.pageSize}
                  pageSizes={trayPager.pageSizes}
                  onPageChange={trayPager.setPage}
                  onPageSizeChange={trayPager.setPageSize}
                  label="items"
                />
              )}
            </>
          ) : (
            <EmptyStrip message="All items have an assigned location." />
          )}
        </section>
      </div>

      {tree.selectedNode && (
        <section className="panel place-card" aria-label="Selected location contents">
          <div className="place-card-head">
            <h3>{String(tree.selectedNode.name)}</h3>
            <Badge tone="accent">{tree.selectedContents.length.toLocaleString()} {tree.selectedContents.length === 1 ? "item" : "items"}</Badge>
          </div>
          {tree.selectedContents.length > 0 ? (
            <>
              <div className="place-item-list">
                {contentsPager.pageItems.map((item) => {
                  const oh = cleanText(item.qty_on_hand_raw);
                  return (
                    <div key={String(item.id)} className="place-item-row">
                      <Package size={13} aria-hidden="true" className="place-item-icon" />
                      <span className="place-item-name">
                        {String(item.canonical_name || item.name_as_written)}
                      </span>
                      <code className="place-item-id">{String(item.id)}</code>
                      {oh && <Badge tone="ok">OH {oh}</Badge>}
                    </div>
                  );
                })}
              </div>
              {tree.selectedContents.length > contentsPager.pageSize && (
                <PaginationBar
                  page={contentsPager.page}
                  totalPages={contentsPager.totalPages}
                  totalItems={contentsPager.totalItems}
                  pageSize={contentsPager.pageSize}
                  pageSizes={contentsPager.pageSizes}
                  onPageChange={contentsPager.setPage}
                  onPageSizeChange={contentsPager.setPageSize}
                  label="items"
                />
              )}
            </>
          ) : (
            <EmptyStrip message="Nothing is held at this location or below it." />
          )}
        </section>
      )}
    </div>
  );
}
