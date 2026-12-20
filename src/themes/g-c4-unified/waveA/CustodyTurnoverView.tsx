/** A3 (Shift Turnover Diff & Hand-Receipt Binder) + A4 (Tool Checkout / Return / Flag Broken FOD Timer).
 * Strictly zero SQL — all persistence goes through src/core/ports/useCustodyAndTurnover (pack records via the storage adapter). */
import { useMemo, useState } from "react";
import { AlertTriangle, CheckCircle2, ClipboardCheck, Printer, RotateCcw, Wrench } from "lucide-react";
import { useCustodyAndTurnover, type LoanerUrgencyBand } from "../../../core/ports";

type CustodyTab = "loaners" | "turnover";

function urgencyMeta(band: LoanerUrgencyBand): { symbol: string; label: string; cls: string } {
  if (band === "red_overdue") return { symbol: "■", label: "Overdue (>8h)", cls: "bad" };
  if (band === "amber_4h") return { symbol: "◆", label: "Due Soon (4–8h)", cls: "warn" };
  return { symbol: "●", label: "Nominal (<4h)", cls: "ok" };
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
  const r = 16;
  const circ = 2 * Math.PI * r;
  const dashOffset = circ * (1 - pct);
  const strokeColor = urgency === "red_overdue" ? "var(--bi-bad)" : urgency === "amber_4h" ? "var(--bi-warn)" : "var(--bi-accent)";
  const label = elapsedMinutes < 60 ? `${elapsedMinutes}m` : `${Math.floor(elapsedMinutes / 60)}h`;
  return (
    <svg className={`wa-fod-ring wa-fod-${urgency}`} width="42" height="42" viewBox="0 0 42 42" aria-hidden="true">
      <circle cx="21" cy="21" r={r} fill="var(--bi-surface-alt)" stroke="var(--bi-border-strong)" strokeWidth="3.5" />
      <circle
        className="wa-fod-arc"
        cx="21"
        cy="21"
        r={r}
        fill="none"
        stroke={strokeColor}
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeDasharray={circ.toFixed(2)}
        strokeDashoffset={dashOffset.toFixed(2)}
        transform="rotate(-90 21 21)"
      />
      <text className="wa-fod-label" x="21" y="24.5" textAnchor="middle">{label}</text>
    </svg>
  );
}

