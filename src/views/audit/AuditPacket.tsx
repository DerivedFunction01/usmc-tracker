import {
  Badge,
  Button,
  DataTable,
  EmptyStrip,
  KeyValueTable,
  type DataTableColumn,
} from "../../ui";
import { useFsmaoPacket, useProgrammeExposure, type ViewKey } from "../../core/ports";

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

interface DamagedRow {
  itemId: string;
  nomenclature: string;
  conditionNote: string | null;
}

/** Audit Packet: the FSMAO / CGRI brief as served sections over the
 * packet record, with the print act on the surface. */
export function AuditPacket({ onNavigate }: Props) {
  const { ready, packet: data } = useFsmaoPacket();
  const exposure = useProgrammeExposure();

  if (!ready || !data) {
    return (
      <div className="ui-view">
        <h2 className="ui-view-title">FSMAO / CGRI Inspector Packet</h2>
        <EmptyStrip message="Import a records pack to generate the FSMAO / CGRI Inspector Packet." />
      </div>
    );
  }

  const shortfallColumns: DataTableColumn<{ className: string; computed: number; imported: number }>[] = [
    { key: "class", header: "Shortfall Class", priority: true, cell: (r) => formatShortfallClass(r.className) },
    { key: "computed", header: "Computed", numeric: true, priority: true, cell: (r) => String(r.computed) },
    { key: "imported", header: "Imported", numeric: true, cell: (r) => String(r.imported) },
  ];
  const damagedColumns: DataTableColumn<DamagedRow>[] = [
    { key: "id", header: "Item ID", priority: true, cell: (d) => <span className="ui-mono">{d.itemId}</span> },
    { key: "name", header: "Nomenclature", priority: true, cell: (d) => d.nomenclature },
    { key: "note", header: "Inspection Note", cell: (d) => d.conditionNote ?? "-" },
  ];

  return (
    <div className="ui-view">
      <div className="ui-form-row">
        <Button size="compact" variant="ghost" onClick={() => onNavigate("home")}>
          Home
        </Button>
        <div className="ui-view-head">
          <h2 className="ui-view-title">FSMAO / CGRI Inspector Packet</h2>
          <span className="ui-view-sub">Print-ready brief</span>
        </div>
        <Button variant="primary" size="compact" onClick={() => window.print()}>
          Print / Save PDF
        </Button>
      </div>

      <div className="ui-form-row">
        <h3 className="ui-section-title">{data.populationLabel} - Inspection Brief</h3>
        <Badge tone={data.shortfallCount === 0 ? "ok" : "warn"} mono>
          {data.shortfallCount === 0 ? "NOMINAL (0 SHORTFALLS)" : `${data.shortfallCount} OPEN SHORTFALLS`}
        </Badge>
        <span className="ui-muted">Generated: {data.generatedAtIso}. Storage: Local browser (offline).</span>
      </div>

      <section aria-label="Pack integrity">
        <h3 className="ui-section-title">1. Pack Integrity</h3>
        <KeyValueTable
          rows={[
            { label: "Population", value: data.populationLabel },
            { label: "Pack ID", value: <span className="ui-mono">{data.packSha256.slice(0, 12)}</span> },
            { label: "NAVSUP P-485 Closed Sessions", value: String(data.closedSessionsCount) },
            {
              label: "Lineage Validated",
              value: data.latestP485LineageOk ? "Yes (manifest lineage chain intact)" : "No",
            },
            { label: "Total Tracked Items", value: data.totalItems.toLocaleString() },
            {
              label: "Unlocated Overflow Tray",
              value: `${data.unlocatedTotal.toLocaleString()} (${data.triagedCount} triaged in inbox)`,
            },
            { label: "Active Tool Loaners", value: String(data.activeLoanersCount) },
          ]}
        />
      </section>

      <section aria-label="Open shortfall classes">
        <h3 className="ui-section-title">2. Open Shortfall Classes ({data.shortfallCount})</h3>
        {data.shortfallsByClass.length === 0 ? (
          <EmptyStrip message={`Zero open shortfalls recorded in ${data.populationLabel}.`} />
        ) : (
          <DataTable
            columns={shortfallColumns}
            rows={data.shortfallsByClass}
            rowKey={(r) => r.className}
            ariaLabel="Shortfalls by class"
          />
        )}
      </section>

      <section aria-label="KSD gaps">
        <h3 className="ui-section-title">3. KSD Gaps</h3>
        <KeyValueTable
          rows={[
            { label: "Items missing NSN", value: data.ksdGaps.missingNsnCount.toLocaleString() },
            { label: "Items missing Part Number", value: data.ksdGaps.missingPartNumberCount.toLocaleString() },
            { label: "Unanchored Raster Plates (0 callouts)", value: String(data.ksdGaps.unanchoredPlatesCount) },
          ]}
        />
      </section>

      {exposure && (
        <section aria-label="Programme linkage">
          <h3 className="ui-section-title">4. Programme Linkage</h3>
          <KeyValueTable
            rows={[
              {
                label: "Linkage",
                value: exposure.linkageStatus === "linked" ? "Linked by served programme" : "Unlinked register weight",
              },
              { label: "Basis", value: exposure.disclosure },
              ...exposure.programmes.map((p) => ({
                label: p.programmeId,
                value: `${p.itemCount.toLocaleString()} items`,
              })),
              { label: "Unlinked items", value: exposure.unlinkedCount.toLocaleString() },
            ]}
          />
        </section>
      )}

      <section aria-label="Damaged log">
        <h3 className="ui-section-title">
          5. DAMAGED / Unserviceable and Broken Log ({data.damagedItems.length})
        </h3>
        <DataTable
          columns={damagedColumns}
          rows={data.damagedItems}
          rowKey={(d) => d.itemId}
          emptyMessage="No items currently flagged D / F / H or broken in custody log."
          ariaLabel="Damaged items log"
        />
      </section>
    </div>
  );
}
