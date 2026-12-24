import { useState } from "react";
import {
  Button,
  DataTable,
  EmptyStrip,
  Field,
  Input,
  SectionTabs,
  Select,
  StatusBanner,
  type DataTableColumn,
} from "../../ui";
import { useCountSession, type CloseSummary, type Row } from "../../core/ports";

interface Props {
  operator: string;
  selectedSessionId: string | null;
  onSelectSession: (id: string | null) => void;
}

type SessionsTab = "count" | "sessions" | "receipts";

/** Sessions: the SectionTabs count workspace. The count tab renders
 * the session's lines as the kit session grid with staged close; the
 * sessions tab is the record of sessions with the open form; receipts
 * post against requisitions. */
export function Sessions({ operator, selectedSessionId, onSelectSession }: Props) {
  const [tab, setTab] = useState<SessionsTab>("count");
  const [scopeKind, setScopeKind] = useState<"location" | "kit">("location");
  const [scopeId, setScopeId] = useState("");
  const [mode, setMode] = useState("sighted");
  const [reason, setReason] = useState("");
  const [summary, setSummary] = useState<CloseSummary | null>(null);
  const [receiptReq, setReceiptReq] = useState("");
  const [receiptQty, setReceiptQty] = useState("");
  const [unexpectedItem, setUnexpectedItem] = useState("");
  const [unexpectedQty, setUnexpectedQty] = useState("");
  const [note, setNote] = useState("");

  const cs = useCountSession(selectedSessionId);
  if (!cs.ready) return <p>Import a records pack to open sessions.</p>;

  const open = () => {
    if (!scopeId) {
      setNote("Choose a scope first");
      return;
    }
    const id = cs.openSession(
      scopeKind === "location" ? { locationId: scopeId } : { kitId: scopeId },
      operator || "operator",
      mode,
    );
    setSummary(null);
    setNote(`Session ${id} opened`);
    onSelectSession(id);
    setTab("count");
  };

  const sessionColumns: DataTableColumn<Row>[] = [
    { key: "id", header: "Session", priority: true, cell: (s) => String(s.id) },
    { key: "state", header: "State", priority: true, cell: (s) => String(s.state) },
    { key: "scope", header: "Scope", cell: (s) => String(s.scope_ref ?? "") },
    { key: "opened", header: "Opened", cell: (s) => String(s.opened_on ?? "") },
    {
      key: "closed",
      header: "Closed",
      cell: (s) => (s.closed_on ? String(s.closed_on) : "Open"),
    },
  ];

  return (
    <div className="ui-view">
      <div className="ui-view-head">
        <h2 className="ui-view-title">Sessions</h2>
        <span className="ui-view-sub">{cs.sessions.length} on record</span>
      </div>
      {note && <StatusBanner tone="neutral">{note}</StatusBanner>}
      <SectionTabs
        ariaLabel="Sessions workspace"
        tabs={[
          { id: "count", label: "Count" },
          { id: "sessions", label: "Sessions" },
          { id: "receipts", label: "Receipts" },
        ]}
        activeId={tab}
        onSelect={(id) => setTab(id as SessionsTab)}
      />

      {tab === "sessions" && (
        <>
          <section aria-label="Open a count session">
            <h3 className="ui-section-title">Open a count session</h3>
            <div className="ui-form-row">
              <Field label="Scope kind">
                <Select
                  label="Session scope kind"
                  value={scopeKind}
                  onChange={(val) => setScopeKind(val as "location" | "kit")}
                  options={[
                    { value: "location", label: "Location scope" },
                    { value: "kit", label: "Kit scope" },
                  ]}
                />
              </Field>
              <Field label="Scope">
                <Select
                  label="Session scope target"
                  value={scopeId}
                  onChange={(val) => setScopeId(val)}
                  options={[
                    { value: "", label: "Choose scope" },
                    ...(scopeKind === "location" ? cs.locations : cs.kits).map((r) => ({
                      value: String(r.id),
                      label:
                        scopeKind === "location"
                          ? `${String(r.name)} (${String(r.id)})`
                          : String(r.id),
                    })),
                  ]}
                />
              </Field>
              <Field label="Mode">
                <Select
                  label="Session count mode"
                  value={mode}
                  onChange={(val) => setMode(val)}
                  options={[
                    { value: "sighted", label: "Sighted" },
                    { value: "blind", label: "Blind (expected quantities hidden)" },
                  ]}
                />
              </Field>
              <Button variant="primary" onClick={open}>
                Open session
              </Button>
            </div>
          </section>
          <DataTable
            columns={sessionColumns}
            rows={cs.sessions}
            rowKey={(s) => String(s.id)}
            selectedKey={selectedSessionId}
            onSelect={(s) => {
              onSelectSession(String(s.id));
              setSummary(null);
              setTab("count");
            }}
            emptyMessage="No sessions stand on record."
            ariaLabel="Sessions on record"
          />
        </>
      )}

      {tab === "receipts" && (
        <section aria-label="Record a receipt">
          <h3 className="ui-section-title">Record a receipt</h3>
          {cs.requisitions.length ? (
            <div className="ui-form-row">
              <Field label="Requisition">
                <Select
                  label="Choose requisition"
                  value={receiptReq}
                  onChange={(val) => setReceiptReq(val)}
                  options={[
                    { value: "", label: "Choose requisition" },
                    ...cs.requisitions.map((r) => ({ value: String(r.id), label: String(r.id) })),
                  ]}
                />
              </Field>
              <Field label="Quantity received">
                <Input
                  value={receiptQty}
                  onChange={(e) => setReceiptQty(e.target.value)}
                  inputMode="numeric"
                />
              </Field>
              <Button
                variant="primary"
                onClick={() => {
                  if (!receiptReq || !(Number(receiptQty) > 0)) {
                    setNote("A receipt names its requisition and a quantity");
                    return;
                  }
                  const id = cs.recordReceipt(receiptReq, Number(receiptQty), operator || "operator", null);
                  setNote(`Receipt ${id} recorded`);
                }}
              >
                Record receipt
              </Button>
            </div>
          ) : (
            <EmptyStrip message="No requisitions stand in this population; there is nothing to receive against." />
          )}
        </section>
      )}

      {tab === "count" && (
        <>
          {!cs.session && (
            <EmptyStrip message="No session selected. Open one from the Sessions tab." />
          )}
          {cs.session && (
            <section aria-label={`Session ${String(cs.session.id)}`}>
              <h3 className="ui-section-title">
                Session {String(cs.session.id)}: {String(cs.session.state)}
              </h3>
              <div className="ui-session-grid" role="list" aria-label="Count lines">
                {cs.lines.map((line) => (
                  <div key={String(line.item_id)} role="listitem" className="ui-session-cell">
                    <span>
                      {String(line.position)}. {String(line.canonical_name || line.name_as_written)}
                    </span>
                    {cs.session?.mode !== "blind" && (
                      <span className="ui-session-cell-state">
                        Expected {line.expected_qty === null ? "not stated" : String(line.expected_qty)}
                      </span>
                    )}
                    {cs.sessionOpen ? (
                      <Input
                        aria-label={`Counted quantity for ${String(line.item_id)}`}
                        defaultValue={line.counted_qty === null ? "" : String(line.counted_qty)}
                        size={6}
                        onBlur={(e) => {
                          const v = e.target.value.trim();
                          cs.setLine(
                            String(cs.session!.id),
                            String(line.item_id),
                            v === "" ? null : Number(v),
                            v === "" ? "not_scanned" : "found",
                          );
                        }}
                      />
                    ) : (
                      <span className="ui-tnum">{String(line.counted_qty ?? "")}</span>
                    )}
                    <span className="ui-session-cell-state">{String(line.scan_state)}</span>
                  </div>
                ))}
              </div>
              {cs.sessionOpen && (
                <div className="ui-form-row">
                  <Field label="Item found but not listed">
                    <Input
                      value={unexpectedItem}
                      onChange={(e) => setUnexpectedItem(e.target.value)}
                      placeholder="Item ID"
                    />
                  </Field>
                  <Field label="Quantity">
                    <Input
                      value={unexpectedQty}
                      onChange={(e) => setUnexpectedQty(e.target.value)}
                      size={6}
                    />
                  </Field>
                  <Button
                    onClick={() => {
                      if (!unexpectedItem.trim() || !(Number(unexpectedQty) > 0)) {
                        setNote("An unexpected line names the item and its quantity");
                        return;
                      }
                      try {
                        cs.addUnexpected(String(cs.session!.id), unexpectedItem.trim(), Number(unexpectedQty));
                        setUnexpectedItem("");
                        setUnexpectedQty("");
                        setNote("Unexpected line added");
                      } catch {
                        setNote("That item is already a line of this session, or is not in the register");
                      }
                    }}
                  >
                    Add unexpected line
                  </Button>
                </div>
              )}
              {cs.sessionOpen && (
                <div className="ui-form-row">
                  <Field label="Reason recorded for every variance">
                    <Input value={reason} onChange={(e) => setReason(e.target.value)} />
                  </Field>
                  <Button
                    variant="primary"
                    armable
                    armLabel="Close session?"
                    onClick={() => {
                      const result = cs.closeSession(String(cs.session!.id), operator || "operator", reason);
                      setSummary(result);
                      setNote("");
                    }}
                  >
                    Close session
                  </Button>
                </div>
              )}
              {summary && (
                <StatusBanner tone="ok">
                  {`Close posted: ${summary.lines} lines, ${summary.found} found, ${summary.notScanned} not scanned (read as missing at close), ${summary.unexpected} unexpected, ${summary.variances} variance adjustment(s) recorded. Export the records pack to move this session out.`}
                </StatusBanner>
              )}
              {!cs.sessionOpen && <p className="ui-muted">Adjustments on record: {cs.adjustmentsCount}</p>}
            </section>
          )}
        </>
      )}
    </div>
  );
}
