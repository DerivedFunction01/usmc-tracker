import { Button, DataTable, type DataTableColumn } from "../../ui";
import {
  useCountSession,
  VARIANCE_REASON_LABELS,
  type CloseAccounting,
  type Row,
  type VarianceReasonCode,
} from "../../core/ports";

  const adjustmentColumns: DataTableColumn<Row>[] = [
    { key: "item", header: "Item", priority: true, cell: (a) => String(a.item_id) },
    { key: "qty", header: "Posted quantity", priority: true, cell: (a) => String(a.recount_qty ?? "") },
    {
      key: "reason",
      header: "Reason",
      cell: (a) =>
        VARIANCE_REASON_LABELS[String(a.reason) as VarianceReasonCode] ?? String(a.reason ?? ""),
    },
    { key: "author", header: "Attested by", cell: (a) => String(a.author ?? "") },
    { key: "on", header: "On", cell: (a) => String(a.adjusted_on ?? "") },
  ];

interface SessionClosingProps {
  cs: ReturnType<typeof useCountSession>;
  summary: CloseAccounting | null;
}

/** A closed session's standing record: the closing accounting
 * with its posted adjustments, and the closing packet (exception
 * report, accounting, disposition certificate). */
export function SessionClosing({ cs, summary }: SessionClosingProps) {
  return (
    <>
      {!cs.sessionOpen && (
        <section aria-label="Closing accounting">
          <h4 className="ui-section-title">Closing accounting</h4>
          {summary && (
            <p className="ui-muted">
              Posted {summary.posted} of {summary.lines} lines, {summary.adjustments.length}{" "}
              adjustment(s), {summary.shortfallsBorn.length} shortfall(s) born,{" "}
              {summary.locationsCorrected.length} location(s) corrected,{" "}
              {summary.provisionalFindings.length} provisional finding(s),{" "}
              {summary.recountLines.length} recount, {summary.skippedLines.length} skipped,{" "}
              {summary.rejectedLines.length} rejected
            </p>
          )}
          <DataTable
            columns={adjustmentColumns}
            rows={cs.adjustments}
            rowKey={(a) => String(a.id)}
            emptyMessage="No adjustments stand on this session."
            ariaLabel="Adjustments posted at close"
          />
        </section>
      )}
      {!cs.sessionOpen && <p className="ui-muted">Adjustments on record: {cs.adjustmentsCount}</p>}
      {!cs.sessionOpen && cs.closePacket && (
        <section aria-label="Session closing packet">
          <div className="ui-form-row">
            <h3 className="ui-section-title">Closing Packet</h3>
            <Button size="compact" variant="primary" onClick={() => window.print()}>
              Print packet
            </Button>
          </div>
          <h4 className="ui-section-title">Exception Report</h4>
          <DataTable
            columns={[
              { key: "item", header: "Item", priority: true, cell: (l) => <span className="ui-mono">{l.itemId}</span> },
              { key: "name", header: "Nomenclature", priority: true, cell: (l) => l.name },
              { key: "kind", header: "Exception", cell: (l) => l.kind },
              { key: "expected", header: "Book", numeric: true, cell: (l) => (l.expectedQty === null ? "" : String(l.expectedQty)) },
              { key: "counted", header: "Counted", numeric: true, cell: (l) => (l.countedQty === null ? "" : String(l.countedQty)) },
            ]}
            rows={[
              ...cs.closePacket.varianceLines.map((l) => ({ ...l, kind: "Variance" })),
              ...cs.closePacket.unexpectedLines.map((l) => ({ ...l, kind: "Unexpected" })),
              ...cs.closePacket.notScannedLines.map((l) => ({ ...l, kind: "Not scanned" })),
            ]}
            rowKey={(l) => `${l.kind}-${l.itemId}`}
            emptyMessage="No exceptions stand on this session."
            ariaLabel="Session exception report"
          />
          <h4 className="ui-section-title">Closing Accounting</h4>
          <DataTable
            columns={[
              { key: "id", header: "Adjustment", priority: true, cell: (a) => <span className="ui-mono">{a.id}</span> },
              { key: "item", header: "Item", priority: true, cell: (a) => <span className="ui-mono">{a.itemId}</span> },
              { key: "qty", header: "Recount", numeric: true, cell: (a) => (a.recountQty === null ? "" : String(a.recountQty)) },
              { key: "reason", header: "Reason", cell: (a) => a.reason },
              { key: "author", header: "Author", cell: (a) => a.author },
            ]}
            rows={cs.closePacket.adjustments}
            rowKey={(a) => a.id}
            emptyMessage="No variance adjustments stand on this session."
            ariaLabel="Session closing accounting"
          />
          <p className="ui-muted">
            {cs.closePacket.accounting.lines} lines, {cs.closePacket.accounting.found} found,{" "}
            {cs.closePacket.accounting.notScanned} not scanned, {cs.closePacket.accounting.unexpected}{" "}
            unexpected, {cs.closePacket.accounting.variances} variances.
          </p>
          <h4 className="ui-section-title">Disposition Certificate</h4>
          <p>
            Session {cs.closePacket.sessionId}, scope {cs.closePacket.scopeRef}, counted by{" "}
            {cs.closePacket.counter}, opened {cs.closePacket.openedOn}, closed{" "}
            {cs.closePacket.closedOn ?? ""} by {cs.closePacket.certificate.closedBy ?? "the closing act"}.{" "}
            {cs.closePacket.certificate.attestation}
          </p>
        </section>
      )}
    </>
  );
}
