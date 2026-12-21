/** A3 (Shift Turnover Diff & Hand-Receipt Binder) + A4 (Tool Checkout / Return / Flag Broken FOD Timer).
 * Strictly zero SQL — all persistence goes through src/core/ports/useCustodyAndTurnover (StorageAdapter).
 * T10 density cure: Unified UI Kit primitives + compact single-row event layout + PaginationBar. */
import { useMemo, useState } from "react";
import { AlertTriangle, CheckCircle2, ClipboardCheck, Printer, RotateCcw, Wrench } from "lucide-react";
import { useCustodyAndTurnover, type LoanerUrgencyBand } from "../../../core/ports";
import type { JobRefKind } from "../../../core/waveA/types";
import {
  Badge,
  Button,
  Checkbox,
  EmptyStrip,
  Icon,
  Input,
  PaginationBar,
  Select,
  usePagination,
  type BadgeTone,
} from "../../../ui";

type CustodyTab = "loaners" | "turnover";

function urgencyMeta(band: LoanerUrgencyBand): { symbol: string; label: string; shortLabel: string; tone: BadgeTone } {
  if (band === "red_overdue") return { symbol: "■", label: "Overdue (>8h)", shortLabel: ">8h", tone: "bad" };
  if (band === "amber_4h") return { symbol: "◆", label: "Due Soon (4–8h)", shortLabel: "4–8h", tone: "warn" };
  return { symbol: "●", label: "Nominal (<4h)", shortLabel: "<4h", tone: "ok" };
}

