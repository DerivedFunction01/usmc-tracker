import { useState } from "react";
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

/** Plates: the plate index as the one DataTable; a plate renders on
 * the shared ZoomStage with its callouts and parts in two-way
 * selection sync. Callout rows carry no anchor geometry in the served
 * record, so no positional highlight is simulated. */
export function Plates({ selectedPlateId, onSelectPlate }: Props) {
  const detail = usePlateDetail(selectedPlateId);
  const [selectedPartId, setSelectedPartId] = useState<string | null>(null);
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

  const calloutByItem = new Map<string, string>();
  for (const c of detail.callouts) {
    if (c.item_id) calloutByItem.set(String(c.item_id), String(c.callout_no ?? ""));
  }
  const partColumns: DataTableColumn<Row>[] = [
    {
      key: "callout",
      header: "Callout",
      priority: true,
      cell: (item) => calloutByItem.get(String(item.id)) ?? String(item.callout_no ?? ""),
    },
    {
      key: "item",
      header: "Item",
      priority: true,
      cell: (item) => String(item.canonical_name || item.name_as_written),
    },
    { key: "part", header: "Part number", cell: (item) => String(item.part_number ?? "") },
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
          <img src={detail.imageUrl} alt={String(detail.plate?.id ?? selectedPlateId)} />
        </ZoomStage>
      ) : (
        <EmptyStrip message="No image payload for this plate is held in the asset cache." />
      )}
      <h3 className="ui-section-title">Parts on this plate: {detail.parts.length}</h3>
      <DataTable
        columns={partColumns}
        rows={detail.parts}
        rowKey={(item) => String(item.id)}
        selectedKey={selectedPartId}
        onSelect={(item) => setSelectedPartId(String(item.id))}
        emptyMessage="No parts stand on this plate."
        ariaLabel="Plate parts"
      />
      {detail.callouts.length > 0 && (
        <p className="ui-muted">
          Anchored callouts served for this plate: {detail.callouts.length}. Callout rows carry no
          anchor geometry, so selection syncs between the callout and its part, and no positional
          highlight is simulated.
        </p>
      )}
    </div>
  );
}
