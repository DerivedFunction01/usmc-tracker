/** A2: 60-Second FSMAO / CGRI Inspector Export Packet (#/audit).
 * Purely offline read-only brief with forced light-paper @media print styles.
 * T10 density cure: Unified UI Kit primitives + compact tables + PaginationBar on broken log. */
import { ArrowLeft, Printer } from "lucide-react";
import { useFsmaoPacket, type ViewKey } from "../../../core/ports";
import { Badge, Button, EmptyStrip, Icon, PaginationBar, usePagination, SectionHeader, KeyValueTable, DataTable } from "../../../ui";

interface Props {
  onNavigate: (view: ViewKey, param?: string | null) => void;
}

const SHORTFALL_CLASS_LABELS: Record<string, string> = {
  nominal: "Nominal",
  missing_status: "Missing Status",
  awaiting_order: "Awaiting Order",
  count_vs_design: "Count vs Design",
  shipped_zero: "Shipped Zero",
};

const formatShortfallClass = (cls: string): string =>
  SHORTFALL_CLASS_LABELS[cls] ?? cls.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

export function AuditPacketView({ onNavigate }: Props) {
  const { ready, packet: data } = useFsmaoPacket();
  const damagedPager = usePagination(data?.damagedItems ?? [], { initialPageSize: 8, pageSizes: [8, 12, 25] });

  if (!ready || !data) {
    return (
      <section className="gc2-card">
        <EmptyStrip message="Import a records pack to generate the FSMAO / CGRI Inspector Packet." />
      </section>
    );
  }

  return (
    <div className="wa-stack wa-print-surface wa-density-compact">
      <div className="wa-header-bar wa-no-print">
        <Button size="compact" onClick={() => onNavigate("home")}>
          <Icon as={ArrowLeft} size={14} />
          <span>Home</span>
        </Button>
        <div>
          <h1 className="wa-title">FSMAO / CGRI Inspector Packet</h1>
          <div className="wa-sub">Print-ready brief</div>
        </div>
        <Button variant="primary" size="compact" onClick={() => window.print()}>
          <Icon as={Printer} size={14} />
          <span>Print / Save PDF</span>
        </Button>
      </div>

      <article className="gc2-card wa-audit-sheet wa-compact-card">
        <SectionHeader className="wa-audit-head">
          <div>
            <h2 className="wa-audit-h2">{data.populationLabel} - Inspection Brief</h2>
            <p className="wa-sub">Generated: {data.generatedAtIso}. Storage: Local browser (offline).</p>
          </div>
          <Badge tone={data.shortfallCount === 0 ? "ok" : "warn"} mono>
            {data.shortfallCount === 0 ? "NOMINAL (0 SHORTFALLS)" : `${data.shortfallCount} OPEN SHORTFALLS`}
          </Badge>
        </SectionHeader>

        <section className="wa-audit-block">
          <h3>1. Pack Integrity &amp; SHA-256 Lineage</h3>
          <KeyValueTable className="wa-table wa-table-compact" compact>
              <tr><th scope="row">Population</th><td>{data.populationLabel}</td></tr>
              <tr><th scope="row">Active Pack SHA-256</th><td className="gc2-mono wa-break">{data.packSha256}</td></tr>
              <tr><th scope="row">NAVSUP P-485 Closed Sessions</th><td className="gc2-mono">{data.closedSessionsCount}</td></tr>
              <tr><th scope="row">Lineage Validated</th><td>{data.latestP485LineageOk ? "Yes (manifest lineage chain intact)" : "No"}</td></tr>
              <tr><th scope="row">Total Tracked Items</th><td className="gc2-mono">{data.totalItems.toLocaleString()}</td></tr>
              <tr><th scope="row">Unlocated Overflow Tray</th><td className="gc2-mono">{data.unlocatedTotal.toLocaleString()} ({data.triagedCount} triaged in inbox)</td></tr>
              <tr><th scope="row">Active Tool Loaners</th><td className="gc2-mono">{data.activeLoanersCount}</td></tr>
            </KeyValueTable>
        </section>

        <section className="wa-audit-block">
          <h3>2. Open Shortfall Classes ({data.shortfallCount})</h3>
          {data.shortfallsByClass.length === 0 ? (
            <EmptyStrip message={`Zero open shortfalls recorded in ${data.populationLabel}.`} />
          ) : (
            <DataTable className="wa-table wa-table-compact" scroll={false} compact>
              <thead>
                <tr><th>Shortfall Class</th><th>Computed</th><th>Imported</th></tr>
              </thead>
              <tbody>
                {data.shortfallsByClass.map((row) => (
                  <tr key={row.className}>
                    <td>{formatShortfallClass(row.className)}</td>
                    <td className="gc2-mono">{row.computed}</td>
                    <td className="gc2-mono">{row.imported}</td>
                  </tr>
                ))}
              </tbody>
            </DataTable>
          )}
        </section>

        <section className="wa-audit-block">
          <h3>3. KSD Gaps</h3>
          <KeyValueTable className="wa-table wa-table-compact" compact>
              <tr><th scope="row">Items missing NSN</th><td className="gc2-mono">{data.ksdGaps.missingNsnCount.toLocaleString()}</td></tr>
              <tr><th scope="row">Items missing Part Number</th><td className="gc2-mono">{data.ksdGaps.missingPartNumberCount.toLocaleString()}</td></tr>
              <tr><th scope="row">Unanchored Raster Plates (0 callouts)</th><td className="gc2-mono">{data.ksdGaps.unanchoredPlatesCount}</td></tr>
            </KeyValueTable>
        </section>

        <section className="wa-audit-block">
          <h3>4. DAMAGED / Unserviceable &amp; Broken Log ({data.damagedItems.length})</h3>
          {data.damagedItems.length === 0 ? (
            <EmptyStrip message="No items currently flagged D / F / H or broken in custody log." />
          ) : (
            <>
              <div className="table-scroll">
                <DataTable className="wa-table wa-table-compact" scroll={false} compact>
                  <thead>
                    <tr><th>Item ID</th><th>Nomenclature</th><th>Inspection Note</th></tr>
                  </thead>
                  <tbody>
                    {damagedPager.pageItems.map((d) => (
                      <tr key={d.itemId}>
                        <td className="gc2-mono">{d.itemId}</td>
                        <td>{d.nomenclature}</td>
                        <td>{d.conditionNote ?? "-"}</td>
                      </tr>
                    ))}
                  </tbody>
                </DataTable>
              </div>
              <PaginationBar
                page={damagedPager.page}
                totalPages={damagedPager.totalPages}
                totalItems={damagedPager.totalItems}
                pageSize={damagedPager.pageSize}
                pageSizes={damagedPager.pageSizes}
                onPageChange={damagedPager.setPage}
                onPageSizeChange={damagedPager.setPageSize}
                label="Damaged items log pagination"
              />
            </>
          )}
        </section>
      </article>
    </div>
  );
}