export function CustodyTurnoverView() {
  const port = useCustodyAndTurnover();
  const [tab, setTab] = useState<CustodyTab>("loaners");
  const [selectedItemId, setSelectedItemId] = useState("");
  const [borrower, setBorrower] = useState("");
  const [dueHours, setDueHours] = useState(4);
  const [note, setNote] = useState("");
  const [speechOn, setSpeechOn] = useState(false);

  const [shiftFrom, setShiftFrom] = useState("Outgoing RO");
  const [shiftTo, setShiftTo] = useState("Incoming RO");
  const [turnNote, setTurnNote] = useState("");
  const [banner, setBanner] = useState<string | null>(null);
  const [unreturnedOnly, setUnreturnedOnly] = useState(false);

  const activeItemId = useMemo(() => {
    if (selectedItemId && port.itemOptions.some((o) => o.itemId === selectedItemId)) return selectedItemId;
    return port.itemOptions[0]?.itemId ?? "";
  }, [selectedItemId, port.itemOptions]);

  const handleCheckout = async () => {
    if (!activeItemId || !borrower.trim()) {
      setBanner("Select an item and enter borrower name before check-out.");
      return;
    }
    const opt = port.itemOptions.find((o) => o.itemId === activeItemId);
    await port.checkoutItem(activeItemId, borrower.trim(), opt?.locationId ?? null, dueHours, note);
    const msg = `Checked out ${activeItemId} to ${borrower.trim()}`;
    setBanner(msg);
    if (speechOn) speakReadback(msg);
    setBorrower("");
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
      <section className="bi-card">
        <h2 className="bi-card-title">Custody &amp; Shift Turnover (A3 / A4)</h2>
        <p className="bi-card-sub">Load a pack to manage custody</p>
      </section>
    );
  }

  return (
    <section className="wa-wrap" aria-label="Custody and Shift Turnover">
      <div className="bi-card wa-no-print">
        <div className="bi-card-head">
          <div>
            <h2 className="bi-card-title">Custody &amp; Shift Turnover (A3 / A4)</h2>
            <p className="bi-card-sub">
              Pack records via storage adapter ({port.storageBackend}) &middot; Scoped to{" "}
              <strong>{port.population || "Active Pack"}</strong> &middot; {port.activeLoaners.length} active loaner
              {port.activeLoaners.length === 1 ? "" : "s"} &middot; {port.snapshots.length} turnover snapshot
              {port.snapshots.length === 1 ? "" : "s"}.
            </p>
          </div>
          <div className="gc4-seg-group">
            <button
              type="button"
              className={`bi-nav-btn wa-touch-btn${tab === "loaners" ? " active" : ""}`}
              onClick={() => setTab("loaners")}
            >
              <Wrench size={15} /> Active Loaners (A4)
            </button>
            <button
              type="button"
              className={`bi-nav-btn wa-touch-btn${tab === "turnover" ? " active" : ""}`}
              onClick={() => setTab("turnover")}
            >
              <ClipboardCheck size={15} /> Shift Turnover (A3)
            </button>
            <button
              type="button"
              className="bi-nav-btn wa-touch-btn"
              onClick={() => window.print()}
            >
              <Printer size={15} /> Print Hand-Receipt
            </button>
          </div>
        </div>
        {banner && (
          <div className="wa-status-banner" role="status">
            <CheckCircle2 size={15} /> <span>{banner}</span>
          </div>
        )}
      </div>

      {tab === "loaners" && (
        <div className="wa-grid-2">
          <div className="bi-card wa-no-print">
            <div className="bi-card-head">
              <h3 className="bi-card-title">Quick Tool Check-Out</h3>
              <label className="wa-inline-check">
                <input
                  type="checkbox"
                  checked={speechOn}
                  onChange={(e) => setSpeechOn(e.target.checked)}
                />
                Voice readback
              </label>
            </div>
            <div className="wa-form-stack">
              <label className="wa-field">
                <span>Item (ID / Nomenclature)</span>
                <select
                  className="bi-select"
                  value={activeItemId}
                  onChange={(e) => setSelectedItemId(e.target.value)}
                >
                  {port.itemOptions.map((o) => (
                    <option key={o.itemId} value={o.itemId}>
                      {o.itemId} — {o.nomenclature}
                    </option>
                  ))}
                </select>
              </label>
              <label className="wa-field">
                <span>Issued To (Person / Billet)</span>
                <input
                  className="bi-input"
                  value={borrower}
                  onChange={(e) => setBorrower(e.target.value)}
                  placeholder="e.g., Sgt J. Doe"
                />
              </label>
              <label className="wa-field">
                <span>FOD Return Window (hours)</span>
                <select
                  className="bi-select"
                  value={dueHours}
                  onChange={(e) => setDueHours(Number(e.target.value))}
                >
                  <option value={4}>4 hours (standard shift)</option>
                  <option value={8}>8 hours (full day)</option>
                  <option value={12}>12 hours (extended)</option>
                  <option value={24}>24 hours</option>
                </select>
              </label>
              <label className="wa-field">
                <span>Condition / Checkout Note</span>
                <input
                  className="bi-input"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Optional calibration / FOD / damage note"
                />
              </label>
              <div className="wa-btn-row">
                <button
                  type="button"
                  className="bi-nav-btn active wa-touch-btn"
                  onClick={() => void handleCheckout()}
                >
                  Check Out Tool
                </button>
                <button
                  type="button"
                  className="bi-nav-btn wa-touch-btn wa-btn-danger"
                  onClick={() => void handleFlagBroken(activeItemId, null)}
                >
                  <AlertTriangle size={15} /> Flag Broken
                </button>
              </div>
            </div>
          </div>

          <div className="bi-card">
            <div className="bi-card-head">
              <h3 className="bi-card-title">
                Active Loaners — Longest Out First ({port.activeLoaners.length})
              </h3>
              <button
                type="button"
                className={`amv-mini-btn${unreturnedOnly ? " active" : ""}`}
                data-testid="custody-unreturned-toggle"
                aria-pressed={unreturnedOnly}
                onClick={() => setUnreturnedOnly((v) => !v)}
              >
                Unreturned Only ({port.activeLoaners.length})
              </button>
            </div>
            <p className="bi-card-sub">
              Shape+text urgency: <strong>● Nominal (&lt;4h)</strong> &middot;{" "}
              <strong>◆ Due Soon (4–8h)</strong> &middot; <strong>■ Overdue (&gt;8h)</strong>.
            </p>
            {port.activeLoaners.length === 0 ? (
              <p className="bi-card-sub">No active tool loaners on this pack.</p>
            ) : (
              <ul className="wa-loaner-list">
                {port.activeLoaners.map((loan) => {
                  const u = urgencyMeta(loan.urgencyBand);
                  return (
                    <li key={loan.eventId} className="wa-loaner-card">
                      <div className="wa-loaner-top">
                        <div>
                          <strong>{loan.itemId}</strong> — {loan.nomenclature}
                          <div className="bi-card-sub">
                            Issued to <strong>{loan.toPerson}</strong> &middot; Elapsed{" "}
                            <strong>{formatElapsed(loan.elapsedMinutes)}</strong>
                            {loan.locationId ? ` · Bay ${loan.locationId}` : ""}
                          </div>
                          {loan.note && <div className="bi-card-sub">Note: {loan.note}</div>}
                        </div>
                        <div className="wa-fod-badge-group">
                          <FodRadialRing elapsedMinutes={loan.elapsedMinutes} urgency={loan.urgencyBand} />
                          <span className={`bi-badge ${u.cls}`}>
                            {u.symbol} {u.label}
                          </span>
                        </div>
                      </div>
                      <div className="wa-btn-row wa-no-print">
                        <button
                          type="button"
                          className="bi-nav-btn wa-touch-btn"
                          onClick={() => void handleReturn(loan.eventId, loan.itemId)}
                        >
                          <RotateCcw size={14} /> Return
                        </button>
                        <button
                          type="button"
                          className="bi-nav-btn wa-touch-btn wa-btn-danger"
                          onClick={() => void handleFlagBroken(loan.itemId, loan.eventId)}
                        >
                          <AlertTriangle size={14} /> Flag Broken
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
      )}

      {tab === "turnover" && (
        <div className="wa-turnover-wrap">
          <div className="wa-unsigned-banner" role="alert">
            <AlertTriangle size={16} />
            <strong>UNSIGNED DRAFT — NOT LEGALLY BINDING</strong> until signed on paper (or future Wave B5 CAC/PKI).
          </div>

          <div className="bi-card wa-no-print">
            <h3 className="bi-card-title">Capture Shift Turnover Snapshot</h3>
            <div className="wa-form-inline">
              <input
                className="bi-input"
                value={shiftFrom}
                onChange={(e) => setShiftFrom(e.target.value)}
                placeholder="Outgoing RO"
                aria-label="Outgoing RO"
              />
              <input
                className="bi-input"
                value={shiftTo}
                onChange={(e) => setShiftTo(e.target.value)}
                placeholder="Incoming RO"
                aria-label="Incoming RO"
              />
              <input
                className="bi-input"
                value={turnNote}
                onChange={(e) => setTurnNote(e.target.value)}
                placeholder="Turnover delta note"
                aria-label="Turnover delta note"
              />
              <button
                type="button"
                className="bi-nav-btn active wa-touch-btn"
                onClick={() => void handleCreateSnapshot()}
              >
                Record Turnover Snapshot
              </button>
            </div>
          </div>

          <div className="wa-grid-2">
            <div className="bi-card">
              <h3 className="bi-card-title">Previous Turnover</h3>
              {port.snapshots.length === 0 ? (
                <p className="bi-card-sub">No prior snapshot recorded for this pack yet.</p>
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

            <div className="bi-card">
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
