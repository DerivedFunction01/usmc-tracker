import { useMemo, useState } from "react";
import {
  Badge,
  Button,
  Checkbox,
  DataTable,
  EmptyStrip,
  Field,
  Input,
  KeyValueTable,
  SectionTabs,
  Select,
  StatusBanner,
  type DataTableColumn,
} from "../../ui";
import {
  useCustodyAndTurnover,
  type ActiveLoanerRow,
  type TurnoverSnapshotRecord,
} from "../../core/ports";
import { CUSTODY_EVENT_KIND_LABELS, LOANER_URGENCY_LABELS } from "../../core/ports/facades/labels";
import type { JobRefKind } from "../../core/domain/waveATypes";
import { formatDisplayDateTime, todayIso } from "../../core/ports/facades/dates";

const DUE_HOUR_OPTIONS = [
  { value: "1", label: "1 hour" },
  { value: "2", label: "2 hours" },
  { value: "4", label: "4 hours" },
  { value: "8", label: "8 hours" },
  { value: "24", label: "24 hours" },
];

type CustodyTab = "loaners" | "turnover" | "holders";

function speakReadback(text: string) {
  try {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(new SpeechSynthesisUtterance(text));
    }
  } catch {
    /* voice is best-effort */
  }
}

/** Custody: SectionTabs over loaners and turnover. The checkout form
 * carries the calibration lockout; the loaner table carries Return
 * and Flag Broken; turnover carries the unsigned-draft banner,
 * snapshots, the latest diff, and the hand-receipt signature block. */
