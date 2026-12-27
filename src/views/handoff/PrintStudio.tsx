import { useEffect, useMemo, useState } from "react";
import {
  Button,
  DataTable,
  EmptyStrip,
  SegmentedControl,
  Select,
  type DataTableColumn,
} from "../../ui";
import { usePrintStudio, type ShadowBoardItem } from "../../core/ports";
import { printDocument } from "./printDocument";

/** The shadow board and label half of Data's Print standing: the
 * shadow board checklist and the QR label grid as the print
 * surfaces, composed over the print studio port. It stood as its
 * own destination (the print-studio route); under the
 * consolidation it stands as a section of the Print standing,
 * loss L2's home as the design states it. */
export function PrintStudio() {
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
      <section aria-label="Shadow board and label printing">
        <h3 className="ui-section-title">Shadow Board and Labels</h3>
        <EmptyStrip message="No records pack stands loaded." />
      </section>
    );
  }

  const activeLocMeta = studio.locations.find((l) => l.id === selectedLoc);
  // Column composition (RP-406): a served field whose column would
  // stand empty on every row of the document does not stand as a
  // column; PN, NSN, and Req each earn their place only when some
  // row of the board carries the value.
  const boardColumns: DataTableColumn<ShadowBoardItem>[] = [
    { key: "chk", header: "Chk", cell: () => <span className="ui-print-check" aria-hidden="true" /> },
    {
      key: "qr",
      header: "QR",
      cell: (it) => <span className="ui-print-qr" dangerouslySetInnerHTML={{ __html: it.qrSvg }} />,
    },
    { key: "id", header: "ID", priority: true, cell: (it) => <span className="ui-mono">{it.id}</span> },
    { key: "name", header: "Nomenclature", priority: true, cell: (it) => it.nomenclature },
    ...(boardItems.some((it) => it.partNumber)
      ? [
          {
            key: "pn",
            header: "PN",
            cell: (it: ShadowBoardItem) => <span className="ui-mono">{it.partNumber ?? ""}</span>,
          } as DataTableColumn<ShadowBoardItem>,
        ]
      : []),
    ...(boardItems.some((it) => it.nsn)
      ? [
          {
            key: "nsn",
            header: "NSN",
            cell: (it: ShadowBoardItem) => <span className="ui-mono">{it.nsn ?? ""}</span>,
          } as DataTableColumn<ShadowBoardItem>,
        ]
      : []),
    ...(boardItems.some((it) => it.qtyRequired)
      ? [
          {
            key: "req",
            header: "Req",
            numeric: true,
            cell: (it: ShadowBoardItem) => it.qtyRequired ?? "",
          } as DataTableColumn<ShadowBoardItem>,
        ]
      : []),
  ];

  return (
    <section aria-label="Shadow board and label printing" className="io-print-doc" data-print-doc="shadow-board">
      <div className="ui-form-row wa-no-print">
        <h3 className="ui-section-title">Shadow Board and Labels</h3>
        <Button variant="secondary" size="compact" onClick={() => printDocument("shadow-board")}>
          Print Sheet
        </Button>
      </div>

      <div className="ui-form-row wa-no-print">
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
              label: loc.name,
            }))}
          />
        )}
      </div>

      {layout === "shadow" ? (
        <section aria-label="Shadow board checklist">
          <h3 className="ui-section-title">Shadow Board Checklist</h3>
          <div className="ui-form-row">
            <span>{activeLocMeta?.name ?? selectedLoc}</span>
            <span>{boardItems.length} items</span>
          </div>
          <DataTable
            columns={boardColumns}
            rows={boardItems}
            rowKey={(it) => it.id}
            emptyMessage="No items stand at this container."
            ariaLabel="Shadow board checklist"
          />
        </section>
      ) : (
        <section className="ui-print-qr-grid" aria-label="Printable QR label grid">
          {studio.labels.map((lbl) => (
            <article key={`${lbl.kind}-${lbl.id}`} className="ui-print-qr-card">
              <div className="ui-print-qr-box" dangerouslySetInnerHTML={{ __html: lbl.qrSvg }} />
              <div>
                <div className="ui-mono">{lbl.id}</div>
                <div>{lbl.title}</div>
              </div>
            </article>
          ))}
        </section>
      )}
    </section>
  );
}
