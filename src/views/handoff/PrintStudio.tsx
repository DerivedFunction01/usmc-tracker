import { useEffect, useMemo, useState } from "react";
import {
  Button,
  DataTable,
  SegmentedControl,
  Select,
  type DataTableColumn,
} from "../../ui";
import { usePrintStudio, type ShadowBoardItem, type ViewKey } from "../../core/ports";

interface Props {
  onNavigate: (view: ViewKey, param?: string | null) => void;
}

/** Print: the shadow board checklist and the QR label grid as the
 * print surfaces, composed over the print studio port. */
export function PrintStudio({ onNavigate }: Props) {
  const studio = usePrintStudio();
  const [layout, setLayout] = useState<"shadow" | "qr-grid">("shadow");
  const [selectedLoc, setSelectedLoc] = useState<string>("");

  useEffect(() => {
    if (studio.locations.length === 0) {
      setSelectedLoc("");
      return;
    }
    if (!studio.locations.some((l) => l.id === selectedLoc)) {
      setSelectedLoc(studio.locations[0].id);
    }
  }, [studio.locations, selectedLoc]);

  const boardItems = useMemo(
    () => (selectedLoc ? studio.getShadowBoardItems(selectedLoc) : []),
    [studio, selectedLoc],
  );

  if (!studio.ready) {
    return (
      <div className="ui-view">
        <h2 className="ui-view-title">Print Studio</h2>
        <p>Import a records pack to open Print Studio.</p>
      </div>
    );
  }

  const activeLocMeta = studio.locations.find((l) => l.id === selectedLoc);
  const boardColumns: DataTableColumn<ShadowBoardItem>[] = [
    { key: "chk", header: "Chk", cell: () => <span className="ui-print-check" aria-hidden="true" /> },
    {
      key: "qr",
      header: "QR",
      cell: (it) => <span className="ui-print-qr" dangerouslySetInnerHTML={{ __html: it.qrSvg }} />,
    },
    { key: "id", header: "ID", priority: true, cell: (it) => <span className="ui-mono">{it.id}</span> },
    { key: "name", header: "Nomenclature", priority: true, cell: (it) => it.nomenclature },
    {
      key: "pn",
      header: "PN / NSN",
      cell: (it) => (
        <span className="ui-mono">
          {it.partNumber ?? "-"} / {it.nsn ?? "-"}
        </span>
      ),
    },
    { key: "req", header: "Req", numeric: true, cell: (it) => it.qtyRequired ?? "-" },
  ];

  return (
    <div className="ui-view">
      <div className="ui-form-row">
        <Button variant="ghost" onClick={() => onNavigate("place")}>
          Place
        </Button>
        <div className="ui-view-head">
          <h2 className="ui-view-title">Print Studio - QR and Shadow Board</h2>
          <span className="ui-view-sub">Offline SVG QR</span>
        </div>
        <Button variant="primary" onClick={() => window.print()}>
          Print Sheet
        </Button>
      </div>

      <div className="ui-form-row">
        <SegmentedControl
          ariaLabel="Print layout"
          options={[
            { value: "shadow", label: "Shadow Board Checklist" },
            { value: "qr-grid", label: "Crate / Bin QR Label Grid" },
          ]}
          value={layout}
          onChange={(v) => setLayout(v as "shadow" | "qr-grid")}
        />
        {layout === "shadow" && (
          <Select
            label="Container / Bay"
            aria-label="Select container for shadow board"
            value={selectedLoc}
            onChange={(val) => setSelectedLoc(val)}
            options={studio.locations.map((loc) => ({
              value: loc.id,
              label: `${loc.id} - ${loc.name} (${loc.itemCount} items)`,
            }))}
          />
        )}
      </div>

      {layout === "shadow" ? (
        <section aria-label="Shadow board checklist">
          <h3 className="ui-section-title">
            Shadow Board Checklist - {activeLocMeta?.name ?? selectedLoc} ({selectedLoc})
          </h3>
          <p className="ui-muted">
            {boardItems.length} items. {studio.populationPrefix}:{selectedLoc}
          </p>
          <DataTable
            columns={boardColumns}
            rows={boardItems}
            rowKey={(it) => it.id}
            emptyMessage="No items stand at this container."
            ariaLabel="Shadow board checklist"
          />
          <p className="ui-muted">- = qty omitted in source</p>
        </section>
      ) : (
        <section className="ui-print-qr-grid" aria-label="Printable QR label grid">
          {studio.labels.map((lbl) => (
            <article key={`${lbl.kind}-${lbl.id}`} className="ui-print-qr-card">
              <div className="ui-print-qr-box" dangerouslySetInnerHTML={{ __html: lbl.qrSvg }} />
              <div>
                <div className="ui-mono">{lbl.id}</div>
                <div>{lbl.title}</div>
                <div className="ui-muted">{lbl.subtitle ?? "-"}</div>
                <div className="ui-mono">{lbl.payload}</div>
              </div>
            </article>
          ))}
        </section>
      )}
    </div>
  );
}
