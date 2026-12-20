/** Pack-Scoped Readiness Horizon Timeline consuming unified zero-SQL useCustodyAndTurnover port (pack records via the storage adapter).
 * Strictly scoped to active packId — zero EAF -> MT leakage. */
import { useState } from "react";
import { useCustodyAndTurnover, type AnalyticsPort } from "../../../core/ports";

export interface HorizonTimelineTabProps {
  analytics: AnalyticsPort;
  onOpenSessions: () => void;
}

export function HorizonTimelineTab({ analytics, onOpenSessions }: HorizonTimelineTabProps) {
  const custody = useCustodyAndTurnover();
  const [borrower, setBorrower] = useState("");
  const [itemId, setItemId] = useState("");

  const activeItemId = itemId || custody.itemOptions[0]?.itemId || "";

  const handleLogLoaner = async () => {
    if (!activeItemId || !borrower.trim()) return;
    await custody.checkoutItem(activeItemId, borrower.trim(), null, 4, "Logged via Horizon Timeline");
    setBorrower("");
  };

  const handleSnapshot = async () => {
    await custody.createSnapshot("Outgoing RO", "Incoming RO", "Horizon timeline shift snapshot");
  };

  return (
    <section className="bi-card" aria-label="Readiness horizon timeline">
      <div className="bi-card-head">
        <div>
          <h2 className="bi-card-title">Readiness Horizon &amp; Shift Cadence</h2>
          <p className="bi-card-sub">
            Pack records via storage adapter ({custody.storageBackend}) scoped strictly to{" "}
            <strong>{analytics.population || "pack"}</strong> ({custody.packId ? custody.packId.slice(0, 12) : "active"}).
          </p>
        </div>
        <div className="gc4-seg-group">
          <button type="button" className="bi-nav-btn" onClick={() => void handleSnapshot()}>
            Save Shift Snapshot
          </button>
          <button type="button" className="bi-nav-btn" onClick={onOpenSessions}>
            Open Sessions &rarr;
          </button>
        </div>
      </div>

      <div className="wa-grid-2">
        <div>
          <h3>Active Loaners ({custody.activeLoaners.length})</h3>
          <div className="wa-form-inline">
            <select
              className="bi-select"
              value={activeItemId}
              onChange={(e) => setItemId(e.target.value)}
              aria-label="Select item for quick checkout"
            >
              {custody.itemOptions.slice(0, 40).map((o) => (
                <option key={o.itemId} value={o.itemId}>
                  {o.itemId} — {o.nomenclature}
                </option>
              ))}
            </select>
            <input
              className="bi-input"
              value={borrower}
              onChange={(e) => setBorrower(e.target.value)}
              placeholder="Borrower name"
              aria-label="Borrower name"
            />
            <button type="button" className="bi-nav-btn active" onClick={() => void handleLogLoaner()}>
              Log Loaner
            </button>
          </div>
          {custody.activeLoaners.length === 0 ? (
            <p className="bi-card-sub">No active loaners logged on this pack.</p>
          ) : (
            <ul className="mm-link-list">
              {custody.activeLoaners.map((ev) => (
                <li key={ev.eventId}>
                  <strong>{ev.itemId}</strong> &rarr; {ev.toPerson} ({ev.elapsedMinutes}m){" "}
                  <button
                    type="button"
                    className="bi-nav-btn"
                    onClick={() => void custody.returnItem(ev.eventId)}
                  >
                    Return
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div>
          <h3>Turnover Snapshots ({custody.snapshots.length})</h3>
          {custody.snapshots.length === 0 ? (
            <p className="bi-card-sub">No turnover snapshots recorded yet.</p>
          ) : (
            <ul className="mm-link-list">
              {custody.snapshots.slice(0, 6).map((sn) => (
                <li key={sn.snapshotId}>
                  <strong>{sn.snapshotId}</strong> &middot; {sn.createdAtIso.slice(0, 16).replace("T", " ")}Z &middot;{" "}
                  {sn.itemCountSnapshot.toLocaleString()} items, {sn.openLoanerIds.length} {sn.openLoanerIds.length === 1 ? 'loaner' : 'loaners'},{" "}
                  {sn.unlocatedCountSnapshot.toLocaleString()} unlocated
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
