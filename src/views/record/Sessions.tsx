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
import {
  useCountSession,
  VARIANCE_REASON_CODES,
  VARIANCE_REASON_LABELS,
  type CloseAccounting,
  type Row,
  type VarianceReasonCode,
} from "../../core/ports";
import { REQUISITION_STATE_LABELS } from "../../core/ports/facades/labels";
import { DowntimePanel } from "./DowntimePanel";
import { CountWorkspace, itemLabel } from "./CountWorkspace";
import { SessionClosing } from "./SessionClosing";

interface Props {
  operator: string;
  selectedSessionId: string | null;
  onSelectSession: (id: string | null) => void;
  /** Standing form: the destination's head carries the frame;
   * the workspace's own title line does not render. */
  bare?: boolean;
}

type SessionsTab = "count" | "sessions" | "receipts" | "downtime";
type ScopeKind = "location" | "kit" | "item";


/** Sessions: the count workspace. The count tab is the directed
 * queue of C9: one line at a time in walk order, scan-first capture
 * with the confirm sheet, the variance machine's states served as
 * labels, review by a second role, and close as the posting moment
 * with its closing accounting. */
export function Sessions({ operator, selectedSessionId, onSelectSession, bare }: Props) {
  const [tab, setTab] = useState<SessionsTab>("count");
  const [scopeKind, setScopeKind] = useState<ScopeKind>("location");
  const [scopeId, setScopeId] = useState("");
  const [mode, setMode] = useState("");
  const [summary, setSummary] = useState<CloseAccounting | null>(null);
  const [receiptReq, setReceiptReq] = useState("");
  const [receiptQty, setReceiptQty] = useState("");
  const [note, setNote] = useState("");
  const [currentItemId, setCurrentItemId] = useState<string | null>(null);
  const [closeReasons, setCloseReasons] = useState<Record<string, VarianceReasonCode>>({});

  const cs = useCountSession(selectedSessionId);
  if (!cs.ready) return <EmptyStrip message="Import a records pack to open Sessions." />;

  const effectiveMode = mode || (cs.policy.blindDefault ? "blind" : "sighted");
  const blind = cs.session ? String(cs.session.mode) === "blind" : effectiveMode === "blind";
  const sessionId = cs.session ? String(cs.session.id) : null;
  const counter = cs.session ? String(cs.session.counter ?? "") : "";

  const lines = cs.lines;
  const standingOf = (itemId: string) => cs.lineStates.get(itemId);
  const doneCount = lines.filter(
    (l) => (standingOf(String(l.item_id))?.state ?? "uncounted") !== "uncounted"
  ).length;
  const varianceLines = lines.filter((l) => {
    const st = standingOf(String(l.item_id))?.state;
    if (st === "not_found") return true;
    if (st !== "approved" && st !== "auto_approved") return false;
    return l.counted_qty !== null && l.expected_qty !== null && l.counted_qty !== l.expected_qty;
  });




  const open = () => {
    if (!scopeId) {
      setNote("Choose a scope first");
      return;
    }
    const scope =
      scopeKind === "location"
        ? { locationId: scopeId }
        : scopeKind === "kit"
          ? { kitId: scopeId }
          : { itemId: scopeId };
    const id = cs.openSession(scope, operator || "operator", effectiveMode);
    setSummary(null);
    setCurrentItemId(null);
    setNote(`Session ${id} opened`);
    onSelectSession(id);
    setTab("count");
  };

  const openScope = (kind: ScopeKind, id: string) => {
    const scope = kind === "location" ? { locationId: id } : kind === "kit" ? { kitId: id } : { itemId: id };
    const sid = cs.openSession(scope, operator || "operator", effectiveMode);
    setSummary(null);
    setCurrentItemId(null);
    onSelectSession(sid);
    setTab("count");
  };

  const sessionColumns: DataTableColumn<Row>[] = [
    { key: "id", header: "Session", priority: true, cell: (s) => String(s.id) },
    { key: "state", header: "State", priority: true, cell: (s) => String(s.state_label ?? s.state) },
    { key: "scope", header: "Scope", cell: (s) => String(s.scope_label ?? s.scope_ref ?? "") },
    { key: "mode", header: "Mode", cell: (s) => (String(s.mode) === "blind" ? "Blind" : "Sighted") },
    { key: "counter", header: "Counter", cell: (s) => String(s.counter ?? "") },
    { key: "opened", header: "Opened", cell: (s) => String(s.opened_on ?? "") },
    {
      key: "closed",
      header: "Closed",
      cell: (s) => (s.closed_on ? String(s.closed_on) : "Open"),
    },
  ];


  const scopeOptions =
    scopeKind === "location"
      ? cs.locations.map((r) => ({ value: String(r.id), label: String(r.name ?? r.id) }))
      : scopeKind === "kit"
        ? cs.kits.map((r) => ({ value: String(r.id), label: String(r.name ?? r.id) }))
        : cs.items.map((r) => ({ value: String(r.id), label: itemLabel(r) }));

  return (
    <div className="ui-view">
      <div className="ui-view-head">
        {!bare && <h2 className="ui-view-title">Sessions</h2>}
        {tab === "sessions" && (
          <span className="ui-view-sub">{cs.sessions.length} on record</span>
        )}
      </div>
      {note && <StatusBanner tone="neutral">{note}</StatusBanner>}
      <SectionTabs
        ariaLabel="Sessions workspace"
        tabs={[
          { id: "count", label: "Count" },
          { id: "sessions", label: "Sessions" },
          { id: "receipts", label: "Receipts" },
          { id: "downtime", label: "Downtime" },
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
                  onChange={(val) => {
                    setScopeKind(val as ScopeKind);
                    setScopeId("");
                  }}
                  options={[
                    { value: "location", label: "Location scope" },
                    { value: "kit", label: "Kit scope" },
                    { value: "item", label: "Single item scope" },
                  ]}
                />
              </Field>
              <Field label="Scope">
                <Select
                  label="Session scope target"
                  value={scopeId}
                  onChange={(val) => setScopeId(val)}
                  options={[{ value: "", label: "Choose scope" }, ...scopeOptions]}
                />
              </Field>
              <Field label="Mode">
                <Select
                  label="Session count mode"
                  value={effectiveMode}
                  onChange={(val) => setMode(val)}
                  options={[
                    { value: "blind", label: "Blind (expected quantities hidden)" },
                    { value: "sighted", label: "Sighted" },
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
              setCurrentItemId(null);
              setTab("count");
            }}
            emptyMessage="No sessions stand on record."
            ariaLabel="Sessions on record"
          />
          <section aria-label="Cycle programme">
            <h3 className="ui-section-title">Cycle programme</h3>
            <p className="ui-muted">
              Blind by default: {cs.policy.blindDefault ? "yes" : "no"}. Tolerance: the larger of{" "}
              {cs.policy.toleranceAbsFloor} or {cs.policy.tolerancePct} percent of the expected
              quantity auto-approves. Cadence in days:{" "}
              {Object.entries(cs.policy.cadenceDays)
                .map(([k, v]) => `${k} ${v}`)
                .join(", ")}
              .
            </p>
            <div className="ui-session-grid" role="list" aria-label="Scopes due under the programme">
              {cs.cycleProgramme
                .filter((s) => s.due)
                .map((s) => (
                  <div key={s.scopeRef} role="listitem" className="ui-session-cell">
                    <span>{s.label}</span>
                    <span className="ui-session-cell-state">
                      Class {s.className}, every {s.cadenceDays} days, last counted{" "}
                      {s.lastCountedOn ?? "never"}
                    </span>
                    <Button onClick={() => openScope(s.scopeKind, s.scopeId)}>Count</Button>
                  </div>
                ))}
            </div>
            {cs.cycleProgramme.every((s) => !s.due) && (
              <EmptyStrip message="No scope stands due under the programme." />
            )}
          </section>
        </>
      )}

      {tab === "downtime" && <DowntimePanel operator={operator} />}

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
                    ...cs.requisitions.map((r) => ({
                      value: String(r.id),
                      label: REQUISITION_STATE_LABELS[String(r.state ?? "")] ?? "Requisition",
                    })),
                  ]}
                />
                {receiptReq &&
                  (() => {
                    const req = cs.requisitions.find((r) => String(r.id) === receiptReq);
                    return req ? (
                      <span className="ui-form-row">
                        <code>{String(req.id)}</code>
                        <span>
                          {REQUISITION_STATE_LABELS[String(req.state ?? "")] ?? String(req.state ?? "")}
                        </span>
                      </span>
                    ) : null;
                  })()}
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
          {cs.session && sessionId && (
            <section aria-label={`Session ${sessionId}`}>
              <h3 className="ui-section-title">
                Session {sessionId}: {String(cs.session.state_label ?? cs.session.state)}
              </h3>
              <p className="ui-muted">
                {String(cs.session.scope_label ?? cs.session.scope_ref ?? "")}, {" "}
                {blind ? "Blind" : "Sighted"}, Counter {counter}, {doneCount} of {lines.length}{" "}
                lines acted
              </p>

              <CountWorkspace
                cs={cs}
                sessionId={sessionId}
                blind={blind}
                operator={operator}
                currentItemId={currentItemId}
                setCurrentItemId={setCurrentItemId}
                setNote={setNote}
              />

              <div className="ui-session-grid" role="list" aria-label="Count lines">
                {lines.map((line) => {
                  const st = standingOf(String(line.item_id));
                  return (
                    <div key={String(line.item_id)} role="listitem" className="ui-session-cell">
                      <span>
                        {String(line.position)}. {itemLabel(line)}
                      </span>
                      {!blind && (
                        <span className="ui-session-cell-state">
                          Expected {line.expected_qty === null ? "not stated" : String(line.expected_qty)}
                        </span>
                      )}
                      <span className="ui-session-cell-state">
                        {st?.stateLabel ?? "Uncounted"}
                        {st?.countedQty != null ? `, Counted ${String(st.countedQty)}` : ""}
                      </span>
                      {cs.sessionOpen && (
                        <Button onClick={() => setCurrentItemId(String(line.item_id))}>
                          Work this line
                        </Button>
                      )}
                    </div>
                  );
                })}
              </div>

              {cs.sessionOpen && (
                <section aria-label="Close the session">
                  <h4 className="ui-section-title">Close and post</h4>
                  {varianceLines.map((line) => (
                    <div key={String(line.item_id)} className="ui-form-row">
                      <span>
                        {itemLabel(line)}: expected{" "}
                        {line.expected_qty === null ? "not stated" : String(line.expected_qty)},
                        counted {String(line.counted_qty ?? "")}
                      </span>
                      <Field label="Variance reason">
                        <Select
                          label={`Variance reason for ${String(line.item_id)}`}
                          value={
                            closeReasons[String(line.item_id)] ??
                            (standingOf(String(line.item_id))?.state === "not_found"
                              ? "loss"
                              : line.expected_qty === null ||
                                  Number(line.counted_qty ?? 0) > Number(line.expected_qty ?? 0)
                                ? "overage"
                                : "loss")
                          }
                          onChange={(val) =>
                            setCloseReasons((prev) => ({
                              ...prev,
                              [String(line.item_id)]: val as VarianceReasonCode,
                            }))
                          }
                          options={VARIANCE_REASON_CODES.map((c) => ({
                            value: c,
                            label: VARIANCE_REASON_LABELS[c],
                          }))}
                        />
                      </Field>
                    </div>
                  ))}
                  <div className="ui-form-row">
                    <Button
                      variant="primary"
                      armable
                      armLabel="Close and post?"
                      onClick={() => {
                        try {
                          const result = cs.closeSession(sessionId, operator || "operator", closeReasons);
                          setSummary(result);
                          setNote("");
                        } catch (err) {
                          setNote(err instanceof Error ? err.message : String(err));
                        }
                      }}
                    >
                      Close and post
                    </Button>
                  </div>
                </section>
              )}

              <SessionClosing cs={cs} summary={summary} />
            </section>
          )}
        </>
      )}
    </div>
  );
}
