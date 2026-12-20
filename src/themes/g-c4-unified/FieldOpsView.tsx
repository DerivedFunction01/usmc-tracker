/** Spatial Field Tablet HUD (G-C2 harvest) for G-C4 Field Ops mode.
 * Dashed shortfall silhouettes, separated unlocated stash tray, and 1-tap blind count launch.
 * Strictly zero SQL. */
import { useMemo } from "react";
import type { AnalyticsPort } from "../../core/ports";

export interface FieldOpsViewProps {
  analytics: AnalyticsPort;
  onDrillClass: (cls: string) => void;
  onOpenPlace: () => void;
  onOpenSessions: () => void;
  onOpenPlates: () => void;
}

const CLASS_META: Record<string, { label: string; color: string }> = {
  awaiting_order: { label: "Awaiting Order", color: "var(--bi-warn)" },
  count_vs_design: { label: "Count vs Design", color: "#6d28d9" },
  missing_status: { label: "Missing Status", color: "var(--bi-accent)" },
  shipped_zero: { label: "Shipped Zero", color: "var(--bi-bad)" },
};

export function FieldOpsView({
  analytics,
  onDrillClass,
  onOpenPlace,
  onOpenSessions,
  onOpenPlates,
}: FieldOpsViewProps) {
  const countsByClass = useMemo(() => {
    const map = new Map<string, number>();
    for (const s of analytics.shortfalls) {
      map.set(s.shortfallClass, (map.get(s.shortfallClass) ?? 0) + 1);
    }
    return ["awaiting_order", "count_vs_design", "missing_status", "shipped_zero"].map((k) => ({
      key: k,
      count: map.get(k) ?? 0,
      ...(CLASS_META[k] ?? { label: k, color: "var(--bi-accent)" }),
    }));
  }, [analytics.shortfalls]);

  const isCalm = analytics.baseline.shortfalls === 0;
  const isMt = (analytics.population || "").toLowerCase().includes("motor");

  return (
    <div className="gc4-field-wrap">
      {isCalm ? (
        <div className="gc4-calm-banner" role="status">
          <strong>All tracked bays nominal</strong> &mdash; 0 active shortfalls in {analytics.population || "this pack"}.
        </div>
      ) : (
        <div className="gc4-caution-banner" role="status">
          <strong>MASTER CAUTION:</strong> {analytics.baseline.shortfalls} active shortfalls across{" "}
          {analytics.baseline.totalItems.toLocaleString()} tracked items.
        </div>
      )}

      <section className="bi-card" aria-label="Container shortfall silhouettes">
        <div className="bi-card-head">
          <div>
            <h2 className="bi-card-title">Field Ops Spatial Silhouettes</h2>
            <p className="bi-card-sub">
              Tap dashed card to filter
            </p>
          </div>
          <button type="button" className="bi-nav-btn active" onClick={onOpenSessions}>
            Start Blind Count &rarr;
          </button>
        </div>

        <div className="gc4-silhouette-grid">
          {countsByClass.map((c) => (
            <button
              key={c.key}
              type="button"
              className={`gc4-silhouette-card${c.count > 0 ? " fault" : " nominal"}`}
              onClick={() => onDrillClass(c.key)}
            >
              <span className="gc4-sil-label">{c.label}</span>
              <span className="gc4-sil-count">{c.count}</span>
              <span className="gc4-sil-sub">{c.count > 0 ? "Open in Register" : "Nominal"}</span>
            </button>
          ))}
        </div>
      </section>

      <div className="gc4-field-split">
        <section className="bi-card" aria-label="Overflow stash tray">
          <div className="bi-card-head">
            <div>
              <h2 className="bi-card-title">Overflow Stash Tray (Unlocated)</h2>
              <p className="bi-card-sub">Unassigned items</p>
            </div>
            <button type="button" className="bi-nav-btn" onClick={onOpenPlace}>
              Open Place &rarr;
            </button>
          </div>
          <div className="gc4-tray-big">{analytics.baseline.unlocated.toLocaleString()}</div>
          <p className="bi-card-sub">
            {analytics.baseline.totalItems.toLocaleString()} total items &middot;{" "}
            {(analytics.baseline.totalItems - analytics.baseline.unlocated).toLocaleString()} located
          </p>
        </section>

        <section className="bi-card" aria-label="Quick field actions">
          <h2 className="bi-card-title">Rapid Field Actions</h2>
          
          <div className="gc4-action-stack">
            <button type="button" className="gc4-touch-btn" onClick={onOpenSessions}>
              {isMt ? "Blind Count Session (LOC-MT-001 / P-485)" : "Blind Count Session (LOC-006 / P-485)"}
            </button>
            <button type="button" className="gc4-touch-btn" onClick={onOpenPlates}>
              Inspect Raster Plates (DAY / DUSK / NVG)
            </button>
            <button type="button" className="gc4-touch-btn" onClick={onOpenPlace}>
              Assign Unlocated Overflow Tray ({analytics.baseline.unlocated.toLocaleString()})
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
