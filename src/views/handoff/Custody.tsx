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
import type { JobRefKind } from "../../core/domain/waveATypes";
import { formatDisplayDateTime, todayIso } from "../../core/ports/facades/dates";

const DUE_HOUR_OPTIONS = [
  { value: "1", label: "1 hour" },
  { value: "2", label: "2 hours" },
  { value: "4", label: "4 hours" },
  { value: "8", label: "8 hours" },
  { value: "24", label: "24 hours" },
];

type CustodyTab = "loaners" | "turnover";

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
export function Custody() {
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

  const displayedEvents: ActiveLoanerRow[] = useMemo(() => {
    if (unreturnedOnly) return port.activeLoaners;
    const servedLoaners = new Map(port.activeLoaners.map((r) => [r.eventId, r]));
    return port.events.map((e) => {
      const served = servedLoaners.get(e.eventId);
      return {
        eventId: e.eventId,
        itemId: e.itemId,
        nomenclature: port.itemOptions.find((o) => o.itemId === e.itemId)?.nomenclature ?? e.itemId,
        toPerson: e.toPerson || e.kind,
        locationId: e.locationId,
        recordedAtIso: e.recordedAtIso,
        dueBackAtIso: e.dueBackAtIso,
        elapsedMinutes: served?.elapsedMinutes ?? 0,
        urgencyBand: served?.urgencyBand ?? (e.resolvedByEventId || e.kind === "return" ? "nominal" : "amber_4h"),
        note: e.kind === "return" ? `RETURNED${e.note ? `: ${e.note}` : ""}` : e.note,
      };
    });
  }, [unreturnedOnly, port.activeLoaners, port.events, port.itemOptions]);

  if (!port.ready) {
    return (
      <div className="ui-view">
        <h2 className="ui-view-title">Custody and Shift Turnover</h2>
        <EmptyStrip message="Load a pack to manage custody" />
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
    setBanner(msg);
    if (speechOn) speakReadback(msg);
    setBorrower("");
    setJobRef("");
    setCalOverrideRef("");
    setNote("");
  };

  const loanerColumns: DataTableColumn<ActiveLoanerRow>[] = [
    { key: "item", header: "Item", priority: true, cell: (r) => r.itemId },
    { key: "name", header: "Nomenclature", cell: (r) => r.nomenclature },
    { key: "to", header: "Issued To", priority: true, cell: (r) => r.toPerson },
    { key: "elapsed", header: "Elapsed (min)", numeric: true, cell: (r) => r.elapsedMinutes.toLocaleString() },
    { key: "band", header: "Urgency", cell: (r) => <Badge tone={r.urgencyBand === "red_overdue" ? "bad" : r.urgencyBand === "nominal" ? "ok" : "warn"}>{r.urgencyBand}</Badge> },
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
              setBanner(msg);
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
              setBanner(`Flagged ${r.itemId} broken / unserviceable (surfaced in FSMAO Audit)`);
            }}
          >
            Flag Broken
          </Button>
        </span>
      ),
    },
  ];
  const snapshotColumns: DataTableColumn<TurnoverSnapshotRecord>[] = [
    { key: "id", header: "Snapshot", priority: true, cell: (s) => s.snapshotId },
    { key: "shift", header: "Shift", priority: true, cell: (s) => `${s.shiftFrom} to ${s.shiftTo}` },
    { key: "at", header: "Taken", cell: (s) => formatDisplayDateTime(s.createdAtIso) },
    { key: "items", header: "Items", numeric: true, cell: (s) => s.itemCountSnapshot.toLocaleString() },
    { key: "signed", header: "Signed", cell: (s) => (s.signedAtIso ? s.signedAtIso.slice(0, 10) : "Unsigned draft") },
  ];

  return (
    <div className="ui-view">
      <div className="ui-view-head">
        <h2 className="ui-view-title">Custody and Shift Turnover</h2>
        <span className="ui-view-sub">
          {port.population || "Active Pack"}, {port.activeLoaners.length} loaners,{" "}
          {port.snapshots.length} snapshots
        </span>
      </div>
      {banner && <StatusBanner tone="neutral">{banner}</StatusBanner>}
      <SectionTabs
        ariaLabel="Custody sections"
        tabs={[
          { id: "loaners", label: "Active Loaners" },
          { id: "turnover", label: "Shift Turnover" },
        ]}
        activeId={tab}
        onSelect={(id) => setTab(id as CustodyTab)}
      />

      {tab === "loaners" && (
        <>
          <section aria-label="Quick tool check-out">
            <div className="ui-form-row">
              <h3 className="ui-section-title">Quick Tool Check-Out</h3>
              <Checkbox label="Voice" checked={speechOn} onChange={setSpeechOn} />
            </div>
            <div className="ui-form-grid">
              <Field label="Item (ID / Nomenclature)">
                <Select
                  compact
                  label="Item for checkout"
                  value={activeItemId}
                  options={port.itemOptions.map((o) => ({ value: o.itemId, label: `${o.itemId} - ${o.nomenclature}` }))}
                  onChange={setSelectedItemId}
                />
              </Field>
              <Field label="Issued To (Person / Billet)">
                <Input value={borrower} onChange={(e) => setBorrower(e.target.value)} placeholder="e.g., Sgt J. Doe" />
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
                <StatusBanner tone="bad" role="alert" testId="custody-cal-lockout-banner">
                  {`CAL OVERDUE - LOCKED (${selectedOpt?.calDueDate})`}
                  <Input
                    value={calOverrideRef}
                    onChange={(e) => setCalOverrideRef(e.target.value)}
                    placeholder="Supervisor waiver ref"
                    aria-label="Calibration override waiver reference"
                    data-testid="custody-cal-override-input"
                  />
                </StatusBanner>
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
                <Input value={note} onChange={(e) => setNote(e.target.value)} placeholder="Optional calibration / FOD note" />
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
                    setBanner(`Flagged ${activeItemId} broken / unserviceable (surfaced in FSMAO Audit)`);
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
            <div className="ui-form-grid">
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
                <Input value={extFrom} onChange={(e) => setExtFrom(e.target.value)} placeholder="Current holder" />
              </Field>
              <Field label="To (Person / Billet)">
                <Input value={extTo} onChange={(e) => setExtTo(e.target.value)} placeholder="Receiving holder" />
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
                <Input value={extNote} onChange={(e) => setExtNote(e.target.value)} placeholder="Act note" />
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
                      setBanner(`Recorded ${extKind} of ${activeItemId} to ${extTo.trim()}`);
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
              <h3 className="ui-section-title">Active Loaners: {port.activeLoaners.length}</h3>
              <Button
                size="compact"
                variant={unreturnedOnly ? "primary" : "default"}
                data-testid="custody-unreturned-toggle"
                aria-pressed={unreturnedOnly}
                onClick={() => setUnreturnedOnly((v) => !v)}
              >
                Unreturned only
              </Button>
            </div>
            <DataTable
              columns={loanerColumns}
              rows={displayedEvents}
              rowKey={(r) => r.eventId}
              emptyMessage="No loaners stand on this pack."
              ariaLabel="Custody loaners"
            />
          </section>
        </>
      )}

      {tab === "turnover" && (
        <>
          <StatusBanner tone="accent" role="alert">
            <strong>UNSIGNED DRAFT - NOT LEGALLY BINDING</strong> until signed on paper.
          </StatusBanner>
          <section aria-label="Shift snapshot">
            <h3 className="ui-section-title">Shift snapshot</h3>
            <div className="ui-form-row">
              <Field label="From">
                <Input value={shiftFrom} onChange={(e) => setShiftFrom(e.target.value)} />
              </Field>
              <Field label="To">
                <Input value={shiftTo} onChange={(e) => setShiftTo(e.target.value)} />
              </Field>
              <Field label="Note">
                <Input value={turnNote} onChange={(e) => setTurnNote(e.target.value)} />
              </Field>
              <Button
                variant="primary"
                onClick={async () => {
                  await port.createSnapshot(shiftFrom, shiftTo, turnNote);
                  setBanner("Saved unsigned shift turnover snapshot draft.");
                  setTurnNote("");
                }}
              >
                Save snapshot
              </Button>
            </div>
          </section>
          <section aria-label="Latest turnover diff">
            <h3 className="ui-section-title">Latest diff</h3>
            <KeyValueTable
              rows={[
                { label: "Previous snapshot", value: port.latestDiff.previousSnapshotId ?? "None" },
                { label: "Previous snapshot at", value: port.latestDiff.previousSnapshotAtIso ?? "None" },
                { label: "New loaners", value: port.latestDiff.newLoaners.length.toLocaleString() },
                { label: "Returned since last", value: port.latestDiff.returnedSinceLast.length.toLocaleString() },
                { label: "Newly flagged broken", value: port.latestDiff.newlyFlaggedBroken.length.toLocaleString() },
                { label: "Unlocated delta", value: String(port.latestDiff.unlocatedDelta) },
              ]}
            />
          </section>
          <DataTable
            columns={snapshotColumns}
            rows={port.snapshots}
            rowKey={(s) => s.snapshotId}
            emptyMessage="No turnover snapshots recorded yet."
            ariaLabel="Turnover snapshots"
          />
          <section aria-label="Sub-custody hand receipt">
            <h3 className="ui-section-title">Sub-Custody Hand-Receipt Wet-Signature Block</h3>
            <KeyValueTable
              rows={[
                { label: "Population", value: port.population || "Active Pack" },
                { label: "Status", value: "Unsigned draft" },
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
    </div>
  );
}
