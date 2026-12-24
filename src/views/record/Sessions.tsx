import { useRef, useState } from "react";
import {
  Button,
  DataTable,
  EmptyStrip,
  Field,
  FileTrigger,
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
import { DowntimePanel } from "./DowntimePanel";

interface Props {
  operator: string;
  selectedSessionId: string | null;
  onSelectSession: (id: string | null) => void;
}

type SessionsTab = "count" | "sessions" | "receipts" | "downtime";
type ScopeKind = "location" | "kit" | "item";

function itemLabel(r: Row): string {
  return String(r.canonical_name || r.name_as_written || r.id);
}

/** Sessions: the count workspace. The count tab is the directed
 * queue of C9: one line at a time in walk order, scan-first capture
 * with the confirm sheet, the variance machine's states served as
 * labels, review by a second role, and close as the posting moment
 * with its closing accounting. */
export function Sessions({ operator, selectedSessionId, onSelectSession }: Props) {
  const [tab, setTab] = useState<SessionsTab>("count");
  const [scopeKind, setScopeKind] = useState<ScopeKind>("location");
  const [scopeId, setScopeId] = useState("");
  const [mode, setMode] = useState("");
  const [summary, setSummary] = useState<CloseAccounting | null>(null);
  const [receiptReq, setReceiptReq] = useState("");
  const [receiptQty, setReceiptQty] = useState("");
  const [note, setNote] = useState("");
  const [currentItemId, setCurrentItemId] = useState<string | null>(null);
  const [scanArmed, setScanArmed] = useState(false);
  const [scanCode, setScanCode] = useState("");
  const [countQty, setCountQty] = useState("");
  const [damagedQty, setDamagedQty] = useState("");
  const [conditionCode, setConditionCode] = useState("");
  const [skipReason, setSkipReason] = useState<VarianceReasonCode>("count_error");
  const [provCode, setProvCode] = useState("");
  const [provQty, setProvQty] = useState("");
  const [evidence, setEvidence] = useState<{ itemId: string; assetId: string } | null>(null);
  const [closeReasons, setCloseReasons] = useState<Record<string, VarianceReasonCode>>({});
  const gesture = useRef(0);
  const fileRef = useRef<HTMLInputElement>(null);

  const cs = useCountSession(selectedSessionId);
  if (!cs.ready) return <p>Import a records pack to open sessions.</p>;

  const effectiveMode = mode || (cs.policy.blindDefault ? "blind" : "sighted");
  const blind = cs.session ? String(cs.session.mode) === "blind" : effectiveMode === "blind";
  const sessionId = cs.session ? String(cs.session.id) : null;
  const counter = cs.session ? String(cs.session.counter ?? "") : "";

  const lines = cs.lines;
  const standingOf = (itemId: string) => cs.lineStates.get(itemId);
  const doneCount = lines.filter(
    (l) => (standingOf(String(l.item_id))?.state ?? "uncounted") !== "uncounted"
  ).length;
  const current =
    lines.find((l) => String(l.item_id) === currentItemId) ??
    lines.find((l) => (standingOf(String(l.item_id))?.state ?? "uncounted") === "uncounted") ??
    null;
  const pendingReview = lines.filter(
    (l) => standingOf(String(l.item_id))?.state === "pending_review"
  );
  const varianceLines = lines.filter((l) => {
    const st = standingOf(String(l.item_id))?.state;
    if (st === "not_found") return true;
    if (st !== "approved" && st !== "auto_approved") return false;
    return l.counted_qty !== null && l.expected_qty !== null && l.counted_qty !== l.expected_qty;
  });

  const nextKey = (kind: string, itemId: string) =>
    `${sessionId}:${itemId}:${kind}:${(gesture.current += 1)}`;

  const runAct = (
    itemId: string,
    input: Parameters<typeof cs.recordAct>[2],
    done: string
  ) => {
    if (!sessionId) return;
    try {
      const result = cs.recordAct(sessionId, itemId, input);
      setNote(result.replayed ? "That act already stands; nothing was appended twice" : done);
      setCountQty("");
      setDamagedQty("");
      setConditionCode("");
      setEvidence(null);
      setCurrentItemId(null);
      if (result.recountSessionId) {
        setNote(`Recount session ${result.recountSessionId} opened for the line`);
      }
    } catch (err) {
      setNote(err instanceof Error ? err.message : String(err));
    }
  };

  const evidenceFor = (itemId: string) =>
    evidence && evidence.itemId === itemId ? evidence.assetId : null;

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

  const submitScan = () => {
    const code = scanCode.trim();
    if (!code || !sessionId) return;
    const lineHit = lines.find(
      (l) =>
        String(l.item_id) === code ||
        String(l.part_number ?? "") === code ||
        String(l.nsn ?? "") === code
    );
    if (lineHit) {
      setCurrentItemId(String(lineHit.item_id));
      setNote(`Scanned to line ${String(lineHit.position)}: ${itemLabel(lineHit)}`);
      setScanCode("");
      return;
    }
    const registerHit = cs.items.find(
      (i) => String(i.id) === code || String(i.part_number ?? "") === code
    );
    if (registerHit) {
      try {
        cs.addUnexpected(sessionId, String(registerHit.id));
        setCurrentItemId(String(registerHit.id));
        setNote(`${itemLabel(registerHit)} added as an unexpected line; record its count`);
      } catch (err) {
        setNote(err instanceof Error ? err.message : String(err));
      }
      setScanCode("");
      return;
    }
    setProvCode(code);
    setNote("No register record carries that code; enter it as a provisional found line");
    setScanCode("");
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

  const scopeOptions =
    scopeKind === "location"
      ? cs.locations.map((r) => ({ value: String(r.id), label: String(r.name ?? r.id) }))
      : scopeKind === "kit"
        ? cs.kits.map((r) => ({ value: String(r.id), label: String(r.name ?? r.id) }))
        : cs.items.map((r) => ({ value: String(r.id), label: itemLabel(r) }));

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

              {cs.sessionOpen && (
                <div className="ui-form-row">
                  <Button
                    variant={scanArmed ? "primary" : "default"}
                    onClick={() => setScanArmed((v) => !v)}
                  >
                    {scanArmed ? "Scan mode armed" : "Arm scan mode"}
                  </Button>
                  {scanArmed && (
                    <>
                      <Field label="Scan or type a code">
                        <Input
                          value={scanCode}
                          onChange={(e) => setScanCode(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") submitScan();
                          }}
                        />
                      </Field>
                      <Button onClick={submitScan}>Land scan</Button>
                    </>
                  )}
                </div>
              )}

              {cs.sessionOpen && provCode && (
                <div className="ui-form-row">
                  <Field label={`Provisional found line for ${provCode}`}>
                    <Input
                      value={provQty}
                      onChange={(e) => setProvQty(e.target.value)}
                      inputMode="numeric"
                      placeholder="Quantity found"
                    />
                  </Field>
                  <Button
                    onClick={() => {
                      if (!(Number(provQty) > 0)) {
                        setNote("A provisional line names the quantity found");
                        return;
                      }
                      try {
                        cs.addProvisional(
                          sessionId, provCode, Number(provQty), operator || "operator",
                          nextKey("provisional", provCode)
                        );
                        setNote(`Provisional line entered for ${provCode}`);
                        setProvCode("");
                        setProvQty("");
                      } catch (err) {
                        setNote(err instanceof Error ? err.message : String(err));
                      }
                    }}
                  >
                    Enter provisional line
                  </Button>
                  <Button onClick={() => setProvCode("")}>Discard</Button>
                </div>
              )}

              {cs.sessionOpen && current && (
                <section aria-label="Current line" className="ui-session-current">
                  <h4 className="ui-section-title">
                    Line {String(current.position)}: {itemLabel(current)}
                  </h4>
                  <p className="ui-muted">
                    {standingOf(String(current.item_id))?.stateLabel ?? "Uncounted"}
                    {!blind && (
                      <>
                        {" "}
                        Expected{" "}
                        {current.expected_qty === null ? "not stated" : String(current.expected_qty)}
                      </>
                    )}
                    {standingOf(String(current.item_id))?.damagedQty != null && (
                      <>
                        {" "}
                        Damaged {String(standingOf(String(current.item_id))?.damagedQty)} (
                        {String(standingOf(String(current.item_id))?.conditionCode ?? "")})
                      </>
                    )}
                  </p>
                  <div className="ui-form-row">
                    {!blind && current.expected_qty !== null && (
                      <Button
                        variant="primary"
                        onClick={() =>
                          runAct(
                            String(current.item_id),
                            {
                              kind: "confirm",
                              actor: operator || "operator",
                              idempotencyKey: nextKey("confirm", String(current.item_id)),
                              evidenceAssetId: evidenceFor(String(current.item_id)),
                            },
                            `Line confirmed at ${String(current.expected_qty)}`
                          )
                        }
                      >
                        Confirm {String(current.expected_qty)}
                      </Button>
                    )}
                    <Field label="Counted quantity">
                      <Input
                        value={countQty}
                        onChange={(e) => setCountQty(e.target.value)}
                        inputMode="numeric"
                        size={6}
                      />
                    </Field>
                    <Button
                      onClick={() => {
                        if (countQty.trim() === "" || !(Number(countQty) >= 0)) {
                          setNote("A count act names the quantity counted");
                          return;
                        }
                        runAct(
                          String(current.item_id),
                          {
                            kind: "count",
                            actor: operator || "operator",
                            countedQty: Number(countQty),
                            idempotencyKey: nextKey("count", String(current.item_id)),
                            evidenceAssetId: evidenceFor(String(current.item_id)),
                          },
                          "Count recorded"
                        );
                      }}
                    >
                      Record count
                    </Button>
                    <Button
                      onClick={() =>
                        runAct(
                          String(current.item_id),
                          {
                            kind: "missing",
                            actor: operator || "operator",
                            idempotencyKey: nextKey("missing", String(current.item_id)),
                            evidenceAssetId: evidenceFor(String(current.item_id)),
                          },
                          "Line recorded as not found"
                        )
                      }
                    >
                      Not found
                    </Button>
                  </div>
                  <div className="ui-form-row">
                    <Field label="Damaged quantity">
                      <Input
                        value={damagedQty}
                        onChange={(e) => setDamagedQty(e.target.value)}
                        inputMode="numeric"
                        size={6}
                      />
                    </Field>
                    <Field label="Condition">
                      <Input
                        value={conditionCode}
                        onChange={(e) => setConditionCode(e.target.value)}
                        placeholder="Condition code"
                      />
                    </Field>
                    <Button
                      onClick={() => {
                        if (countQty.trim() === "" || damagedQty.trim() === "" || !conditionCode.trim()) {
                          setNote("A damaged act names the counted quantity, the damaged quantity, and its condition");
                          return;
                        }
                        runAct(
                          String(current.item_id),
                          {
                            kind: "damaged",
                            actor: operator || "operator",
                            countedQty: Number(countQty),
                            damagedQty: Number(damagedQty),
                            conditionCode: conditionCode.trim(),
                            idempotencyKey: nextKey("damaged", String(current.item_id)),
                            evidenceAssetId: evidenceFor(String(current.item_id)),
                          },
                          "Damaged split recorded"
                        );
                      }}
                    >
                      Record damaged split
                    </Button>
                    <Field label="Skip reason">
                      <Select
                        label="Skip reason"
                        value={skipReason}
                        onChange={(val) => setSkipReason(val as VarianceReasonCode)}
                        options={VARIANCE_REASON_CODES.map((c) => ({
                          value: c,
                          label: VARIANCE_REASON_LABELS[c],
                        }))}
                      />
                    </Field>
                    <Button
                      onClick={() =>
                        runAct(
                          String(current.item_id),
                          {
                            kind: "skip",
                            actor: operator || "operator",
                            reasonCode: skipReason,
                            idempotencyKey: nextKey("skip", String(current.item_id)),
                          },
                          "Line skipped with its reason"
                        )
                      }
                    >
                      Skip line
                    </Button>
                    <FileTrigger
                      ref={fileRef}
                      accept="image/*"
                      size="compact"
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        e.target.value = "";
                        if (!file) return;
                        try {
                          const assetId = await cs.attachEvidence(
                            String(current.item_id), file, `Count evidence, session ${sessionId}`
                          );
                          setEvidence({ itemId: String(current.item_id), assetId });
                          setNote(`Photo evidence attached as ${assetId}; it rides the line's next act`);
                        } catch (err) {
                          setNote(err instanceof Error ? err.message : String(err));
                        }
                      }}
                    >
                      Attach photo evidence
                    </FileTrigger>
                  </div>
                </section>
              )}

              {cs.sessionOpen && pendingReview.length > 0 && (
                <section aria-label="Lines pending review">
                  <h4 className="ui-section-title">Pending review</h4>
                  <p className="ui-muted">
                    Review is a second role's act: the counter cannot review their own count.
                  </p>
                  {pendingReview.map((line) => (
                    <div key={String(line.item_id)} className="ui-form-row">
                      <span>
                        {itemLabel(line)}: counted {String(line.counted_qty ?? "")}, expected{" "}
                        {line.expected_qty === null ? "not stated" : String(line.expected_qty)}
                      </span>
                      {(["approve", "reject", "recount"] as const).map((kind) => (
                        <Button
                          key={kind}
                          onClick={() =>
                            runAct(
                              String(line.item_id),
                              {
                                kind,
                                actor: operator || "operator",
                                idempotencyKey: nextKey(kind, String(line.item_id)),
                              },
                              `Line ${kind === "approve" ? "approved" : kind === "reject" ? "rejected" : "sent to recount"}`
                            )
                          }
                        >
                          {kind === "approve" ? "Approve" : kind === "reject" ? "Reject" : "Recount"}
                        </Button>
                      ))}
                    </div>
                  ))}
                </section>
              )}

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
                    <span className="ui-muted">
                      The closer attests the postings and is never the counter.
                    </span>
                  </div>
                </section>
              )}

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
            </section>
          )}
        </>
      )}
    </div>
  );
}
