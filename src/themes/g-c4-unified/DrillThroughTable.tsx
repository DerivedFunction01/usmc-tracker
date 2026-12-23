/** Extracted DrillThroughTable component with desktop table + scroll cue
 * and mobile card-list stack at <= 640px (zero mid-word clipping on 390px). */
import { ArrowUpRight } from "lucide-react";
import { isDamagedCondition, type AnalyticsItemRow } from "../../core/ports";
import { humanLabel } from "../../core/domain/humanLabels";
import { Button, PaginationBar, usePagination, DataTable } from "../../ui";

interface Props {
  totalFilteredItems: number;
  totalFilteredShortfalls: number;
  rows: AnalyticsItemRow[];
  onOpenFilteredRegister: () => void;
  onInspectItem: (itemId: string) => void;
  onInspectPlate: (plateId: string) => void;
}

function classBadgeTone(cls: string | null): "bad" | "warn" | "violet" | "neutral" {
  if (!cls) return "neutral";
  if (cls === "shipped_zero") return "bad";
  if (cls.toLowerCase().replace(/_/g, "-") === "awaiting-order") return "warn";
  if (cls === "count_vs_design") return "violet";
  return "neutral";
}

export function DrillThroughTable({
  totalFilteredItems,
  totalFilteredShortfalls,
  rows,
  onOpenFilteredRegister,
  onInspectItem,
  onInspectPlate,
}: Props) {
  const pager = usePagination(rows, { initialPageSize: 12, pageSizes: [12, 25, 50] });
  return (
    <section className="bi-card" aria-label="Drill-through item register preview">
      <div className="bi-card-head">
        <h2 className="bi-card-title">
          Drill-Through Queue ({totalFilteredItems.toLocaleString()} items, {totalFilteredShortfalls} shortfalls)
        </h2>
        <Button variant="ghost" size="compact" className="linklike" onClick={onOpenFilteredRegister}>
          Open filtered Register <ArrowUpRight size={13} className="gc4-icon-va" />
        </Button>
      </div>

      {/* Desktop / Tablet horizontal-scroll table with explicit scroll cue */}
      <div className="bi-desktop-table">
        <div className="bi-scroll-cue" aria-hidden="true">Swipe horizontally for all columns →</div>
        <div className="bi-table-wrap">
          <DataTable scroll={false}>
            <thead>
              <tr>
                <th>Item ID</th>
                <th>Name</th>
                <th>FSC</th>
                <th>Location / Bay</th>
                <th>Shortfall Class</th>
                <th>OH / REQ (raw)</th>
                <th>Cond.</th>
                <th>Drill</th>
              </tr>
            </thead>
            <tbody>
              {pager.pageItems.map((it) => (
                <tr key={it.id}>
                  <td><code>{it.id}</code></td>
                  <td>{it.label}</td>
                  <td>{it.fscGroup}</td>
                  <td>{it.rootBayName}</td>
                  <td>
                    {it.shortfallClass ? (
                      <span className={`bi-status-tag ${classBadgeTone(it.shortfallClass)}`}>
                        <span className="bi-status-dot" aria-hidden="true" />
                        {humanLabel(it.shortfallClass) || "Unknown"}
                      </span>
                    ) : (
                      <span className="bi-status-tag ok">
                        <span className="bi-status-dot" aria-hidden="true" />
                        Nominal
                      </span>
                    )}
                  </td>
                  <td>
                    {it.qtyOnHandRaw || it.qtyRequiredRaw
                      ? `${it.qtyOnHandRaw || "-"} / ${it.qtyRequiredRaw || "-"}`
                      : "not paired"}
                  </td>
                  <td>
                    {it.conditionCode ? (
                      <span className={`bi-status-tag ${isDamagedCondition(it.conditionCode) ? "bad" : "ok"}`}>
                        {it.conditionCode}
                      </span>
                    ) : (
                      <span className="bi-meta">-</span>
                    )}
                  </td>
                  <td>
                    <span className="row gc4-row-tight">
                      <Button
                        variant="ghost"
                        size="compact"
                        className="linklike"
                        onClick={() => onInspectItem(it.id)}
                      >
                        Register
                      </Button>
                      {it.plateId && (
                        <Button
                          variant="ghost"
                          size="compact"
                          className="linklike"
                          onClick={() => onInspectPlate(it.plateId!)}
                        >
                          {it.plateId}
                        </Button>
                      )}
                    </span>
                  </td>
                </tr>
              ))}
              {!rows.length && (
                <tr>
                  <td colSpan={8} className="bi-meta">
                    No items match the current slicer selection. Click &ldquo;Reset all&rdquo; to restore the baseline.
                  </td>
                </tr>
              )}
            </tbody>
          </DataTable>
        </div>
      </div>

      {/* Mobile card-list stack at <= 640px (clean 390px readability) */}
      <div className="bi-mobile-cards">
        {pager.pageItems.map((it) => (
          <article key={it.id} className="bi-mobile-card">
            <div className="bi-mobile-card-top">
              <code>{it.id}</code>
              {it.shortfallClass ? (
                <span className={`bi-status-tag ${classBadgeTone(it.shortfallClass)}`}>
                  <span className="bi-status-dot" aria-hidden="true" />
                  {humanLabel(it.shortfallClass) || "Unknown"}
                </span>
              ) : (
                <span className="bi-status-tag ok">
                  <span className="bi-status-dot" aria-hidden="true" />
                  Nominal
                </span>
              )}
            </div>
            <div className="bi-mobile-card-title">{it.label}</div>
            <div className="bi-mobile-card-meta">
              <span>FSC: {it.fscGroup}</span>
              <span>{it.rootBayName}</span>
            </div>
            <div className="bi-mobile-card-actions">
              <Button
                variant="ghost"
                size="compact"
                className="linklike"
                onClick={() => onInspectItem(it.id)}
              >
                Inspect in Register →
              </Button>
              {it.plateId && (
                <Button
                  variant="ghost"
                  size="compact"
                  className="linklike"
                  onClick={() => onInspectPlate(it.plateId!)}
                >
                  {it.plateId}
                </Button>
              )}
            </div>
          </article>
        ))}
        {!rows.length && (
          <div className="bi-empty compact">
            No items match the current slicer selection.
          </div>
        )}
      </div>

      <PaginationBar
        page={pager.page}
        totalPages={pager.totalPages}
        totalItems={pager.totalItems}
        pageSize={pager.pageSize}
        pageSizes={pager.pageSizes}
        onPageChange={pager.setPage}
        onPageSizeChange={pager.setPageSize}
        label="Records pagination"
      />

      {totalFilteredItems > rows.length && (
        <p className="bi-meta">
          Showing first {rows.length} of {totalFilteredItems.toLocaleString()} matching rows
          (shortfall rows sorted first). Use &ldquo;Open filtered Register&rdquo; for full traversal.
        </p>
      )}
    </section>
  );
}
