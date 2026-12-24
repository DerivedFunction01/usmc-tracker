import { useMemo, useState, type ReactNode } from "react";
import { ChevronDown, ChevronRight, MapPin } from "lucide-react";
import {
  Button,
  DataTable,
  EmptyState,
  EmptyStrip,
  KeyValueTable,
  MapView,
  MediaViewer,
  type DataTableColumn,
  type MapTile,
  type MapViewMode,
  type MediaViewerPage,
} from "../../ui";
import {
  useAnalytics,
  useLocationLevels,
  useLocationTree,
  useMediaMappings,
  useSpatialOverlay,
  type LocationTreeNode,
  type Row,
  type SpatialEntity,
} from "../../core/ports";
import { humanLabel } from "../../core/ports/facades/labels";

interface Props {
  selectedNodeId: string | null;
  onSelectNode: (id: string | null) => void;
}

function tierFor(count: number, max: number, shortfalls: number): MapTile["tier"] {
  if (shortfalls > 0) return "fault";
  if (count === 0) return "t0";
  const ratio = count / Math.max(1, max);
  if (ratio >= 0.65) return "t3";
  if (ratio >= 0.3) return "t2";
  return "t1";
}

/** Place: MapView's own destination. Board renders tiles, tree and
 * contents; Walk renders the spatial graph; Picture renders the
 * place's media. The unlocated tray is never merged into a place. */
