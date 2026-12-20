/** A2: 60-Second FSMAO / CGRI Inspector Export Packet (#/audit).
 * Purely offline read-only brief with forced light-paper @media print styles. */
import { ArrowLeft, Printer } from "lucide-react";
import { useFsmaoPacket, type ViewKey } from "../../../core/ports";
import { PackGateNotice } from "../PackGateNotice";

interface Props {
  onNavigate: (view: ViewKey, param?: string | null) => void;
}

export function AuditPacketView({ onNavigate }: Props) {
  const { ready, packet: data } = useFsmaoPacket();

  if (!ready || !data) {
    return (
      <section className="gc2-card">
        <PackGateNotice surface="the FSMAO / CGRI Inspector Packet" action="generate" />
      </section>
    );
  }

  return (
    <div className="wa-stack wa-print-surface">
      <div className="wa-header-bar wa-no-print">
        <button type="button" className="gc2-btn wa-touch" onClick={() => onNavigate("home")}>
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Home</span>
        </button>
        <div>
          <h1 className="wa-title">FSMAO / CGRI Inspector Packet</h1>
          <div className="wa-sub">
            Print-ready brief
          </div>
        </div>
        <button type="button" className="gc2-btn wa-touch wa-btn-active" onClick={() => window.print()}>
          <Printer size={16} aria-hidden="true" />
          <span>Print / Save PDF</span>
        </button>
      </div>

      <article className="gc2-card wa-audit-sheet">
        <header className="wa-audit-head">
          <div>
            <h2 className="wa-audit-h2">USMC EAF — {data.populationLabel} Inspection Brief</h2>
            <p className="wa-sub">Generated: {data.generatedAtIso} · Backend: {data.workingStateBackend}</p>
          </div>
          <div className="gc2-chip gc2-mono">
            {data.shortfallCount === 0 ? "NOMINAL (0 SHORTFALLS)" : `${data.shortfallCount} OPEN SHORTFALLS`}
          </div>
        </header>

        <section className="wa-audit-block">
          <h3>1. Pack Integrity & SHA-256 Lineage</h3>
          <table className="wa-table">
            <tbody>
              <tr><th>Population</th><td>{data.populationLabel}</td></tr>
              <tr><th>Active Pack SHA-256</th><td className="gc2-mono wa-break">{data.packSha256}</td></tr>
              <tr><th>NAVSUP P-485 Closed Sessions</th><td className="gc2-mono">{data.closedSessionsCount}</td></tr>
              <tr><th>Lineage Validated</th><td>{data.latestP485LineageOk ? "Yes (manifest lineage chain intact)" : "No"}</td></tr>
              <tr><th>Total Tracked Items</th><td className="gc2-mono">{data.totalItems.toLocaleString()}</td></tr>
              <tr><th>Unlocated Overflow Tray</th><td className="gc2-mono">{data.unlocatedTotal.toLocaleString()} ({data.triagedCount} triaged in inbox)</td></tr>
              <tr><th>Active Tool Loaners</th><td className="gc2-mono">{data.activeLoanersCount}</td></tr>
            </tbody>
          </table>
        </section>

        <section className="wa-audit-block">
          <h3>2. Open Shortfall Classes ({data.shortfallCount})</h3>
          {data.shortfallsByClass.length === 0 ? (
            <p className="wa-sub">Zero open shortfalls recorded in {data.populationLabel}.</p>
          ) : (
            <table className="wa-table">
              <thead>
                <tr><th>Shortfall Class</th><th>Computed</th><th>Imported</th></tr>
              </thead>
              <tbody>
                {data.shortfallsByClass.map((row) => (
                  <tr key={row.className}>
                    <td className="gc2-mono">{row.className}</td>
                    <td className="gc2-mono">{row.computed}</td>
                    <td className="gc2-mono">{row.imported}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>

        <section className="wa-audit-block">
          <h3>3. KSD Gaps</h3>
          <table className="wa-table">
            <tbody>
              <tr><th>Items missing NSN</th><td className="gc2-mono">{data.ksdGaps.missingNsnCount.toLocaleString()}</td></tr>
              <tr><th>Items missing Part Number</th><td className="gc2-mono">{data.ksdGaps.missingPartNumberCount.toLocaleString()}</td></tr>
              <tr><th>Unanchored Raster Plates (0 callouts)</th><td className="gc2-mono">{data.ksdGaps.unanchoredPlatesCount}</td></tr>
            </tbody>
          </table>
        </section>

        <section className="wa-audit-block">
          <h3>4. DAMAGED / Unserviceable &amp; Broken Log ({data.damagedItems.length})</h3>
          {data.damagedItems.length === 0 ? (
            <p className="wa-sub">No items currently flagged D / F / H or broken in custody log.</p>
          ) : (
            <table className="wa-table">
              <thead>
                <tr><th>Item ID</th><th>Nomenclature</th><th>Inspection Note</th></tr>
              </thead>
              <tbody>
                {data.damagedItems.map((d) => (
                  <tr key={d.itemId}>
                    <td className="gc2-mono">{d.itemId}</td>
                    <td>{d.nomenclature}</td>
                    <td>{d.conditionNote ?? "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>
      </article>
    </div>
  );
}
