import { useEffect, useMemo, useRef, useState } from "react";
import {
  Badge,
  Button,
  DataTable,
  EmptyStrip,
  FilterBar,
  Modal,
  NamedPointOverlay,
  Select,
  ZoomStage,
  type DataTableColumn,
} from "../../ui";
import { useCountSession, usePlateDetail, type Row } from "../../core/ports";
import { humanLabel } from "../../core/domain/labels/humanLabels";

interface Props {
  /** The route param: a plate ID, or plate ID and item ID joined by
   * ":" when a landing surface names the callout to stand selected. */
  selectedPlateId: string | null;
  onSelectPlate: (id: string | null) => void;
  /** The citation act: open the plate's source document asset in
   * the media viewer at its cited page and figure. */
  onOpenSource?: (assetId: string) => void;
  operator?: string;
  onOpenSession?: (sessionId: string) => void;
}

const ABSENT = "N/A";

/** Plates: the index as the one DataTable under the one FilterBar
 * (search over plate ID, title, and figure, with the system and
 * anchored-callout facets the population carries), paged by the
 * kit's pagination bar; a plate renders on the shared ZoomStage
 * with its named points standing on the image in the one overlay
 * component, and the callout list in two-way selection sync with
 * the points. */
export function Plates({ selectedPlateId, onSelectPlate, onOpenSource, operator, onOpenSession }: Props) {
  const sep = (selectedPlateId ?? "").indexOf(":");
  const plateId = !selectedPlateId ? null : sep < 0 ? selectedPlateId : selectedPlateId.slice(0, sep);
  const landingItemId = !selectedPlateId || sep < 0 ? null : selectedPlateId.slice(sep + 1) || null;
  const detail = usePlateDetail(plateId);
  const counts = useCountSession(null);
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [enlarged, setEnlarged] = useState(false);
  const [search, setSearch] = useState("");
  const [calloutFilter, setCalloutFilter] = useState("");
  const [systemFilter, setSystemFilter] = useState("");
  const stageRef = useRef<HTMLDivElement | null>(null);

  const systemOptions = useMemo(() => {
    const seen = new Map<string, number>();
    for (const p of detail.plates) {
      const sys = String(p.system ?? "").trim();
      if (!sys) continue;
      seen.set(sys, (seen.get(sys) ?? 0) + 1);
    }
    return [...seen.entries()]
      .map(([value, count]) => ({ value, count }))
      .sort((a, b) => b.count - a.count || a.value.localeCompare(b.value));
  }, [detail.plates]);

  const calloutCounts = useMemo(() => {
    let anchored = 0;
    for (const p of detail.plates) if (Number(p.anchored) > 0) anchored++;
    return { anchored, unanchored: detail.plates.length - anchored };
  }, [detail.plates]);

  const filteredPlates = useMemo(() => {
    const q = search.trim().toLowerCase();
    return detail.plates.filter((p) => {
      if (systemFilter && String(p.system ?? "").trim() !== systemFilter) return false;
      if (calloutFilter === "anchored" && !(Number(p.anchored) > 0)) return false;
      if (calloutFilter === "unanchored" && Number(p.anchored) > 0) return false;
      if (q) {
        const hay = [p.id, p.system, p.title, p.figure_no, p.source_grade]
          .map((x) => String(x ?? "").toLowerCase())
          .join(" ");
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [detail.plates, search, calloutFilter, systemFilter]);

  useEffect(() => {
    setSelectedItemId(landingItemId ?? null);
  }, [plateId, landingItemId]);

  if (!detail.ready) return <EmptyStrip message="Import a records pack to open Plates." />;

  if (!plateId) {
    const columns: DataTableColumn<Row>[] = [
      { key: "plate", header: "Plate", priority: true, cellClassName: "ui-cell-nowrap", cell: (p) => String(p.id) },
      { key: "system", header: "System", priority: true, cell: (p) => String(p.system || p.title || "") },
      {
        key: "source",
        header: "Source grade",
        cell: (p) => String(p.source_grade || (p.figure_no ? `Fig. ${p.figure_no}` : ABSENT)),
      },
      {
        key: "rendition",
        header: "Rendition",
        cell: (p) =>
          String(p.rendition_grade || (Number(p.anchored) > 0 ? "Vector SVG (anchored)" : "Vector SVG")),
      },
      { key: "anchored", header: "Callouts anchored", numeric: true, cell: (p) => String(p.anchored ?? 0) },
    ];
    const hasFilter = Boolean(search.trim() || calloutFilter || systemFilter);
    const activeFilterLabels = [
      search.trim() ? `"${search.trim()}"` : null,
      systemFilter || null,
      calloutFilter === "anchored"
        ? "With anchored callouts"
        : calloutFilter === "unanchored"
          ? "Without anchored callouts"
          : null,
    ].filter((label): label is string => label !== null);
    return (
      <div className="ui-view">
        <div className="ui-view-head">
          <h2 className="ui-view-title">Plates</h2>
          <span className="ui-view-sub">
            {hasFilter
              ? `${filteredPlates.length} of ${detail.plates.length} plates in this population`
              : `${detail.plates.length} plates in this population`}
          </span>
        </div>
        <FilterBar
          activeFilterLabels={activeFilterLabels}
          search={{
            value: search,
            onChange: setSearch,
            placeholder: "Search plate ID, title, or figure",
            label: "Search plates",
          }}
          actions={
            hasFilter ? (
              <Button
                variant="ghost"
                size="compact"
                onClick={() => {
                  setSearch("");
                  setCalloutFilter("");
                  setSystemFilter("");
                }}
              >
                Reset
              </Button>
            ) : undefined
          }
        >
          {systemOptions.length > 1 && (
            <Select
              compact
              label="System"
              value={systemFilter}
              onChange={(val) => setSystemFilter(val)}
              options={[
                { value: "", label: "All systems" },
                ...systemOptions.map((o) => ({ value: o.value, label: `${o.value} (${o.count})` })),
              ]}
            />
          )}
          <Select
            compact
            label="Callouts"
            value={calloutFilter}
            onChange={(val) => setCalloutFilter(val)}
            options={[
              { value: "", label: "All plates" },
              { value: "anchored", label: `With anchored callouts (${calloutCounts.anchored})` },
              { value: "unanchored", label: `Without anchored callouts (${calloutCounts.unanchored})` },
            ]}
          />
        </FilterBar>
        <DataTable
          columns={columns}
          rows={filteredPlates}
          rowKey={(p) => String(p.id)}
          selectedKey={plateId}
          onSelect={(p) => onSelectPlate(String(p.id))}
          emptyMessage={
            hasFilter
              ? "No plates match the active search or filter criteria."
              : "No plates stand in this population."
          }
          ariaLabel="Plate index"
        />
      </div>
    );
  }

  const selectItem = (itemId: string, centerPoint: boolean) => {
    setSelectedItemId(itemId);
    if (centerPoint) {
      stageRef.current
        ?.querySelector(`[data-point-id="${CSS.escape(itemId)}"]`)
        ?.scrollIntoView({ block: "center", inline: "center" });
    }
  };

  const sourceGradeRaw = detail.plate?.source_grade;
  const sourceGrade = sourceGradeRaw
    ? humanLabel(sourceGradeRaw) || String(sourceGradeRaw)
    : detail.plate?.figure_no
      ? `Fig. ${detail.plate.figure_no}`
      : ABSENT;
  const renditionGradeRaw = detail.plate?.rendition_grade;
  const renditionGrade = renditionGradeRaw
    ? humanLabel(renditionGradeRaw) || String(renditionGradeRaw)
    : detail.callouts.length > 0
      ? "Vector SVG (anchored)"
      : "Vector SVG";

  const calloutColumns: DataTableColumn<Row>[] = [
    {
      key: "callout",
      header: "Callout",
      priority: true,
      cell: (r) => String(r.callout_no ?? "") || ABSENT,
    },
    {
      key: "item",
      header: "Item",
      priority: true,
      cell: (r) => String(r.canonical_name || r.name_as_written || r.item_id || ""),
    },
    { key: "part", header: "Part number", cell: (r) => String(r.part_number ?? "") || ABSENT },
    { key: "nsn", header: "NSN", cell: (r) => String(r.nsn ?? "") || ABSENT },
    { key: "cage", header: "CAGE", cell: (r) => String(r.cage ?? "") || ABSENT },
    { key: "qty", header: "Qty", numeric: true, cell: (r) => (r.qty == null ? ABSENT : String(r.qty)) },
  ];

  const plateStage = (withActs: boolean) => (
    <div className="ui-plate-stage">
      <img src={detail.imageUrl ?? ""} alt={String(detail.plate?.id ?? plateId)} />
      <NamedPointOverlay
        points={detail.hotspots.map((h) => ({
          id: h.itemId,
          badge: h.calloutNo,
          label: `Callout ${h.calloutNo || h.itemId}`,
          x: h.x + h.w / 2,
          y: h.y + h.h / 2,
          w: h.w,
          h: h.h,
          active: selectedItemId === h.itemId,
        }))}
        onSelect={withActs ? (id) => selectItem(id, false) : undefined}
      />
    </div>
  );

  return (
    <div className="ui-view">
      <div>
        <Button variant="ghost" size="compact" onClick={() => onSelectPlate(null)}>
          Back to the plate index
        </Button>
      </div>
      <div className="ui-view-head">
        <h2 className="ui-view-title">{String(detail.plate?.id ?? plateId)}</h2>
        <span className="ui-view-sub">{String(detail.plate?.system || detail.plate?.title || "")}</span>
      </div>
      <div className="ui-form-row" aria-label="Plate grades">
        <Badge>Source grade: {sourceGrade}</Badge>
        <Badge>Rendition: {renditionGrade}</Badge>
        {detail.plate?.source_description ? <span>{String(detail.plate.source_description)}</span> : null}
      </div>
      {detail.sourceAssetId && onOpenSource && (
        <div>
          <Button size="compact" onClick={() => onOpenSource(detail.sourceAssetId!)}>
            Open the source page
            {detail.sourceFigureRef
              ? ` (Fig. ${detail.sourceFigureRef}${detail.sourcePageNum ? `, p. ${detail.sourcePageNum}` : ""})`
              : ""}
          </Button>
        </div>
      )}
      {detail.imageUrl ? (
        <>
          <div ref={stageRef}>
            <ZoomStage ariaLabel={`Plate ${String(detail.plate?.id ?? plateId)}`}>
              {plateStage(true)}
            </ZoomStage>
          </div>
          <div>
            <Button size="compact" onClick={() => setEnlarged(true)}>
              Enlarge plate
            </Button>
          </div>
          <Modal
            open={enlarged}
            title={String(detail.plate?.id ?? plateId)}
            onClose={() => setEnlarged(false)}
          >
            <ZoomStage ariaLabel={`Plate ${String(detail.plate?.id ?? plateId)} enlarged`}>
              {plateStage(true)}
            </ZoomStage>
          </Modal>
        </>
      ) : (
        <EmptyStrip message="No image held for this plate." />
      )}
      <h3 className="ui-section-title">Callouts on this plate: {detail.calloutRows.length}</h3>
      <DataTable
        columns={calloutColumns}
        rows={detail.calloutRows}
        rowKey={(r) => String(r.item_id)}
        selectedKey={selectedItemId}
        onSelect={(r) => selectItem(String(r.item_id), true)}
        emptyMessage="No callouts stand on this plate."
        ariaLabel="Plate callouts"
      />
      {selectedItemId && onOpenSession && (
        <div className="ui-form-row">
          <Button
            onClick={() => {
              const id = counts.openSession(
                { itemId: selectedItemId },
                operator || "operator",
                counts.policy.blindDefault ? "blind" : "sighted"
              );
              onOpenSession(id);
            }}
          >
            Count this item
          </Button>
        </div>
      )}
    </div>
  );
}
