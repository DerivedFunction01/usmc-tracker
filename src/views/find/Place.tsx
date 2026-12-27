import { useMemo, useState, type ReactNode } from "react";
import { ChevronDown, ChevronRight, MapPin } from "lucide-react";
import {
  Button,
  DataTable,
  EgoGraph,
  EmptyState,
  EmptyStrip,
  Field,
  Input,
  KeyValueTable,
  MapView,
  MediaViewer,
  Select,
  type DataTableColumn,
  type EgoGraphNeighbour,
  type MapTile,
  type MapViewMode,
  type MediaViewerPage,
} from "../../ui";
import {
  PLACE_LAYERS,
  entityKey,
  snapTargetsForFamily,
  useAnalytics,
  useCountSession,
  useContainerSealStanding,
  useGroupedFamilies,
  useLocationLevels,
  useLocationTree,
  useMediaMappings,
  useSpatialOverlay,
  useSpatialPlacement,
  type LocationTreeNode,
  type PlacementWithValidity,
  type Row,
  type SpatialEntity,
} from "../../core/ports";
import { GroupedFamilyAccordion } from "./GroupedFamilyAccordion";
import type { PlacementState } from "../../core/domain/waveATypes";
import { humanLabel } from "../../core/ports/facades/labels";

interface Props {
  selectedNodeId: string | null;
  onSelectNode: (id: string | null) => void;
  operator?: string;
  onOpenSession?: (sessionId: string) => void;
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
export function Place({ selectedNodeId, onSelectNode, operator, onOpenSession }: Props) {
  const tree = useLocationTree(selectedNodeId);
  const counts = useCountSession(null);
  const levels = useLocationLevels();
  const sealStanding = useContainerSealStanding(selectedNodeId);
  const analytics = useAnalytics();
  const overlay = useSpatialOverlay(analytics.population);
  const grouped = useGroupedFamilies(analytics.population);
  const media = useMediaMappings(analytics.population);
  const spatial = useSpatialPlacement(analytics.population);
  const [mode, setMode] = useState<MapViewMode>("board");
  const [collapsed, setCollapsed] = useState<Set<string>>(() => new Set());
  const [walkEntityKey, setWalkEntityKey] = useState<string | null>(null);
  const [familyId, setFamilyId] = useState("");
  const [placementState, setPlacementState] = useState<PlacementState>("ghost");
  const [placementLocationId, setPlacementLocationId] = useState("");
  const [snapTargetId, setSnapTargetId] = useState("");
  const [positionLabel, setPositionLabel] = useState("");
  const [assetRef, setAssetRef] = useState("");
  const [verifiedBy, setVerifiedBy] = useState("");
  const [placementNote, setPlacementNote] = useState("");
  const [placementError, setPlacementError] = useState<string | null>(null);
  const [activeLayer, setActiveLayer] = useState<string>("locatedness");
  const [viewName, setViewName] = useState("");
  const [followFamilyId, setFollowFamilyId] = useState("");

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
        storageKey: a.view_key ?? media.platePageStorageKey(a.sha256),
        thumbKey: a.thumb_key,
        textLayerKey: a.text_layer_key ?? undefined,
        pdfKey: a.pdf_key ?? null,
        renditionGrade: a.rendition_grade,
        sourceGrade: a.source_grade,
        heldBytes: Boolean(a.view_key ?? a.pdf_key),
        photoStandIn: a.photo_stand_in,
        provisionalProxy: a.provisional_proxy,
      }));
  }, [media, selectedNodeId]);
  const [pictureIdx, setPictureIdx] = useState(0);

  if (!tree.ready) return <EmptyStrip message="Import a records pack to open Place." />;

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
        <div className={`ui-form-row ui-tree-row ui-tree-depth-${Math.min(depth, 5)}`}>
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
            <span className="ui-tree-toggle-slot" aria-hidden="true" />
          )}
          <Button
            variant="ghost"
            size="compact"
            className={isSelected ? "is-selected" : undefined}
            onClick={() => onSelectNode(node.id)}
            aria-current={isSelected ? "true" : undefined}
          >
            <MapPin size={14} aria-hidden="true" /> {node.name}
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
    { key: "id", header: "ID", cell: (e) => <span className="ui-mono">{e.entity_id}</span> },
  ];
  const selectedFamily = spatial.placeableFamilies.find((f) => f.family_id === familyId) ?? null;
  const snapOptions = selectedFamily ? snapTargetsForFamily(selectedFamily) : [];
  const locationName = (id: string) => spatial.locations.find((l) => l.id === id)?.name ?? id;
  const placementColumns: DataTableColumn<PlacementWithValidity>[] = [
    {
      key: "family",
      header: "Structure",
      priority: true,
      cell: (p) => p.family?.label ?? p.record.familyId,
    },
    { key: "state", header: "State", priority: true, cell: (p) => humanLabel(p.record.state) || p.record.state },
    { key: "location", header: "Location", cell: (p) => locationName(p.record.locationId) },
    {
      key: "validity",
      header: "Validity",
      cell: (p) =>
        p.validity.state === "valid"
          ? "Valid"
          : `${humanLabel(p.validity.state) || p.validity.state}: ${p.validity.disqualifiers.join("; ")}`,
    },
    {
      key: "contents",
      header: "Contents",
      numeric: true,
      cell: (p) => (p.structure ? p.structure.itemCount.toLocaleString() : ""),
    },
    {
      key: "count",
      header: "Counted",
      numeric: true,
      cell: (p) => (p.structure ? String(p.structure.countContribution) : ""),
    },
    {
      key: "acts",
      header: "Acts",
      cell: (p) => (
        <>
          <Button size="compact" onClick={() => void spatial.pipette(p.record)}>
            Pipette
          </Button>{" "}
          <Button size="compact" variant="ghost" onClick={() => void spatial.remove(p.record.placementId)}>
            Remove
          </Button>
        </>
      ),
    },
  ];

  const walkEntity = walkEntityKey ? overlay.entityMap.get(walkEntityKey) ?? null : null;
  const walkEdges = walkEntity
    ? [
        ...overlay.edgesFrom(walkEntity.entity_kind, walkEntity.entity_id),
        ...overlay.edgesTo(walkEntity.entity_kind, walkEntity.entity_id),
      ]
    : [];

  // The picture's graph mode: the selected entity's 1-hop
  // neighbourhood as linked nodes. The centre is the walk's selected
  // entity where one stands, else the first entity; selecting a node
  // re-centres on it, so traversal is continuous with the walk.
  const graphCenter = walkEntity ?? overlay.entities[0] ?? null;
  const graphNeighboursAll: EgoGraphNeighbour[] = graphCenter
    ? [
        ...overlay.edgesFrom(graphCenter.entity_kind, graphCenter.entity_id),
        ...overlay.edgesTo(graphCenter.entity_kind, graphCenter.entity_id),
      ].map((edge) => {
        const outward =
          edge.from_kind === graphCenter.entity_kind && edge.from_id === graphCenter.entity_id;
        const targetKind = outward ? edge.to_kind : edge.from_kind;
        const targetId = outward ? edge.to_id : edge.from_id;
        const target = overlay.entityMap.get(entityKey(targetKind, targetId));
        return {
          edgeId: edge.edge_id,
          relation: edge.relation,
          relationLabel: humanLabel(edge.relation) || edge.relation,
          placeholder: edge.grade === "unverified-placeholder",
          emphasis: edge.relation === "same_as",
          targetKind,
          targetId,
          targetLabel: target?.label ?? targetKind,
        };
      })
    : [];
  const graphRank = (rel: string): number =>
    rel === "same_as"
      ? 0
      : ["contained_in", "stowed_in", "mounted_on", "part_of", "deployed_at"].includes(rel)
        ? 1
        : ["adjacent_to", "facing", "across_from", "behind", "above", "below"].includes(rel)
          ? 2
          : 3;
  graphNeighboursAll.sort((a, b) => graphRank(a.relation) - graphRank(b.relation));
  const GRAPH_NODE_CAP = 10;
  const graphNeighbours = graphNeighboursAll.slice(0, GRAPH_NODE_CAP);
  const graphMore = graphNeighboursAll.length - graphNeighbours.length;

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
        graph={
          !graphCenter ? (
            <EmptyState message="No spatial entities stand in this population." />
          ) : (
            <div className="ui-view">
              <Field label="Graph centre">
                <Select
                  value={entityKey(graphCenter.entity_kind, graphCenter.entity_id)}
                  onChange={(v) => setWalkEntityKey(v)}
                  options={overlay.entities.map((e) => ({
                    value: entityKey(e.entity_kind, e.entity_id),
                    label: `${e.label || e.entity_id} (${e.entity_id})`,
                  }))}
                />
              </Field>
              <EgoGraph
                centerId={graphCenter.entity_id}
                centerKind={graphCenter.entity_kind}
                centerKindLabel={humanLabel(graphCenter.entity_kind) || graphCenter.entity_kind}
                neighbours={graphNeighbours}
                onSelect={(kind, id) => setWalkEntityKey(entityKey(kind, id))}
              />
              <p className="ui-muted">
                {graphCenter.label || graphCenter.entity_id}
                {graphCenter.subtitle ? `, ${graphCenter.subtitle}` : ""}.{" "}
                {graphNeighboursAll.length} neighbour{graphNeighboursAll.length === 1 ? "" : "s"} at
                one hop.
                {graphMore > 0 ? ` ${graphMore} further neighbours are listed in Walk.` : ""}
              </p>
            </div>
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
              {onOpenSession && (
                <div className="ui-form-row">
                  <Button
                    onClick={() => {
                      const id = counts.openSession(
                        { locationId: String(tree.selectedNode!.id) },
                        operator || "operator",
                        counts.policy.blindDefault ? "blind" : "sighted"
                      );
                      onOpenSession(id);
                    }}
                  >
                    Count this location
                  </Button>
                </div>
              )}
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
                      {
                        label: "Seal standing at this location",
                        value: !sealStanding || sealStanding.sealNumber === null
                          ? "No seal record stands"
                          : sealStanding.sealIntact
                            ? `Seal ${sealStanding.sealNumber} intact since ${sealStanding.sealedOn ?? "an unrecorded date"}; contents standing inherited from the full check ${sealStanding.lastFullCheckOn ?? "not named"}${sealStanding.lastFullCheckBy ? ` by ${sealStanding.lastFullCheckBy}` : ""}; the seal certifies no recorded opening since that check`
                            : `Seal ${sealStanding.sealNumber} broken ${sealStanding.sealBrokenOn ?? ""}; no inheritance stands`,
                      },
                      {
                        label: "Earliest due among contents",
                        value: !sealStanding || sealStanding.dueStanding === "non_computable"
                          ? "Not computable from served data"
                          : `${sealStanding.earliestDue} (${sealStanding.earliestDueItemId})`,
                      },
                      {
                        label: "Configured level at this location",
                        value:
                          level.standing === "non_computable"
                            ? "Not computable, no level configured"
                            : `${level.minQty === null ? "No minimum" : `Minimum ${level.minQty.toLocaleString()}`}, ${level.maxQty === null ? "no maximum" : `maximum ${level.maxQty.toLocaleString()}`}, standing ${level.standing === "below_min" ? "below minimum" : level.standing === "above_max" ? "above maximum" : "within level"}`,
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
          <section aria-label="Structures and placement">
            <h3 className="ui-section-title">Structures</h3>
            {spatial.catalog ? (
              <>
                <p className="ui-muted">
                  {spatial.catalog.summary.families_total} families in the vocabulary,{" "}
                  {spatial.placeableFamilies.length} standing placeable,{" "}
                  {spatial.structures.length} structures placed,{" "}
                  {spatial.uncoveredLocationIds.length} locations with no structure and no contents.
                </p>
                {spatial.familyGroups.map((group) => (
                  <div key={group.group}>
                    <h4 className="ui-section-title">{group.group}</h4>
                    <KeyValueTable
                      rows={group.families.map((f) => ({
                        label: f.label,
                        value: `${f.containment_class} containment, ${f.snap_class} snap, ${
                          f.status === "tracked_oh06"
                            ? "tracked"
                            : f.status === "context_only"
                              ? "context only"
                              : "not built yet"
                        }`,
                      }))}
                    />
                  </div>
                ))}
                <h4 className="ui-section-title">Place a structure</h4>
                <div className="ui-form-grid">
                  <Field label="Family">
                    <Select
                      value={familyId}
                      onChange={(v) => {
                        setFamilyId(v);
                        setSnapTargetId("");
                      }}
                      options={[
                        { value: "", label: "Choose a family" },
                        ...spatial.placeableFamilies.map((f) => ({ value: f.family_id, label: f.label })),
                      ]}
                    />
                  </Field>
                  <Field label="State">
                    <Select
                      value={placementState}
                      onChange={(v) => setPlacementState(v as PlacementState)}
                      options={[
                        { value: "plan_mark", label: "Plan mark" },
                        { value: "ghost", label: "Ghost" },
                        { value: "placed", label: "Placed" },
                      ]}
                    />
                  </Field>
                  <Field label="Location">
                    <Select
                      value={placementLocationId}
                      onChange={setPlacementLocationId}
                      options={[
                        { value: "", label: "Choose a location" },
                        ...spatial.locations.map((l) => ({ value: l.id, label: l.name })),
                      ]}
                    />
                  </Field>
                  <Field label="Snap target">
                    <Select
                      value={snapTargetId}
                      onChange={setSnapTargetId}
                      options={[
                        { value: "", label: "Unsnapped" },
                        ...snapOptions.map((t) => ({ value: t.id, label: t.label })),
                      ]}
                    />
                  </Field>
                  <Field label="Position">
                    <Input value={positionLabel} onChange={(e) => setPositionLabel(e.target.value)} aria-label="Position" />
                  </Field>
                  <Field label="Asset reference">
                    <Input value={assetRef} onChange={(e) => setAssetRef(e.target.value)} aria-label="Asset reference" />
                  </Field>
                  <Field label="Verified by">
                    <Input value={verifiedBy} onChange={(e) => setVerifiedBy(e.target.value)} aria-label="Verified by" />
                  </Field>
                  <Field label="Note">
                    <Input value={placementNote} onChange={(e) => setPlacementNote(e.target.value)} aria-label="Note" />
                  </Field>
                </div>
                {placementError && <p className="ui-error">{placementError}</p>}
                <Button
                  variant="primary"
                  onClick={() => {
                    void (async () => {
                      try {
                        setPlacementError(null);
                        await spatial.perform({
                          familyId,
                          state: placementState,
                          locationId: placementLocationId || selectedNodeId || "",
                          snapTargetId: snapTargetId || null,
                          positionLabel,
                          assetRef: assetRef || null,
                          verifiedBy: verifiedBy || null,
                          note: placementNote,
                        });
                        setPositionLabel("");
                        setAssetRef("");
                        setPlacementNote("");
                      } catch (err) {
                        setPlacementError(err instanceof Error ? err.message : String(err));
                      }
                    })();
                  }}
                >
                  Perform placement
                </Button>
                <DataTable
                  columns={placementColumns}
                  rows={spatial.placements}
                  rowKey={(p) => p.record.placementId}
                  emptyMessage="No structures stand placed in this population."
                  ariaLabel="Placed structures"
                />
              </>
            ) : (
              <EmptyStrip message="No structures stand in this population." />
            )}
          </section>
          <section aria-label="Grouped tool families">
            <h3 className="ui-section-title">Grouped tool families</h3>
            {grouped.families.length > 0 ? (
              <GroupedFamilyAccordion
                families={grouped.families}
                archetypeObjFor={grouped.archetypeObjFor}
              />
            ) : (
              <EmptyStrip message="No grouped tool families stand in this population." />
            )}
          </section>
          <section aria-label="Layers and saved views">
            <h3 className="ui-section-title">Layers</h3>
            <div className="ui-form-grid">
              <Field label="Layer">
                <Select
                  value={activeLayer}
                  onChange={setActiveLayer}
                  options={PLACE_LAYERS.map((l) => ({ value: l.id, label: l.label }))}
                />
              </Field>
            </div>
            {(() => {
              const reading = spatial.layerReadings.find((r) => r.locationId === selectedNodeId);
              if (!reading) return <EmptyStrip message="Select a location to read its layers." />;
              const layer = PLACE_LAYERS.find((l) => l.id === activeLayer);
              return (
                <KeyValueTable
                  rows={[
                    { label: "Question", value: layer?.question ?? "" },
                    { label: "Located items", value: reading.locatedItemCount.toLocaleString() },
                    { label: "On hand", value: reading.onHandTotal.toLocaleString() },
                    {
                      label: "Last verified",
                      value: reading.lastVerifiedAtIso ? reading.lastVerifiedAtIso.slice(0, 10) : "Never",
                    },
                    { label: "Shortfall stands", value: reading.shortfallPresent ? "Yes" : "No" },
                    {
                      label: "Count state",
                      value: `${reading.placedCount} placed, ${reading.ghostCount} ghost, ${reading.planMarkCount} plan marks`,
                    },
                  ]}
                />
              );
            })()}
            <h4 className="ui-section-title">Saved views</h4>
            <div className="ui-form-grid">
              <Field label="View name">
                <Input value={viewName} onChange={(e) => setViewName(e.target.value)} aria-label="View name" />
              </Field>
              <Field label="Follows family">
                <Select
                  value={followFamilyId}
                  onChange={setFollowFamilyId}
                  options={[
                    { value: "", label: "None" },
                    ...(spatial.catalog?.families ?? []).map((f) => ({ value: f.family_id, label: f.label })),
                  ]}
                />
              </Field>
            </div>
            <Button
              onClick={() => {
                void (async () => {
                  try {
                    setPlacementError(null);
                    await spatial.saveView({
                      name: viewName,
                      locationId: selectedNodeId,
                      layer: activeLayer,
                      followFamilyId: followFamilyId || null,
                    });
                    setViewName("");
                  } catch (err) {
                    setPlacementError(err instanceof Error ? err.message : String(err));
                  }
                })();
              }}
            >
              Save current view
            </Button>
            <KeyValueTable
              rows={spatial.savedViews.map((v) => ({
                label: v.name,
                value: (
                  <>
                    {`${v.locationId ?? "Whole site"}${v.layer ? `, layer ${v.layer}` : ""}${
                      v.followFamilyId ? `, follows ${v.followFamilyId}` : ""
                    }`}{" "}
                    <Button
                      size="compact"
                      onClick={() => {
                        onSelectNode(v.locationId);
                        if (v.layer) setActiveLayer(v.layer);
                      }}
                    >
                      Jump
                    </Button>{" "}
                    <Button size="compact" variant="ghost" onClick={() => void spatial.removeView(v.viewId)}>
                      Remove
                    </Button>
                  </>
                ),
              }))}
            />
          </section>
          <section aria-label="No-location tray">
            <div className="ui-form-row">
              <h3 className="ui-section-title">Unlocated tray</h3>
              <span className="ui-muted ui-tnum">{tree.trayTotal.toLocaleString()}</span>
            </div>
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
