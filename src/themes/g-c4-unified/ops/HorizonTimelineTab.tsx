/** Pack-Scoped Readiness Horizon Timeline consuming unified zero-SQL useCustodyAndTurnover port (StorageAdapter).
 * Strictly scoped to active packId — zero EAF -> MT leakage.
 * T10 density cure: Unified UI Kit primitives + PaginationBar (no hard-capped slice). */
import { useMemo, useState } from "react";
import { useCustodyAndTurnover, type AnalyticsPort } from "../../../core/ports";
import { Badge, Button, EmptyStrip, Input, PaginationBar, Select, usePagination } from "../../../ui";

export interface HorizonTimelineTabProps {
  analytics: AnalyticsPort;
  onOpenSessions: () => void;
}

export function HorizonTimelineTab({ analytics, onOpenSessions }: HorizonTimelineTabProps) {
  const custody = useCustodyAndTurnover();
  const [borrower, setBorrower] = useState("");
  const [itemId, setItemId] = useState("");

  const activeItemId = itemId || custody.itemOptions[0]?.itemId || "";
  const itemSelectOptions = useMemo(
    () => custody.itemOptions.slice(0, 40).map((o) => ({ value: o.itemId, label: `${o.itemId} — ${o.nomenclature}` })),
    [custody.itemOptions]
  );

  const loanerPager = usePagination(custody.activeLoaners, { initialPageSize: 8, pageSizes: [8, 12, 25] });
  const snapshotPager = usePagination(custody.snapshots, { initialPageSize: 8, pageSizes: [8, 12, 25] });

  const handleLogLoaner = async () => {
    if (!activeItemId || !borrower.trim()) return;
    await custody.checkoutItem(activeItemId, borrower.trim(), null, 4, "Logged via Horizon Timeline");
    setBorrower("");
  };

  const handleSnapshot = async () => {
    await custody.createSnapshot("Outgoing RO", "Incoming RO", "Horizon timeline shift snapshot");
  };

  return (
    <section className="bi-card wa-density-compact" aria-label="Readiness horizon timeline">
      <div className="bi-card-head wa-compact-head">
        <div className="wa-head-title-block">
          <h2 className="bi-card-title">Readiness Horizon &amp; Shift Cadence</h2>
          <p className="bi-card-sub">
            <code>StorageAdapter</code> ({custody.storageBackend}) &middot;{" "}
            <strong>{analytics.population || "pack"}</strong> ({custody.packId ? custody.packId.slice(0, 12) : "active"})
          </p>
        </div>
        <div className="gc4-seg-group">
          <Button size="compact" onClick={() => void handleSnapshot()}>
            Save Shift Snapshot
          </Button>
          <Button size="compact" onClick={onOpenSessions}>
            Open Sessions &rarr;
          </Button>
        </div>
      </div>

      <div className="wa-grid-2 wa-density-grid">
        <div className="wa-event-col">
          <div className="wa-section-head">
            <h3 className="bi-card-title">Active Loaners</h3>
            <Badge tone="neutral" mono>{custody.activeLoaners.length}</Badge>
          </div>
          <div className="wa-form-inline wa-compact-form">
            <Select
              compact
              label="Select item for quick checkout"
              value={activeItemId}
              options={itemSelectOptions}
              onChange={setItemId}
              className="wa-flex-select"
            />
            <Input
              value={borrower}
              onChange={(e) => setBorrower(e.target.value)}
              placeholder="Borrower name"
              aria-label="Borrower name"
              className="wa-compact-input"
            />
            <Button variant="primary" size="compact" onClick={() => void handleLogLoaner()}>
              Log Loaner
            </Button>
          </div>
          {custody.activeLoaners.length === 0 ? (
            <EmptyStrip message="No active loaners logged on this pack." />
          ) : (
            <>
              <div role="list" className="wa-event-list" aria-label="Active loaners list">
                {loanerPager.pageItems.map((ev) => (
                  <div role="listitem" key={ev.eventId} className="wa-event-row">
                    <div className="wa-event-main">
                      <span className="wa-event-id">{ev.itemId}</span>
                      <span className="wa-event-meta">
                        &rarr; {ev.toPerson} &middot; <span className="ui-tnum">{ev.elapsedMinutes}m</span>
                      </span>
                    </div>
                    <Button size="compact" onClick={() => void custody.returnItem(ev.eventId)}>
                      Return
                    </Button>
                  </div>
                ))}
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

        <div className="wa-event-col">
          <div className="wa-section-head">
            <h3 className="bi-card-title">Turnover Snapshots</h3>
            <Badge tone="neutral" mono>{custody.snapshots.length}</Badge>
          </div>
          {custody.snapshots.length === 0 ? (
            <EmptyStrip message="No turnover snapshots recorded yet." />
          ) : (
            <>
              <div role="list" className="wa-event-list" aria-label="Turnover snapshots list">
                {snapshotPager.pageItems.map((sn) => (
                  <div role="listitem" key={sn.snapshotId} className="wa-event-row">
                    <div className="wa-event-main">
                      <span className="wa-event-id">{sn.snapshotId}</span>
                      <span className="wa-event-meta ui-tnum">
                        {sn.createdAtIso.slice(0, 16).replace("T", " ")}Z &middot;{" "}
                        {sn.itemCountSnapshot.toLocaleString()} items &middot;{" "}
                        {sn.openLoanerIds.length} {sn.openLoanerIds.length === 1 ? "loaner" : "loaners"} &middot;{" "}
                        {sn.unlocatedCountSnapshot.toLocaleString()} unloc
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              <PaginationBar
                page={snapshotPager.page}
                totalPages={snapshotPager.totalPages}
                totalItems={snapshotPager.totalItems}
                pageSize={snapshotPager.pageSize}
                pageSizes={snapshotPager.pageSizes}
                onPageChange={snapshotPager.setPage}
                onPageSizeChange={snapshotPager.setPageSize}
                label="Turnover snapshots pagination"
              />
            </>
          )}
        </div>
      </div>
    </section>
  );
}
