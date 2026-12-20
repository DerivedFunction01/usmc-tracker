/** A6: Print-Friendly Shadow Board & Offline SVG QR Sheet (#/print-studio).
 * Pure offline TypeScript SVG QR codes (zero CDN, zero external URLs). */
import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, Printer } from "lucide-react";
import { usePrintStudio, type ViewKey } from "../../../core/ports";
import { PackGateNotice } from "../PackGateNotice";

interface Props {
  onNavigate: (view: ViewKey, param?: string | null) => void;
}

export function PrintStudioView({ onNavigate }: Props) {
  const studio = usePrintStudio();
  const [layout, setLayout] = useState<"shadow" | "qr-grid">("shadow");
  const [selectedLoc, setSelectedLoc] = useState<string>("");

  useEffect(() => {
    if (studio.locations.length === 0) {
      setSelectedLoc("");
      return;
    }
    const stillExists = studio.locations.some((l) => l.id === selectedLoc);
    if (!stillExists) {
      const preferred =
        studio.locations.find((l) => l.id === "LOC-006") ??
        studio.locations.find((l) => l.id === "LOC-MT-001") ??
        studio.locations[0];
      setSelectedLoc(preferred.id);
    }
  }, [studio.locations, selectedLoc]);

  const boardItems = useMemo(
    () => (selectedLoc ? studio.getShadowBoardItems(selectedLoc) : []),
    [studio, selectedLoc]
  );

  if (!studio.ready) {
    return (
      <section className="gc2-card">
        <PackGateNotice surface="Print Studio" />
      </section>
    );
  }

  const activeLocMeta = studio.locations.find((l) => l.id === selectedLoc);

  return (
    <div className="wa-stack wa-print-surface">
      <div className="wa-header-bar wa-no-print">
        <button type="button" className="gc2-btn wa-touch" onClick={() => onNavigate("place")}>
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Place</span>
        </button>
        <div>
          <h1 className="wa-title">Print Studio — QR &amp; Shadow Board</h1>
          <div className="wa-sub">
            Offline SVG QR
          </div>
        </div>
        <button type="button" className="gc2-btn wa-touch wa-btn-active" onClick={() => window.print()}>
          <Printer size={16} aria-hidden="true" />
          <span>Print Sheet</span>
        </button>
      </div>

      <section className="gc2-card wa-no-print wa-toolbar">
        <div className="wa-chip-row" role="tablist" aria-label="Print layout">
          <button
            type="button"
            role="tab"
            aria-selected={layout === "shadow"}
            className={`gc2-btn wa-touch ${layout === "shadow" ? "wa-btn-active" : ""}`}
            onClick={() => setLayout("shadow")}
          >
            Shadow Board Checklist
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={layout === "qr-grid"}
            className={`gc2-btn wa-touch ${layout === "qr-grid" ? "wa-btn-active" : ""}`}
            onClick={() => setLayout("qr-grid")}
          >
            Crate / Bin QR Label Grid
          </button>
        </div>
        {layout === "shadow" ? (
          <label className="wa-loc-picker">
            <span className="wa-sub-label">Container / Bay</span>
            <select
              className="gc2-input"
              aria-label="Select container for shadow board"
              value={selectedLoc}
              onChange={(e) => setSelectedLoc(e.target.value)}
            >
              {studio.locations.map((loc) => (
                <option key={loc.id} value={loc.id}>
                  {loc.id} — {loc.name} ({loc.itemCount} items)
                </option>
              ))}
            </select>
          </label>
        ) : null}
      </section>

      {layout === "shadow" ? (
        <section className="gc2-card wa-print-card" aria-label="Shadow board checklist">
          <header className="wa-audit-head">
            <div>
              <h2 className="wa-audit-h2">
                Shadow Board Checklist — {activeLocMeta?.name ?? selectedLoc} ({selectedLoc})
              </h2>
              <p className="wa-sub">
                {boardItems.length} items · dashed check boxes for laminated wet-erase grease pencil checks
              </p>
            </div>
            <span className="gc2-chip gc2-mono">{studio.populationPrefix}:{selectedLoc}</span>
          </header>
          <table className="wa-table wa-shadow-table">
            <thead>
              <tr>
                <th style={{ width: 44 }}>Chk</th>
                <th style={{ width: 58 }}>QR</th>
                <th>ID</th>
                <th>Nomenclature</th>
                <th>PN / NSN</th>
                <th>Req</th>
              </tr>
            </thead>
            <tbody>
              {boardItems.map((it) => (
                <tr key={it.id} className="wa-no-break">
                  <td><span className="wa-check-box" aria-hidden="true" /></td>
                  <td>
                    <div
                      className="wa-qr-mini"
                      dangerouslySetInnerHTML={{ __html: it.qrSvg }}
                    />
                  </td>
                  <td className="gc2-mono">{it.id}</td>
                  <td>{it.nomenclature}</td>
                  <td className="gc2-mono">
                    {it.partNumber ?? "—"} / {it.nsn ?? "—"}
                  </td>
                  <td className="gc2-mono">{it.qtyRequired ?? "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="wa-sub" style={{ marginTop: 8 }}>
            — = qty omitted in source
          </p>

        </section>
      ) : (
        <section className="wa-qr-grid" aria-label="Printable QR label grid">
          {studio.labels.map((lbl) => (
            <article key={`${lbl.kind}-${lbl.id}`} className="wa-qr-card wa-no-break">
              <div
                className="wa-qr-box"
                dangerouslySetInnerHTML={{ __html: lbl.qrSvg }}
              />
              <div className="wa-qr-meta">
                <div className="gc2-mono wa-qr-id">{lbl.id}</div>
                <div className="wa-qr-title">{lbl.title}</div>
                <div className="wa-qr-sub">{lbl.subtitle ?? "—"}</div>
                <div className="gc2-mono wa-qr-payload">{lbl.payload}</div>
              </div>
            </article>
          ))}
        </section>
      )}
    </div>
  );
}
