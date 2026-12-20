/** 5-Column Multi-Axis Pivot Matrix for G-C4 Readiness Ops.
 * Cross-foots items + unmapped shortfalls cleanly (1,734 grand total on EAF, 80 on MT).
 * Strictly zero SQL — operates solely on AnalyticsPort rows. */
import { useMemo, useState } from "react";
import type { AnalyticsPort } from "../../../core/ports";

const PIVOT_COLS = ["nominal", "missing_status", "awaiting_order", "count_vs_design", "shipped_zero"] as const;
type PivotCol = (typeof PIVOT_COLS)[number];

const COL_LABELS: Record<PivotCol, string> = {
  nominal: "Nominal",
  missing_status: "Missing Status",
  awaiting_order: "Awaiting Order",
  count_vs_design: "Count vs Design",
  shipped_zero: "Shipped Zero",
};

export interface PivotMatrixTabProps {
  analytics: AnalyticsPort;
  onDrillClass: (cls: string) => void;
}

export function PivotMatrixTab({ analytics, onDrillClass }: PivotMatrixTabProps) {
  const [rowAxis, setRowAxis] = useState<"system" | "bay" | "fsc">("system");
  const [showAll, setShowAll] = useState(false);

  const matrix = useMemo(() => {
    const rowsMap = new Map<string, Record<PivotCol, number>>();
    const ensure = (key: string) => {
      let r = rowsMap.get(key);
      if (!r) {
        r = { nominal: 0, missing_status: 0, awaiting_order: 0, count_vs_design: 0, shipped_zero: 0 };
        rowsMap.set(key, r);
      }
      return r;
    };

    const pickKey = (sys: string, bay: string, fsc: string, isUnmappedShortfall = false) => {
      if (rowAxis === "bay") return bay || "No location assigned";
      if (rowAxis === "fsc") return fsc === "Unassigned" ? "FSC Unassigned" : `FSC ${fsc}`;
      const base = sys || "Unspecified system";
      return isUnmappedShortfall && !base.toLowerCase().includes("shortfall")
        ? `${base} (shortfall source)`
        : base;
    };

    const itemIdsWithShortfall = new Set<string>();
    for (const s of analytics.shortfalls) {
      if (s.itemId) itemIdsWithShortfall.add(s.itemId);
      const cls = (PIVOT_COLS as readonly string[]).includes(s.shortfallClass)
        ? (s.shortfallClass as PivotCol)
        : "missing_status";
      ensure(pickKey(s.systemOrKit, s.locationName, s.fscGroup, !s.itemId))[cls] += 1;
    }

    for (const it of analytics.items) {
      if (itemIdsWithShortfall.has(it.id)) continue;
      if (it.shortfallClass && (PIVOT_COLS as readonly string[]).includes(it.shortfallClass)) {
        ensure(pickKey(it.systemOrKit, it.rootBayName, it.fscGroup))[it.shortfallClass as PivotCol] += 1;
      } else {
        ensure(pickKey(it.systemOrKit, it.rootBayName, it.fscGroup)).nominal += 1;
      }
    }

    const colTotals: Record<PivotCol, number> = {
      nominal: 0,
      missing_status: 0,
      awaiting_order: 0,
      count_vs_design: 0,
      shipped_zero: 0,
    };

    const entries = Array.from(rowsMap.entries()).map(([label, counts]) => {
      let rowTotal = 0;
      for (const c of PIVOT_COLS) {
        colTotals[c] += counts[c];
        rowTotal += counts[c];
      }
      return { label, counts, rowTotal };
    });

    entries.sort((a, b) => b.rowTotal - a.rowTotal || a.label.localeCompare(b.label));
    const grandTotal = PIVOT_COLS.reduce((sum, c) => sum + colTotals[c], 0);
    return { entries, colTotals, grandTotal };
  }, [analytics, rowAxis]);

  const unmappedShortfalls = Math.max(0, matrix.grandTotal - analytics.items.length);
  const visibleEntries = showAll ? matrix.entries : matrix.entries.slice(0, 28);
  const isCapped = matrix.entries.length > 28;

  return (
    <section className="bi-card" aria-label="5-column multi-axis pivot matrix">
      <div className="bi-card-head">
        <div>
          <h2 className="bi-card-title">5-Column Pivot Matrix</h2>
          <p className="bi-card-sub">
            {analytics.items.length.toLocaleString()} items
            {unmappedShortfalls > 0 ? ` + ${unmappedShortfalls} unmapped shortfall rows` : ""} ={" "}
            <strong>{matrix.grandTotal.toLocaleString()} Grand Total</strong>
          </p>
        </div>
        <div className="gc4-seg-group" role="group" aria-label="Pivot row axis">
          {(["system", "bay", "fsc"] as const).map((axis) => (
            <button
              key={axis}
              type="button"
              className={`bi-nav-btn${rowAxis === axis ? " active" : ""}`}
              aria-pressed={rowAxis === axis}
              onClick={() => setRowAxis(axis)}
            >
              {axis === "system" ? "System / Kit" : axis === "bay" ? "Location Bay" : "FSC Group"}
            </button>
          ))}
        </div>
      </div>

      <div className="bi-scroll-cue">Scroll horizontally to inspect all 5 status columns &rarr;</div>
      <div className="bi-table-wrap">
        <table className="bi-table">
          <thead>
            <tr>
              <th>{rowAxis === "system" ? "System / Kit" : rowAxis === "bay" ? "Location Bay" : "FSC Group"}</th>
              {PIVOT_COLS.map((c) => (
                <th key={c} style={{ textAlign: "right" }}>
                  {c === "nominal" ? (
                    COL_LABELS[c]
                  ) : (
                    <button type="button" className="gc4-link-th" onClick={() => onDrillClass(c)}>
                      {COL_LABELS[c]}
                    </button>
                  )}
                </th>
              ))}
              <th style={{ textAlign: "right" }}>Row Total</th>
            </tr>
          </thead>
          <tbody>
            {visibleEntries.map((row) => (
              <tr key={row.label}>
                <td className="gc4-pivot-label" title={row.label}>{row.label}</td>
                {PIVOT_COLS.map((c) => (
                  <td key={c} style={{ textAlign: "right", fontVariantNumeric: "tabular-nums" }}>
                    {row.counts[c] > 0 ? (
                      c === "nominal" ? (
                        row.counts[c].toLocaleString()
                      ) : (
                        <button type="button" className="bi-link-btn" onClick={() => onDrillClass(c)}>
                          {row.counts[c].toLocaleString()}
                        </button>
                      )
                    ) : (
                      <span className="gc4-zero-cell">&middot;</span>
                    )}
                  </td>
                ))}
                <td style={{ textAlign: "right", fontWeight: 700, fontVariantNumeric: "tabular-nums" }}>
                  {row.rowTotal.toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="gc4-pivot-total">
              <td>Grand Total ({matrix.entries.length} rows)</td>
              {PIVOT_COLS.map((c) => (
                <td key={c} style={{ textAlign: "right", fontVariantNumeric: "tabular-nums" }}>
                  {matrix.colTotals[c].toLocaleString()}
                </td>
              ))}
              <td style={{ textAlign: "right", fontVariantNumeric: "tabular-nums" }}>
                {matrix.grandTotal.toLocaleString()}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>

      {isCapped && (
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 10, fontSize: 12 }}>
          <span style={{ color: "var(--bi-muted)" }}>
            Showing {visibleEntries.length} of {matrix.entries.length} rows
          </span>
          <button type="button" className="bi-link-btn" onClick={() => setShowAll((v) => !v)}>
            {showAll ? "Show top 28" : `Show all ${matrix.entries.length} rows`}
          </button>
        </div>
      )}
    </section>
  );
}