export function Custody({ bare }: { bare?: boolean } = {}) {
  const port = useCustodyAndTurnover();
  const [tab, setTab] = useState<CustodyTab>("loaners");
  const [selectedItemId, setSelectedItemId] = useState("");
  const [borrower, setBorrower] = useState("");
  const [jobRef, setJobRef] = useState("");
  const [jobRefKind, setJobRefKind] = useState<JobRefKind>("JCN");
  const [calOverrideRef, setCalOverrideRef] = useState("");
  const [dueHours, setDueHours] = useState(4);
  const [note, setNote] = useState("");
  const [speechOn, setSpeechOn] = useState(false);
  const [banner, setBanner] = useState("");
  const [lastOutcome, setLastOutcome] = useState("");
  const [shiftFrom, setShiftFrom] = useState("Outgoing RO");
  const [shiftTo, setShiftTo] = useState("Incoming RO");
  const [turnNote, setTurnNote] = useState("");
  const [unreturnedOnly, setUnreturnedOnly] = useState(true);
  const [extKind, setExtKind] = useState<"transfer" | "loan" | "subcustody">("transfer");
  const [extFrom, setExtFrom] = useState("");
  const [extTo, setExtTo] = useState("");
  const [extAuthority, setExtAuthority] = useState("");
  const [extTravel, setExtTravel] = useState(false);
  const [extDueHours, setExtDueHours] = useState(24);
  const [extNote, setExtNote] = useState("");
  const [selectedEvents, setSelectedEvents] = useState<ReadonlySet<string>>(new Set());
  const [bulkItems, setBulkItems] = useState<ReadonlySet<string>>(new Set());
  const [signRole, setSignRole] = useState<"outgoing" | "incoming">("outgoing");
  const [signerName, setSignerName] = useState("");
  const [signMsg, setSignMsg] = useState("");

  const activeItemId = useMemo(() => {
    if (selectedItemId && port.itemOptions.some((o) => o.itemId === selectedItemId)) return selectedItemId;
    return port.itemOptions[0]?.itemId ?? "";
  }, [selectedItemId, port.itemOptions]);
  const selectedOpt = useMemo(
    () => port.itemOptions.find((o) => o.itemId === activeItemId) ?? null,
    [port.itemOptions, activeItemId],
  );
  const isCalOverdue = Boolean(selectedOpt?.calDueDate && selectedOpt.calDueDate < todayIso());
  const calBlocked = isCalOverdue && !calOverrideRef.trim();

  type DisplayedLoaner = ActiveLoanerRow & { kindLabel: string };
  const displayedEvents: DisplayedLoaner[] = useMemo(() => {
    if (unreturnedOnly)
      return port.activeLoaners.map((r) => ({ ...r, kindLabel: CUSTODY_EVENT_KIND_LABELS.checkout }));
    const servedLoaners = new Map(port.activeLoaners.map((r) => [r.eventId, r]));
    return port.events.map((e) => {
      const served = servedLoaners.get(e.eventId);
      return {
        eventId: e.eventId,
        itemId: e.itemId,
        nomenclature: port.itemOptions.find((o) => o.itemId === e.itemId)?.nomenclature ?? e.itemId,
        toPerson: e.toPerson ?? "",
        locationId: e.locationId,
        recordedAtIso: e.recordedAtIso,
        dueBackAtIso: e.dueBackAtIso,
        elapsedMinutes: served?.elapsedMinutes ?? 0,
        urgencyBand: served?.urgencyBand ?? (e.resolvedByEventId || e.kind === "return" ? "nominal" : "amber_4h"),
        note: e.note,
        kindLabel: CUSTODY_EVENT_KIND_LABELS[e.kind] ?? e.kind,
      };
    });
  }, [unreturnedOnly, port.activeLoaners, port.events, port.itemOptions]);

  if (!port.ready) {
    return (
      <div className="ui-view">
        {!bare && <h2 className="ui-view-title">Custody and Shift Turnover</h2>}
        <EmptyStrip message="No pack loaded" />
      </div>
    );
  }

  const handleCheckout = async () => {
    if (!activeItemId || !borrower.trim() || !jobRef.trim()) {
      setBanner("Select an item, enter borrower name, and provide required JCN/MCN/JON/WO# before check-out.");
      return;
    }
    if (calBlocked) {
      setBanner("CAL OVERDUE - LOCKED. Enter a supervisor waiver reference to override calibration lockout.");
      return;
    }
    await port.checkoutItem(activeItemId, borrower.trim(), selectedOpt?.locationId ?? null, dueHours, note, {
      jobRef: jobRef.trim(),
      jobRefKind,
      calDueSnapshot: selectedOpt?.calDueDate ?? null,
      calOverrideRef: isCalOverdue ? calOverrideRef.trim() : null,
    });
    const msg = `Checked out ${activeItemId} to ${borrower.trim()} (${jobRefKind} ${jobRef.trim()})`;
    setBanner("");
    setLastOutcome("Checked out");
    if (speechOn) speakReadback(msg);
    setBorrower("");
    setJobRef("");
    setCalOverrideRef("");
    setNote("");
  };

  const toggleEvent = (eventId: string) =>
    setSelectedEvents((prev) => {
      const next = new Set(prev);
      if (next.has(eventId)) next.delete(eventId);
      else next.add(eventId);
      return next;
    });
  const toggleBulkItem = (itemId: string) =>
    setBulkItems((prev) => {
      const next = new Set(prev);
      if (next.has(itemId)) next.delete(itemId);
      else next.add(itemId);
      return next;
    });

  const loanerColumns: DataTableColumn<ActiveLoanerRow & { kindLabel: string }>[] = [
    {
      key: "select",
      header: "",
      cell: (r) => {
        const ev = port.events.find((e) => e.eventId === r.eventId);
        if (!ev || ev.kind !== "checkout" || ev.resolvedByEventId) return null;
        return (
          <Checkbox
            label={`Select ${r.itemId} for bulk return`}
            checked={selectedEvents.has(r.eventId)}
            onChange={() => toggleEvent(r.eventId)}
          />
        );
      },
    },
    { key: "item", header: "Item", priority: true, cell: (r) => r.itemId },
    { key: "name", header: "Nomenclature", cell: (r) => r.nomenclature },
    { key: "to", header: "Issued To", priority: true, cell: (r) => r.toPerson },
    { key: "bay", header: "Bay", cell: (r) => r.locationId ?? "" },
    { key: "kind", header: "Kind", cell: (r) => <Badge tone="neutral">{r.kindLabel}</Badge> },
    { key: "note", header: "Note", cell: (r) => r.note },
    { key: "elapsed", header: "Elapsed (min)", numeric: true, cell: (r) => r.elapsedMinutes.toLocaleString() },
    { key: "band", header: "Urgency", cell: (r) => <Badge tone={r.urgencyBand === "red_overdue" ? "bad" : r.urgencyBand === "nominal" ? "ok" : "warn"}>{LOANER_URGENCY_LABELS[r.urgencyBand] ?? r.urgencyBand}</Badge> },
    {
      key: "acts",
      header: "",
      cell: (r) => (
        <span className="ui-form-row">
          <Button
            size="compact"
            onClick={async () => {
              await port.returnItem(r.eventId);
              const msg = `Returned ${r.itemId} to crib`;
              setLastOutcome("Returned");
              if (speechOn) speakReadback(msg);
            }}
          >
            Return
          </Button>
          <Button
            size="compact"
            variant="danger"
            onClick={async () => {
              await port.flagBrokenItem(r.itemId, note.trim() || "Flagged broken in custody flow", r.eventId);
              setLastOutcome("Flagged broken");
            }}
          >
            Flag Broken
          </Button>
        </span>
      ),
    },
  ];
  const snapshotColumns: DataTableColumn<TurnoverSnapshotRecord>[] = [
    {
      key: "shift",
      header: "Shift",
      priority: true,
      cell: (s) => (
        <span className="ui-form-row">
          <span>{s.shiftFrom}</span>
          <span>{s.shiftTo}</span>
        </span>
      ),
    },
    { key: "at", header: "Taken", cell: (s) => formatDisplayDateTime(s.createdAtIso) },
    { key: "items", header: "Items", numeric: true, cell: (s) => s.itemCountSnapshot.toLocaleString() },
    { key: "signed", header: "Signed", cell: (s) => (s.signedAtIso ? formatDisplayDateTime(s.signedAtIso) : "Unsigned draft") },
  ];

  return (
    <div className="ui-view">
      <div className="ui-view-head">
        {!bare && <h2 className="ui-view-title">Custody and Shift Turnover</h2>}
        {port.activeLoaners.length > 0 && (
          <Badge tone="neutral">{port.activeLoaners.length} loaners</Badge>
        )}
        {port.snapshots.length > 0 && (
          <Badge tone="neutral">{port.snapshots.length} snapshots</Badge>
        )}
      </div>
      {banner && <StatusBanner tone="neutral">{banner}</StatusBanner>}
      <SectionTabs
        ariaLabel="Custody sections"
        tabs={[
          { id: "loaners", label: "Active Loaners" },
          { id: "turnover", label: "Shift Turnover" },
          { id: "holders", label: "Holder View" },
        ]}
        activeId={tab}
        onSelect={(id) => setTab(id as CustodyTab)}
      />

      {tab === "loaners" && (
        <>
          <section aria-label="Quick tool check-out">
            <div className="ui-form-row ui-form-measure">
              <h3 className="ui-section-title">Quick Tool Check-Out</h3>
              <Checkbox label="Voice" checked={speechOn} onChange={setSpeechOn} />
            </div>
            <div className="ui-form-grid ui-form-measure">
              <Field label="Item">
                <Select
                  compact
                  label="Item for checkout"
                  value={activeItemId}
                  options={port.itemOptions.map((o) => ({ value: o.itemId, label: o.nomenclature }))}
                  onChange={setSelectedItemId}
                />
                <span className="ui-form-row">
                  <code>{activeItemId}</code>
                </span>
              </Field>
              <Field label="Issued To (Person / Billet)">
                <Input value={borrower} onChange={(e) => setBorrower(e.target.value)} placeholder="e.g., Sgt J. Doe" aria-label="Issued to" />
              </Field>
              <Field label={`Job Ref (${jobRefKind} #, required)`}>
                <span className="ui-form-row">
                  <Select
                    compact
                    label="Job reference type"
                    value={jobRefKind}
                    options={[
                      { value: "JCN", label: "JCN" },
                      { value: "MCN", label: "MCN" },
                      { value: "JON", label: "JON" },
                      { value: "WO", label: "WO" },
                    ]}
                    onChange={(v) => setJobRefKind(v as JobRefKind)}
                  />
                  <Input
                    value={jobRef}
                    onChange={(e) => setJobRef(e.target.value)}
                    placeholder="Required job ref #"
                    aria-label="Required job reference number"
                    required
                    data-testid="custody-job-ref-input"
                  />
                </span>
              </Field>
              {isCalOverdue && (
                <div className="ui-form-row" role="alert" data-testid="custody-cal-lockout-banner">
                  <span>
                    <code>{activeItemId}</code>
                  </span>
                  <span>{selectedOpt?.nomenclature ?? ""}</span>
                  <Badge tone="bad">Calibration overdue</Badge>
                  <span>Cal due {selectedOpt?.calDueDate}</span>
                  <Field label="Supervisor waiver">
                    <Input
                      value={calOverrideRef}
                      onChange={(e) => setCalOverrideRef(e.target.value)}
                      placeholder="Supervisor waiver ref"
                      aria-label="Calibration override waiver reference"
                      data-testid="custody-cal-override-input"
                    />
                  </Field>
                </div>
              )}
              <Field label="FOD Return Window">
                <Select
                  compact
                  label="FOD Return Window"
                  value={String(dueHours)}
                  options={DUE_HOUR_OPTIONS}
                  onChange={(v) => setDueHours(Number(v))}
                />
              </Field>
              <Field label="Condition / Note">
                <Input value={note} onChange={(e) => setNote(e.target.value)} placeholder="Optional calibration / FOD note" aria-label="Condition note" />
              </Field>
              <div className="ui-form-row">
                <Button
                  variant="primary"
                  size="compact"
                  disabled={calBlocked || !jobRef.trim() || !borrower.trim()}
                  onClick={() => void handleCheckout()}
                >
                  Check Out Tool
                </Button>
                <Button
                  variant="danger"
                  size="compact"
                  onClick={async () => {
                    await port.flagBrokenItem(activeItemId, note.trim() || "Flagged broken in custody flow", null);
                    setLastOutcome("Flagged broken");
                    setNote("");
                  }}
                >
                  Flag Broken
                </Button>
              </div>
            </div>
          </section>
          <section aria-label="Extended custody act">
            <h3 className="ui-section-title">Transfer, Loan, Subcustody</h3>
            <div className="ui-form-grid ui-form-measure">
              <Field label="Act kind">
                <Select
                  compact
                  label="Extended custody act kind"
                  value={extKind}
                  options={[
                    { value: "transfer", label: "Transfer" },
                    { value: "loan", label: "Loan" },
                    { value: "subcustody", label: "Subcustody" },
                  ]}
                  onChange={(v) => setExtKind(v as "transfer" | "loan" | "subcustody")}
                />
              </Field>
              <Field label="From (Person / Billet)">
                <Input value={extFrom} onChange={(e) => setExtFrom(e.target.value)} placeholder="Current holder" aria-label="From" />
              </Field>
              <Field label="To (Person / Billet)">
                <Input value={extTo} onChange={(e) => setExtTo(e.target.value)} placeholder="Receiving holder" aria-label="To" />
              </Field>
              <Field label="Directing Authority (required)">
                <Input
                  value={extAuthority}
                  onChange={(e) => setExtAuthority(e.target.value)}
                  placeholder="Authority directing this act"
                  aria-label="Directing authority for the custody act"
                />
              </Field>
              {extKind !== "transfer" && (
                <Field label="Expected Return">
                  <Select
                    compact
                    label="Expected return window"
                    value={String(extDueHours)}
                    options={DUE_HOUR_OPTIONS}
                    onChange={(v) => setExtDueHours(Number(v))}
                  />
                </Field>
              )}
              <Field label="Note">
                <Input value={extNote} onChange={(e) => setExtNote(e.target.value)} placeholder="Act note" aria-label="Act note" />
              </Field>
              <div className="ui-form-row">
                <Checkbox label="Records travel with the item" checked={extTravel} onChange={setExtTravel} />
                <Button
                  variant="primary"
                  size="compact"
                  disabled={!activeItemId || !extTo.trim()}
                  onClick={async () => {
                    try {
                      await port.recordCustodyAct(
                        extKind,
                        activeItemId,
                        extFrom.trim() || null,
                        extTo.trim(),
                        selectedOpt?.locationId ?? null,
                        extNote,
                        {
                          directingAuthority: extAuthority.trim() || null,
                          recordsTravel: extTravel,
                          dueHours: extKind === "transfer" ? undefined : extDueHours,
                        }
                      );
                      setLastOutcome(CUSTODY_EVENT_KIND_LABELS[extKind] ?? extKind);
                      setExtFrom("");
                      setExtTo("");
                      setExtAuthority("");
                      setExtNote("");
                    } catch (err) {
                      setBanner(err instanceof Error ? err.message : String(err));
                    }
                  }}
                >
                  Record Act
                </Button>
              </div>
            </div>
          </section>
          <section aria-label="Active loaners">
            <div className="ui-form-row">
              <h3 className="ui-section-title">Active Loaners</h3>
              <SectionTabs
                ariaLabel="Loaner view"
                tabs={[
                  { id: "unreturned", label: "Unreturned", testId: "custody-unreturned-toggle" },
                  { id: "all", label: "All Events" },
                ]}
                activeId={unreturnedOnly ? "unreturned" : "all"}
                onSelect={(id) => setUnreturnedOnly(id === "unreturned")}
              />
              {port.activeLoaners.length > 0 && (
                <Badge tone="neutral">{port.activeLoaners.length} unreturned</Badge>
              )}
              {port.events.length > 0 && (
                <Badge tone="neutral">{port.events.length} events</Badge>
              )}
              {lastOutcome && <Badge tone="ok">{lastOutcome}</Badge>}
            </div>
            <DataTable
              columns={loanerColumns}
              rows={displayedEvents}
              rowKey={(r) => r.eventId}
              emptyMessage="No loaners stand on this pack."
              ariaLabel="Custody loaners"
            />
            {selectedEvents.size > 0 && (
              <div className="ui-form-row">
                <span>{selectedEvents.size} selected for bulk return</span>
                <Button
                  size="compact"
                  variant="primary"
                  onClick={async () => {
                    await port.returnItems([...selectedEvents]);
                    setSelectedEvents(new Set());
                    setLastOutcome("Bulk return recorded");
                  }}
                >
                  Return selected
                </Button>
                <Button size="compact" variant="ghost" onClick={() => setSelectedEvents(new Set())}>
                  Clear selection
                </Button>
              </div>
            )}
          </section>
          <section aria-label="Bulk issue">
            <h3 className="ui-section-title">Bulk Issue</h3>
            <p className="ui-muted">
              Issues every selected item to the borrower named in Quick Tool Check-Out, on that
              form&apos;s return window, one checkout record per item.
            </p>
            <div className="ui-form-grid ui-form-measure">
              {port.itemOptions.slice(0, 60).map((o) => (
                <Checkbox
                  key={o.itemId}
                  label={`${o.itemId} ${o.nomenclature}`}
                  checked={bulkItems.has(o.itemId)}
                  onChange={() => toggleBulkItem(o.itemId)}
                />
              ))}
            </div>
            <div className="ui-form-row">
              <Button
                size="compact"
                variant="primary"
                disabled={bulkItems.size === 0 || !borrower.trim()}
                onClick={async () => {
                  await port.checkoutItems([...bulkItems], borrower.trim(), dueHours, note);
                  setBulkItems(new Set());
                  setLastOutcome("Bulk issue recorded");
                }}
              >
                Issue selected ({bulkItems.size})
              </Button>
            </div>
          </section>
        </>
      )}

      {tab === "turnover" && (
        <>
          {(() => {
            const latest = port.snapshots[0] ?? null;
            if (!latest) {
              return (
                <div className="ui-form-row" role="status">
                  <Badge tone="neutral">No snapshot</Badge>
                  <span>No turnover snapshot stands on this pack.</span>
                </div>
              );
            }
            if (latest.signedAtIso) {
              return (
                <div className="ui-form-row" role="status">
                  <Badge tone="ok">Signed and locked</Badge>
                  <span>
                    Signed {formatDisplayDateTime(latest.signedAtIso)} by {latest.incomingRoName ?? ""}
                  </span>
                </div>
              );
            }
            return (
              <div className="ui-form-row" role="status">
                <Badge tone="warn">Unsigned draft</Badge>
                <span>
                  {latest.outgoingRoName
                    ? `Outgoing RO ${latest.outgoingRoName} signed; the incoming RO signature stands open.`
                    : "Not signed"}
                </span>
              </div>
            );
          })()}
          {port.snapshots[0] && !port.snapshots[0].signedAtIso && (
            <section aria-label="Sign turnover">
              <h3 className="ui-section-title">Sign Turnover</h3>
              <div className="ui-form-row ui-form-measure">
                <Field label="Signature">
                  <Select
                    compact
                    label="Signing role"
                    value={signRole}
                    options={[
                      { value: "outgoing", label: "Outgoing RO" },
                      { value: "incoming", label: "Incoming RO" },
                    ]}
                    onChange={(v) => setSignRole(v as "outgoing" | "incoming")}
                  />
                </Field>
                <Field label="Signer name">
                  <Input
                    value={signerName}
                    onChange={(e) => setSignerName(e.target.value)}
                    placeholder="Signer name and rank"
                    aria-label="Turnover signer name"
                  />
                </Field>
                <Button
                  variant="primary"
                  size="compact"
                  disabled={!signerName.trim()}
                  onClick={async () => {
                    try {
                      await port.signSnapshot(port.snapshots[0].snapshotId, signRole, signerName.trim());
                      setSignMsg(
                        signRole === "incoming"
                          ? "Turnover signed and locked."
                          : "Outgoing signature recorded; the incoming RO countersigns to lock."
                      );
                      setSignerName("");
                    } catch (err) {
                      setSignMsg(`Signing refused: ${err instanceof Error ? err.message : String(err)}`);
                    }
                  }}
                >
                  Sign
                </Button>
                {signMsg && <span className="ui-muted">{signMsg}</span>}
              </div>
            </section>
          )}
          <section aria-label="Shift snapshot">
            <h3 className="ui-section-title">Shift snapshot</h3>
            <div className="ui-form-row ui-form-measure">
              <Field label="From">
                <Input value={shiftFrom} onChange={(e) => setShiftFrom(e.target.value)} aria-label="Shift from" />
              </Field>
              <Field label="To">
                <Input value={shiftTo} onChange={(e) => setShiftTo(e.target.value)} aria-label="Shift to" />
              </Field>
              <Field label="Note">
                <Input value={turnNote} onChange={(e) => setTurnNote(e.target.value)} aria-label="Turnover note" />
              </Field>
              <Button
                variant="primary"
                onClick={async () => {
                  await port.createSnapshot(shiftFrom, shiftTo, turnNote);
                  setBanner("");
                  setLastOutcome("Snapshot saved");
                  setTurnNote("");
                }}
              >
                Save snapshot
              </Button>
            </div>
          </section>
          <section aria-label="Latest turnover diff">
            <div className="ui-form-row">
              <h3 className="ui-section-title">Latest diff</h3>
              {lastOutcome && <Badge tone="ok">{lastOutcome}</Badge>}
              {port.latestDiff.previousSnapshotAtIso && (
                <span>Previous snapshot {formatDisplayDateTime(port.latestDiff.previousSnapshotAtIso)}</span>
              )}
            </div>
            {(() => {
              const prev = port.snapshots[0] ?? null;
              const currentDamaged = new Set(
                port.events.filter((e) => e.kind === "flag_broken").map((e) => e.itemId),
              ).size;
              const measures: Array<{ label: string; previous: number | null; current: number }> = [
                { label: "Items recorded", previous: prev ? prev.itemCountSnapshot : null, current: port.totalItems },
                { label: "Loaners out", previous: prev ? prev.openLoanerIds.length : null, current: port.activeLoaners.length },
                { label: "Unlocated", previous: prev ? prev.unlocatedCountSnapshot : null, current: port.unlocatedCount },
                { label: "Flagged broken", previous: prev ? prev.damagedItemIds.length : null, current: currentDamaged },
              ];
              return (
                <table className="ui-data-table" aria-label="Turnover diff measures">
                  <thead>
                    <tr>
                      <th>Measure</th>
                      <th>Previous</th>
                      <th>Current</th>
                      <th>Delta</th>
                    </tr>
                  </thead>
                  <tbody>
                    {measures.map((m) => (
                      <tr key={m.label}>
                        <td>{m.label}</td>
                        <td>{m.previous === null ? "" : m.previous.toLocaleString()}</td>
                        <td>{m.current.toLocaleString()}</td>
                        <td>{m.previous === null ? "" : String(m.current - m.previous)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              );
            })()}
            {[
              { label: "New loaner", rows: port.latestDiff.newLoaners },
              { label: "Returned", rows: port.latestDiff.returnedSinceLast },
              { label: "Flagged broken", rows: port.latestDiff.newlyFlaggedBroken },
            ].map((group) => (
              <div key={group.label}>
                {group.rows.map((e) => (
                  <div key={e.eventId} className="ui-form-row">
                    <Badge tone="neutral">{group.label}</Badge>
                    <span>{port.itemOptions.find((o) => o.itemId === e.itemId)?.nomenclature ?? e.itemId}</span>
                    <code>{e.itemId}</code>
                  </div>
                ))}
              </div>
            ))}
          </section>
          <DataTable
            columns={snapshotColumns}
            rows={port.snapshots}
            rowKey={(s) => s.snapshotId}
            emptyMessage="No turnover snapshots recorded yet."
            ariaLabel="Turnover snapshots"
          />
          <section aria-label="Sub-custody hand receipt" className="ui-print-only">
            <h3 className="ui-section-title">Sub-Custody Hand Receipt</h3>
            <KeyValueTable
              rows={[
                {
                  label: "Status",
                  value: port.snapshots[0]?.signedAtIso
                    ? `Signed ${formatDisplayDateTime(port.snapshots[0].signedAtIso)}`
                    : "Unsigned draft",
                },
                ...(port.snapshots[0]?.outgoingRoName
                  ? [{ label: "Outgoing RO", value: port.snapshots[0].outgoingRoName }]
                  : []),
                ...(port.snapshots[0]?.incomingRoName
                  ? [{ label: "Incoming RO", value: port.snapshots[0].incomingRoName }]
                  : []),
              ]}
            />
            <div className="ui-sig-grid">
              <div className="ui-sig-line">Outgoing RO Signature &amp; Rank</div>
              <div className="ui-sig-line">Incoming RO Signature &amp; Rank</div>
              <div className="ui-sig-line">Date / Time (UTC/Local)</div>
            </div>
          </section>
        </>
      )}

      {tab === "holders" && (
        <section aria-label="External custody holders">
          <h3 className="ui-section-title">External Custody Holders</h3>
          <p className="ui-muted">
            Read form: every item standing out to a holder, with its due-back standing. Acts
            stand on the Active Loaners standing.
          </p>
          {port.holderStandings.map((h) => (
            <section key={h.holder} aria-label={`Holdings of ${h.holder}`}>
              <div className="ui-form-row">
                <h4 className="ui-section-title">{h.holder}</h4>
                <Badge tone="neutral">
                  {h.holdings.length} item{h.holdings.length === 1 ? "" : "s"}
                </Badge>
                {h.overdueCount > 0 && <Badge tone="bad">{h.overdueCount} overdue</Badge>}
              </div>
              <DataTable
                columns={loanerColumns.filter((c) => c.key !== "select" && c.key !== "acts")}
                rows={h.holdings.map((r) => ({ ...r, kindLabel: "" }))}
                rowKey={(r) => r.eventId}
                emptyMessage="No holdings stand for this holder."
                ariaLabel={`Holdings of ${h.holder}`}
              />
            </section>
          ))}
          {port.holderStandings.length === 0 && (
            <EmptyStrip message="No items stand out to a custody holder on this pack." />
          )}
        </section>
      )}
    </div>
  );
}