export function Place({ selectedNodeId, onSelectNode }: Props) {
  const tree = useLocationTree(selectedNodeId);
  const levels = useLocationLevels();
  const analytics = useAnalytics();
  const overlay = useSpatialOverlay(analytics.population);
  const media = useMediaMappings(analytics.population);
  const [mode, setMode] = useState<MapViewMode>("board");
  const [collapsed, setCollapsed] = useState<Set<string>>(() => new Set());
  const [walkEntityKey, setWalkEntityKey] = useState<string | null>(null);

  const tiles = useMemo<MapTile[]>(() => {
    const byBay = new Map<string, { name: string; count: number; shortfalls: number }>();
    for (const it of analytics.items) {
      const key = it.unlocated ? "__unlocated__" : it.rootBayId;
      const cur = byBay.get(key) ?? {
        name: it.unlocated ? "Unlocated tray" : it.rootBayName,
        count: 0,
        shortfalls: 0,
      };
      cur.count += 1;
      if (it.shortfallClass) cur.shortfalls += 1;
      byBay.set(key, cur);
    }
    const max = Math.max(1, ...[...byBay.values()].map((v) => v.count));
    return [...byBay.entries()]
      .map(([id, v]) => ({
        id,
        name: v.name,
        count: v.count,
        shortfalls: v.shortfalls,
        tier: tierFor(v.count, max, v.shortfalls),
        selected: selectedNodeId === id,
      }))
      .sort((a, b) => Number(a.id === "__unlocated__") - Number(b.id === "__unlocated__") || b.count - a.count);
  }, [analytics.items, selectedNodeId]);

  const picturePages = useMemo<MediaViewerPage[]>(() => {
    if (!selectedNodeId) return [];
    const assetIds = new Set(media.mappingsForEntity(selectedNodeId).map((m) => m.asset_id));
    return media.assets
      .filter((a) => assetIds.has(a.asset_id))
      .map((a, idx) => ({
        id: a.asset_id,
        title: a.title,
        sha256: a.sha256,
        pageNum: idx + 1,
        figureRef: a.plate_id,
        sectionRef: a.system,
        mimeType: a.mime_type ?? "image/webp",
        docStyle: a.doc_style ?? (a.asset_kind === "photo" ? "photo" : "scan"),
        storageKey: a.view_key ?? `pages/${a.sha256.slice(0, 2)}/${a.sha256}.webp`,
        thumbKey: a.thumb_key,
        textLayerKey: a.text_layer_key ?? undefined,
        pdfKey: a.pdf_key ?? null,
        renditionGrade: a.rendition_grade,
        sourceGrade: a.source_grade,
        photoStandIn: a.photo_stand_in,
        provisionalProxy: a.provisional_proxy,
      }));
  }, [media, selectedNodeId]);
  const [pictureIdx, setPictureIdx] = useState(0);

  if (!tree.ready) return <p>Import a records pack to open places.</p>;

  const toggleCollapse = (id: string) => {
    setCollapsed((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const renderNode = (node: LocationTreeNode, depth = 0): ReactNode => {
    const hasChildren = node.children.length > 0;
    const isCollapsed = collapsed.has(node.id);
    const isSelected = selectedNodeId === node.id;
    return (
      <div key={node.id}>
        <div
          className="ui-form-row"
          style={{ paddingLeft: `${Math.min(depth, 5) * 16}px`, alignItems: "center" }}
        >
          {hasChildren ? (
            <Button
              size="compact"
              variant="ghost"
              aria-label={isCollapsed ? `Expand ${node.name}` : `Collapse ${node.name}`}
              aria-expanded={!isCollapsed}
              onClick={() => toggleCollapse(node.id)}
            >
              {isCollapsed ? (
                <ChevronRight size={14} aria-hidden="true" />
              ) : (
                <ChevronDown size={14} aria-hidden="true" />
              )}
            </Button>
          ) : (
            <span style={{ width: 28 }} aria-hidden="true" />
          )}
          <Button
            variant={isSelected ? "primary" : "ghost"}
            size="compact"
            onClick={() => onSelectNode(node.id)}
            aria-current={isSelected ? "true" : undefined}
          >
            <MapPin size={13} aria-hidden="true" /> {node.name}
          </Button>
          {node.rollupCount !== null && (
            <span className="ui-muted ui-tnum">{node.rollupCount.toLocaleString()}</span>
          )}
        </div>
        {hasChildren && !isCollapsed && node.children.map((child) => renderNode(child, depth + 1))}
      </div>
    );
  };

  const contentColumns: DataTableColumn<Row>[] = [
    { key: "name", header: "Item", priority: true, cell: (r) => String(r.canonical_name || r.name_as_written) },
    { key: "id", header: "ID", priority: true, cell: (r) => <span className="ui-mono">{String(r.id)}</span> },
    { key: "oh", header: "On hand", numeric: true, cell: (row) => String(row.qty_on_hand_raw ?? "") },
  ];

  const walkColumns: DataTableColumn<SpatialEntity>[] = [
    { key: "name", header: "Entity", priority: true, cell: (e) => e.label || e.entity_id },
    { key: "kind", header: "Kind", priority: true, cell: (e) => humanLabel(e.entity_kind) || e.entity_kind },
    { key: "id", header: "ID", cell: (e) => <span className="ui-mono">{e.entity_id}</span> },
  ];
  const walkEntity = walkEntityKey ? overlay.entityMap.get(walkEntityKey) ?? null : null;
  const walkEdges = walkEntity
    ? [
        ...overlay.edgesFrom(walkEntity.entity_kind, walkEntity.entity_id),
        ...overlay.edgesTo(walkEntity.entity_kind, walkEntity.entity_id),
      ]
    : [];

  return (
    <div className="ui-view" data-testid="place-surface">
      <div className="ui-view-head">
        <h2 className="ui-view-title">Place</h2>
        <span className="ui-view-sub">
          {tree.roots.length} top-level locations, {tree.trayTotal.toLocaleString()} unlocated
        </span>
      </div>
      <MapView
        mode={mode}
        onModeChange={setMode}
        tiles={tiles}
        onTileSelect={(id) => onSelectNode(id === "__unlocated__" ? null : id)}
        walk={
          <div className="ui-view">
            <DataTable
              columns={walkColumns}
              rows={overlay.entities}
              rowKey={(e) => `${e.entity_kind}:${e.entity_id}`}
              selectedKey={walkEntityKey}
              onSelect={(e) => setWalkEntityKey(`${e.entity_kind}:${e.entity_id}`)}
              emptyMessage="No spatial entities stand in this population."
              ariaLabel="Spatial entities"
            />
            {walkEntity && (
              <KeyValueTable
                rows={[
                  { label: "Entity", value: walkEntity.label || walkEntity.entity_id },
                  { label: "Kind", value: humanLabel(walkEntity.entity_kind) || walkEntity.entity_kind },
                  ...walkEdges.map((edge, i) => ({
                    label: `Edge ${i + 1}`,
                    value: `${humanLabel(edge.relation) || edge.relation}: ${edge.from_id} to ${edge.to_id}`,
                  })),
                ]}
              />
            )}
          </div>
        }
        picture={
          picturePages.length > 0 ? (
            <MediaViewer
              pages={picturePages}
              activeIndex={Math.min(pictureIdx, picturePages.length - 1)}
              onPageChange={setPictureIdx}
              resolveAssetUrl={media.resolveAssetUrl}
              resolveTextLayer={media.resolveTextLayer}
            />
          ) : (
            <EmptyState message="No media stands mapped to the selected place." />
          )
        }
      />
      {mode === "board" && (
        <>
          <section aria-label="Locations hierarchy">
            <h3 className="ui-section-title">Locations</h3>
            {tree.roots.length > 0 ? (
              <div role="tree" aria-label="Location hierarchy">
                {tree.roots.map((root) => renderNode(root, 0))}
              </div>
            ) : (
              <EmptyStrip message="No locations defined in active pack." />
            )}
          </section>
          {tree.selectedNode && (
            <section aria-label="Selected location contents">
              <h3 className="ui-section-title">
                {String(tree.selectedNode.name)} ({tree.selectedContents.length.toLocaleString()})
              </h3>
              {(() => {
                const level = levels.find((l) => l.locationId === tree.selectedNode?.id);
                if (!level) return null;
                return (
                  <KeyValueTable
                    rows={[
                      { label: "Items at this location", value: level.itemCount.toLocaleString() },
                      { label: "On hand at this location", value: level.onHandTotal.toLocaleString() },
                      {
                        label: "Low stock at this location",
                        value:
                          level.shortfallItemCount > 0
                            ? `${level.shortfallItemCount} items short, ${level.shortQtyTotal.toLocaleString()} units short`
                            : "None",
                      },
                    ]}
                  />
                );
              })()}
              <DataTable
                columns={contentColumns}
                rows={tree.selectedContents}
                rowKey={(r) => String(r.id)}
                emptyMessage="Nothing is held at this location or below it."
                ariaLabel="Location contents"
              />
            </section>
          )}
          <section aria-label="No-location tray">
            <h3 className="ui-section-title">Unlocated tray ({tree.trayTotal.toLocaleString()})</h3>
            <DataTable
              columns={contentColumns}
              rows={tree.tray}
              rowKey={(r) => String(r.id)}
              emptyMessage="All items have an assigned location."
              ariaLabel="Unlocated tray"
            />
          </section>
        </>
      )}
    </div>
  );
}