function formatElapsed(minutes: number): string {
  if (minutes < 60) return `${minutes}m`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${h}h ${m}m`;
}

function speakReadback(text: string): void {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  try {
    const u = new SpeechSynthesisUtterance(text);
    u.rate = 1.05;
    window.speechSynthesis.speak(u);
  } catch {
    // Silent graceful degradation
  }
}

function FodRadialRing({ elapsedMinutes, urgency }: { elapsedMinutes: number; urgency: LoanerUrgencyBand }) {
  const maxMins = 480; // 8-hour shift ceiling
  const pct = Math.min(1, Math.max(0.12, elapsedMinutes / maxMins));
  const r = 10;
  const circ = 2 * Math.PI * r;
  const dashOffset = circ * (1 - pct);
  const strokeColor = urgency === "red_overdue" ? "var(--bi-bad)" : urgency === "amber_4h" ? "var(--bi-warn)" : "var(--bi-accent)";
  return (
    <svg className={`wa-fod-ring wa-fod-${urgency}`} width="26" height="26" viewBox="0 0 26 26" aria-hidden="true">
      <circle cx="13" cy="13" r={r} fill="var(--bi-surface-alt)" stroke="var(--bi-border-strong)" strokeWidth="3" />
      <circle
        className="wa-fod-arc"
        cx="13"
        cy="13"
        r={r}
        fill="none"
        stroke={strokeColor}
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray={circ.toFixed(2)}
        strokeDashoffset={dashOffset.toFixed(2)}
        transform="rotate(-90 13 13)"
      />
    </svg>
  );
}

const DUE_HOUR_OPTIONS = [
  { value: "4", label: "4 hours (standard shift)" },
  { value: "8", label: "8 hours (full day)" },
  { value: "12", label: "12 hours (extended)" },
  { value: "24", label: "24 hours" },
] as const;

export function CustodyTurnoverView() {
  const port = useCustodyAndTurnover();
  const [tab, setTab] = useState<CustodyTab>("loaners");
  const [selectedItemId, setSelectedItemId] = useState("");
  const [borrower, setBorrower] = useState("");
  const [jobRefKind, setJobRefKind] = useState<JobRefKind>("JCN");
  const [jobRef, setJobRef] = useState("");
  const [calOverrideRef, setCalOverrideRef] = useState("");
  const [dueHours, setDueHours] = useState(4);
  const [note, setNote] = useState("");
  const [speechOn, setSpeechOn] = useState(false);

  const [shiftFrom, setShiftFrom] = useState("Outgoing RO");
  const [shiftTo, setShiftTo] = useState("Incoming RO");
  const [turnNote, setTurnNote] = useState("");
  const [banner, setBanner] = useState<string | null>(null);
  const [unreturnedOnly, setUnreturnedOnly] = useState(true);

  const activeItemId = useMemo(() => {
    if (selectedItemId && port.itemOptions.some((o) => o.itemId === selectedItemId)) return selectedItemId;
    return port.itemOptions[0]?.itemId ?? "";
  }, [selectedItemId, port.itemOptions]);

  const itemSelectOptions = useMemo(
    () => port.itemOptions.map((o) => ({ value: o.itemId, label: `${o.itemId} — ${o.nomenclature}` })),
    [port.itemOptions]
  );

  const selectedOpt = useMemo(
    () => port.itemOptions.find((o) => o.itemId === activeItemId) ?? null,
    [port.itemOptions, activeItemId]
  );
  const todayIso = new Date().toISOString().slice(0, 10);
  const isCalOverdue = Boolean(selectedOpt?.calDueDate && selectedOpt.calDueDate < todayIso);
  const calBlocked = isCalOverdue && !calOverrideRef.trim();

  const displayedEvents = useMemo(() => {
    if (unreturnedOnly) return port.activeLoaners;
    return port.events.map((e) => ({
      eventId: e.eventId,
      itemId: e.itemId,
      nomenclature: port.itemOptions.find((o) => o.itemId === e.itemId)?.nomenclature ?? e.itemId,
      toPerson: e.toPerson || e.kind,
      locationId: e.locationId,
      recordedAtIso: e.recordedAtIso,
      dueBackAtIso: e.dueBackAtIso,
      elapsedMinutes: Math.max(0, Math.round((Date.now() - Date.parse(e.recordedAtIso)) / 60000)),
      urgencyBand: (e.resolvedByEventId || e.kind === "return" ? "nominal" : "amber_4h") as LoanerUrgencyBand,
      note: e.kind === "return" ? `RETURNED${e.note ? ` · ${e.note}` : ""}` : e.note,
      isClosed: Boolean(e.resolvedByEventId) || e.kind === "return",
    }));
  }, [unreturnedOnly, port.activeLoaners, port.events, port.itemOptions]);

  const loanerPager = usePagination(displayedEvents, { initialPageSize: 8, pageSizes: [8, 12, 25] });

  const handleCheckout = async () => {
    if (!activeItemId || !borrower.trim() || !jobRef.trim()) {
      setBanner("Select an item, enter borrower name, and provide required JCN/MCN/JON/WO# before check-out.");
      return;
    }
    if (calBlocked) {
      setBanner("CAL OVERDUE — LOCKED. Enter a supervisor waiver reference to override calibration lockout.");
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

  const handleReturn = async (eventId: string, itemId: string) => {
    await port.returnItem(eventId);
    const msg = `Returned ${itemId} to crib`;
    setBanner(msg);
    if (speechOn) speakReadback(msg);
  };

  const handleFlagBroken = async (itemId: string, checkoutEventId: string | null = null) => {
    const reason = note.trim() || "Flagged broken in A4 custody flow";
    await port.flagBrokenItem(itemId, reason, checkoutEventId);
    const msg = `Flagged ${itemId} broken / unserviceable (surfaced in A2 FSMAO Audit)`;
    setBanner(msg);
    if (speechOn) speakReadback(msg);
    setNote("");
  };

  const handleCreateSnapshot = async () => {
    await port.createSnapshot(shiftFrom, shiftTo, turnNote);
    setBanner("Saved unsigned shift turnover snapshot draft.");
    setTurnNote("");
  };

  if (!port.ready) {
    return (
      <section className="bi-card wa-density-compact">
        <h2 className="bi-card-title">Custody &amp; Shift Turnover (A3 / A4)</h2>
        <EmptyStrip message="Load a pack to manage custody" />
      </section>
    );
  }

  return (
    <section className="wa-wrap wa-density-compact" aria-label="Custody and Shift Turnover">
      <div className="bi-card wa-no-print wa-compact-card">
        <div className="bi-card-head wa-compact-head">
          <div className="wa-head-title-block">
            <h2 className="bi-card-title">Custody &amp; Shift Turnover (A3 / A4)</h2>
            <p className="bi-card-sub">
              <code>StorageAdapter</code> ({port.storageBackend}) &middot;{" "}
              <strong>{port.population || "Active Pack"}</strong> &middot; {port.activeLoaners.length} loaner
              {port.activeLoaners.length === 1 ? "" : "s"} &middot; {port.snapshots.length} snapshot
              {port.snapshots.length === 1 ? "" : "s"}
            </p>
          </div>
          <div className="gc4-seg-group">
            <Button
              size="compact"
              variant={tab === "loaners" ? "primary" : "default"}
              onClick={() => setTab("loaners")}
            >
              <Icon as={Wrench} size={14} /> Active Loaners (A4)
            </Button>
            <Button
              size="compact"
              variant={tab === "turnover" ? "primary" : "default"}
              onClick={() => setTab("turnover")}
            >
              <Icon as={ClipboardCheck} size={14} /> Shift Turnover (A3)
            </Button>
            <Button size="compact" onClick={() => window.print()}>
              <Icon as={Printer} size={14} /> Print
            </Button>
          </div>
        </div>
        {banner && (
          <div className="wa-status-banner" role="status">
            <Icon as={CheckCircle2} size={14} /> <span>{banner}</span>
          </div>
        )}
      </div>

      {tab === "loaners" && (
        <div className="wa-custody-grid">
          <div className="bi-card wa-no-print wa-compact-card">
            <div className="bi-card-head wa-compact-head">
              <h3 className="bi-card-title">Quick Tool Check-Out</h3>
              <Checkbox label="Voice" checked={speechOn} onChange={setSpeechOn} />
            </div>
            <div className="wa-form-stack wa-compact-stack">
              <label className="wa-field">
                <span>Item (ID / Nomenclature)</span>
                <Select
                  compact
                  label="Item for checkout"
                  value={activeItemId}
                  options={itemSelectOptions}
                  onChange={setSelectedItemId}
                />
              </label>
              <label className="wa-field">
                <span>Issued To (Person / Billet)</span>
                <Input
                  value={borrower}
                  onChange={(e) => setBorrower(e.target.value)}
                  placeholder="e.g., Sgt J. Doe"
                  className="wa-compact-input"
                />
              </label>
              <label className="wa-field">
                <span>Job Ref ({jobRefKind} #, required)</span>
                <div className="wa-form-inline wa-compact-form">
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
                    className="wa-compact-input"
                  />
                </div>
              </label>
              {isCalOverdue && (
                <div className="wa-unsigned-banner" role="alert" data-testid="custody-cal-lockout-banner">
                  <Icon as={AlertTriangle} size={14} />
                  <strong>CAL OVERDUE — LOCKED</strong> ({selectedOpt?.calDueDate})
                  <Input
                    value={calOverrideRef}
                    onChange={(e) => setCalOverrideRef(e.target.value)}
                    placeholder="Supervisor waiver ref"
                    aria-label="Calibration override waiver reference"
                    data-testid="custody-cal-override-input"
                    className="wa-compact-input"
                  />
                </div>
              )}
              <label className="wa-field">
                <span>FOD Return Window</span>
                <Select
                  compact
                  label="FOD Return Window"
                  value={String(dueHours)}
                  options={DUE_HOUR_OPTIONS}
                  onChange={(v) => setDueHours(Number(v))}
                />
              </label>
              <label className="wa-field">
                <span>Condition / Note</span>
                <Input
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Optional calibration / FOD note"
                  className="wa-compact-input"
                />
              </label>
              <div className="wa-btn-row wa-compact-btn-row">
                <Button variant="primary" size="compact" disabled={calBlocked || !jobRef.trim() || !borrower.trim()} onClick={() => void handleCheckout()}>
                  Check Out Tool
                </Button>
                <Button variant="danger" size="compact" onClick={() => void handleFlagBroken(activeItemId, null)}>
                  <Icon as={AlertTriangle} size={14} /> Flag Broken
                </Button>
              </div>
            </div>
          </div>

          <div className="bi-card wa-compact-card">
            <div className="bi-card-head wa-compact-head">
              <div className="wa-section-head">
                <h3 className="bi-card-title">Active Loaners — Longest Out First</h3>
                <Badge tone="neutral" mono>{port.activeLoaners.length}</Badge>
              </div>
              <Button
                size="compact"
                variant={unreturnedOnly ? "primary" : "default"}
                data-testid="custody-unreturned-toggle"
                aria-pressed={unreturnedOnly}
                onClick={() => setUnreturnedOnly((v) => !v)}
              >
                {unreturnedOnly ? `Unreturned (${port.activeLoaners.length})` : `All Events (${port.events.length})`}
              </Button>
            </div>
            {displayedEvents.length === 0 ? (
              <EmptyStrip message={unreturnedOnly ? "No active tool loaners on this pack." : "No custody events recorded on this pack."} />
            ) : (
              <>
                <div role="list" className="wa-event-list" aria-label="Active loaners event log">
                  {loanerPager.pageItems.map((loan) => {
                    const u = urgencyMeta(loan.urgencyBand);
                    return (
                      <div role="listitem" key={loan.eventId} className="wa-loaner-row">
                        <div className="wa-loaner-row-main">
                          <FodRadialRing elapsedMinutes={loan.elapsedMinutes} urgency={loan.urgencyBand} />
                          <div className="wa-loaner-row-copy">
                            <div className="wa-loaner-row-title">
                              <span className="wa-event-id">{loan.itemId}</span>
                              <span className="wa-loaner-nomen">{loan.nomenclature}</span>
                            </div>
                            <div className="wa-event-meta">
                              <strong>{loan.toPerson}</strong> &middot;{" "}
                              <span className="ui-tnum">{formatElapsed(loan.elapsedMinutes)}</span>
                              {loan.locationId ? ` · Bay ${loan.locationId}` : ""}
                              {loan.note ? ` · ${loan.note}` : ""}
                            </div>
                          </div>
                        </div>
                        <div className="wa-loaner-row-actions wa-no-print">
                          <Badge tone={u.tone} mono>
                            {u.symbol} {u.shortLabel}
                          </Badge>
                          <Button size="compact" onClick={() => void handleReturn(loan.eventId, loan.itemId)}>
                            <Icon as={RotateCcw} size={12} /> Return
                          </Button>
                          <Button
                            variant="danger"
                            size="compact"
                            onClick={() => void handleFlagBroken(loan.itemId, loan.eventId)}
                          >
                            <Icon as={AlertTriangle} size={12} /> Flag
                          </Button>
                        </div>
                      </div>
                    );
                  })}
                </div>
                <PaginationBar
                  page={loanerPager.page}
                  totalPages={loanerPager.totalPages}
                  totalItems={loanerPager.totalItems}
                  pageSize={loanerPager.pageSize}
                  pageSizes={loanerPager.pageSizes}
                  onPageChange={loanerPager.setPage}
                  onPageSizeChange={loanerPager.setPageSize}
                  label="Active loaners pagination"
                />
              </>
            )}
          </div>
        </div>
      )}

      {tab === "turnover" && (
        <div className="wa-turnover-wrap">
          <div className="wa-unsigned-banner" role="alert">
            <Icon as={AlertTriangle} size={16} />
            <strong>UNSIGNED DRAFT — NOT LEGALLY BINDING</strong> until signed on paper (or future Wave B5 CAC/PKI).
          </div>

          <div className="bi-card wa-no-print wa-compact-card">
            <h3 className="bi-card-title">Capture Shift Turnover Snapshot</h3>
            <div className="wa-form-inline wa-compact-form">
              <Input
                value={shiftFrom}
                onChange={(e) => setShiftFrom(e.target.value)}
                placeholder="Outgoing RO"
                aria-label="Outgoing RO"
                className="wa-compact-input"
              />
              <Input
                value={shiftTo}
                onChange={(e) => setShiftTo(e.target.value)}
                placeholder="Incoming RO"
                aria-label="Incoming RO"
                className="wa-compact-input"
              />
              <Input
                value={turnNote}
                onChange={(e) => setTurnNote(e.target.value)}
                placeholder="Turnover delta note"
                aria-label="Turnover delta note"
                className="wa-compact-input"
              />
              <Button variant="primary" size="compact" onClick={() => void handleCreateSnapshot()}>
                Record Turnover Snapshot
              </Button>
            </div>
          </div>

          <div className="wa-grid-2 wa-density-grid">
            <div className="bi-card wa-compact-card">
              <h3 className="bi-card-title">Previous Turnover</h3>
              {port.snapshots.length === 0 ? (
                <EmptyStrip message="No prior snapshot recorded for this pack yet." />
              ) : (
                <div className="wa-kv-list">
                  <div><span>Snapshot ID</span><strong>{port.snapshots[0].snapshotId}</strong></div>
                  <div><span>Timestamp</span><strong>{port.snapshots[0].createdAtIso.slice(0, 19).replace("T", " ")}Z</strong></div>
                  <div><span>Shift Pair</span><strong>{port.snapshots[0].shiftFrom} &rarr; {port.snapshots[0].shiftTo}</strong></div>
                  <div><span>Items</span><strong>{port.snapshots[0].itemCountSnapshot.toLocaleString()}</strong></div>
                  <div><span>Open Loaners</span><strong>{port.snapshots[0].openLoanerIds.length}</strong></div>
                  <div><span>Flagged Broken</span><strong>{port.snapshots[0].damagedItemIds.length}</strong></div>
                  <div><span>Unlocated</span><strong>{port.snapshots[0].unlocatedCountSnapshot.toLocaleString()}</strong></div>
                </div>
              )}
            </div>

            <div className="bi-card wa-compact-card">
              <h3 className="bi-card-title">Current State &amp; Live Diff</h3>
              <div className="wa-kv-list">
                <div><span>Total Items</span><strong>{port.totalItems.toLocaleString()}</strong></div>
                <div><span>Unlocated Delta</span><strong>{port.latestDiff.unlocatedDelta}</strong></div>
                <div><span>New Loaners Since Last</span><strong>{port.latestDiff.newLoaners.length}</strong></div>
                <div><span>Returned Since Last</span><strong>{port.latestDiff.returnedSinceLast.length}</strong></div>
                <div><span>Newly Flagged Broken</span><strong>{port.latestDiff.newlyFlaggedBroken.length}</strong></div>
              </div>
              {port.latestDiff.newLoaners.length > 0 && (
                <p className="bi-card-sub">
                  New loaners: {port.latestDiff.newLoaners.map((e) => `${e.itemId} (${e.toPerson ?? "—"})`).join(", ")}
                </p>
              )}
              {port.latestDiff.returnedSinceLast.length > 0 && (
                <p className="bi-card-sub">
                  Returned: {port.latestDiff.returnedSinceLast.map((e) => e.itemId).join(", ")}
                </p>
              )}
              {port.latestDiff.newlyFlaggedBroken.length > 0 && (
                <p className="bi-card-sub">
                  Flagged broken: {port.latestDiff.newlyFlaggedBroken.map((e) => `${e.itemId} (${e.note})`).join(", ")}
                </p>
              )}
            </div>
          </div>

          <div className="bi-card wa-print-only-block">
            <h3 className="bi-card-title">Sub-Custody Hand-Receipt Wet-Signature Block</h3>
            <p className="bi-card-sub">
              Population: {port.population} &middot; Pack: <code>{port.packId.slice(0, 16)}…</code> &middot; Status: UNSIGNED DRAFT
            </p>
            <div className="wa-sig-grid">
              <div className="wa-sig-line">Outgoing RO Signature &amp; Rank</div>
              <div className="wa-sig-line">Incoming RO Signature &amp; Rank</div>
              <div className="wa-sig-line">Date / Time (UTC/Local)</div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
