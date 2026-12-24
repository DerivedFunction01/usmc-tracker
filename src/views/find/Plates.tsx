import { useRef, useState } from "react";
import {
  Button,
  DataTable,
  EmptyStrip,
  ZoomStage,
  type DataTableColumn,
} from "../../ui";
import { usePlateDetail, type Row } from "../../core/ports";

interface Props {
  selectedPlateId: string | null;
  onSelectPlate: (id: string | null) => void;
}

/** Plates: the index as the one DataTable; a plate renders on the
 * shared ZoomStage with its callout markers standing on the image,
 * and the callout list in two-way selection sync with the markers. */
export function Plates({ selectedPlateId, onSelectPlate }: Props) {
  const detail = usePlateDetail(selectedPlateId);
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const markerRefs = useRef(new Map<string, HTMLButtonElement | null>());
  if (!detail.ready) return <p>Import a records pack to open plates.</p>;

  if (!selectedPlateId) {
    const columns: DataTableColumn<Row>[] = [
      { key: "plate", header: "Plate", priority: true, cell: (p) => String(p.id) },
      { key: "system", header: "System", priority: true, cell: (p) => String(p.system || p.title || "") },
      {
        key: "source",
        header: "Source grade",
        cell: (p) => String(p.source_grade || (p.figure_no ? `Fig. ${p.figure_no}` : "N/A")),
      },
      {
        key: "rendition",
        header: "Rendition",
        cell: (p) =>
          String(p.rendition_grade || (Number(p.anchored) > 0 ? "Vector SVG (anchored)" : "Vector SVG")),
      },
      { key: "anchored", header: "Callouts anchored", numeric: true, cell: (p) => String(p.anchored ?? 0) },
    ];
    return (
      <div className="ui-view">
        <div className="ui-view-head">
          <h2 className="ui-view-title">Plates</h2>
          <span className="ui-view-sub">{detail.plates.length} plates in this population</span>
        </div>
        <DataTable
          columns={columns}
          rows={detail.plates}
          rowKey={(p) => String(p.id)}
          selectedKey={selectedPlateId}
          onSelect={(p) => onSelectPlate(String(p.id))}
          emptyMessage="No plates stand in this population."
          ariaLabel="Plate index"
        />
      </div>
    );
  }

  const selectItem = (itemId: string, centerMarker: boolean) => {
    setSelectedItemId(itemId);
    if (centerMarker) {
      markerRefs.current.get(itemId)?.scrollIntoView({ block: "center", inline: "center" });
    }
  };

  const calloutColumns: DataTableColumn<Row>[] = [
    {
      key: "callout",
      header: "Callout",
      priority: true,
      cell: (r) => String(r.callout_no ?? ""),
    },
    {
      key: "item",
      header: "Item",
      priority: true,
      cell: (r) => String(r.canonical_name || r.name_as_written || r.item_id || ""),
    },
    { key: "part", header: "Part number", cell: (r) => String(r.part_number ?? "") },
    { key: "nsn", header: "NSN", cell: (r) => String(r.nsn ?? "") },
    { key: "cage", header: "CAGE", cell: (r) => String(r.cage ?? "") },
    { key: "qty", header: "Qty", numeric: true, cell: (r) => (r.qty == null ? "" : String(r.qty)) },
  ];

  return (
    <div className="ui-view">
      <div>
        <Button variant="ghost" size="compact" onClick={() => onSelectPlate(null)}>
          Back to the plate index
        </Button>
      </div>
      <div className="ui-view-head">
        <h2 className="ui-view-title">
          {String(detail.plate?.id ?? selectedPlateId)}:{" "}
          {String(detail.plate?.system || detail.plate?.title || "")}
        </h2>
        <span className="ui-view-sub">
          Source grade{" "}
          {String(detail.plate?.source_grade || (detail.plate?.figure_no ? `Fig. ${detail.plate.figure_no}` : "N/A"))},
          rendition{" "}
          {String(detail.plate?.rendition_grade || (detail.callouts.length > 0 ? "Vector SVG (anchored)" : "Vector SVG"))}
          {detail.plate?.source_description ? `. ${String(detail.plate.source_description)}` : ""}
        </span>
      </div>
      {detail.imageUrl ? (
        <ZoomStage ariaLabel={`Plate ${String(detail.plate?.id ?? selectedPlateId)}`}>
          <div className="ui-plate-stage">
            <img src={detail.imageUrl} alt={String(detail.plate?.id ?? selectedPlateId)} />
            {detail.hotspots.map((h) => (
              <Button
                key={h.itemId}
                ref={(el: HTMLButtonElement | null) => {
                  markerRefs.current.set(h.itemId, el);
                }}
                className={`ui-plate-marker${selectedItemId === h.itemId ? " is-active" : ""}`}
                style={{
                  left: `${(h.x + h.w / 2) * 100}%`,
                  top: `${(h.y + h.h / 2) * 100}%`,
                }}
                aria-label={`Callout ${h.calloutNo || h.itemId}`}
                aria-pressed={selectedItemId === h.itemId}
                onClick={() => selectItem(h.itemId, false)}
              >
                {h.calloutNo}
              </Button>
            ))}
          </div>
        </ZoomStage>
      ) : (
        <EmptyStrip message="No image payload for this plate is held in the asset cache." />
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
    </div>
  );
}
