/** Extracted KpiStrip component with truthful neutral filter slice copy (no misleading green Δ). */
// CP016 R5: labeled Register ↗ action link on Items in Slice card
import { MiniClassBar, ReadinessRing } from "./charts";
import { Badge, Button } from "../../ui";

export interface KpiCounts {
  items: number;
  located: number;
  unlocated: number;
  shortfalls: number;
  awaitingOrder: number;
  missingStatus: number;
  countVsDesign: number;
  shippedZero: number;
  damaged: number;
  pairedQty: number;
}

export interface KpiBaseline {
  totalItems: number;
  unlocated: number;
  shortfalls: number;
  awaitingOrder: number;
  damaged: number;
}

interface Props {
  live: KpiCounts;
  baseline: KpiBaseline;
  isFiltered: boolean;
  classCount: number;
  unlocatedOnly: boolean;
  activeShortfallClass: string | null;
  activeCondition: string | null;
  onDrillRegister: () => void;
  onToggleUnlocated: () => void;
  onOpenPlace: () => void;
  onToggleAwaitingOrder: () => void;
  onToggleDamaged: () => void;
}

function sliceBadge(current: number, base: number, filtered: boolean): { text: string; tone: string } {
  if (!filtered || current === base) {
    return { text: `Base: ${base.toLocaleString()}`, tone: "neutral" };
  }
  return {
    text: `Filtered: ${current.toLocaleString()} of ${base.toLocaleString()}`,
    tone: "slice",
  };
}

export function KpiStrip({
  live,
  baseline,
  isFiltered,
  classCount,
  unlocatedOnly,
  activeShortfallClass,
  activeCondition,
  onDrillRegister,
  onToggleUnlocated,
  onOpenPlace,
  onToggleAwaitingOrder,
  onToggleDamaged,
}: Props) {
  const unlocBadge = sliceBadge(live.unlocated, baseline.unlocated, isFiltered);
  const sfBadge = sliceBadge(live.shortfalls, baseline.shortfalls, isFiltered);
  const awBadge = sliceBadge(live.awaitingOrder, baseline.awaitingOrder, isFiltered);
  const dmgBadge = sliceBadge(live.damaged, baseline.damaged, isFiltered);

  const classSegments = [
    { key: "missing_status", count: live.missingStatus, color: "var(--bi-bar-1)" },
    { key: "Awaiting Order", count: live.awaitingOrder, color: "var(--bi-bar-3)" },
    { key: "count_vs_design", count: live.countVsDesign, color: "var(--bi-bar-4)" },
    { key: "shipped_zero", count: live.shippedZero, color: "var(--bi-bar-2)" },
  ];

  return (
    <section className="bi-kpi-strip" aria-label="Readiness KPI summary">
      <Button
        variant="ghost"
        className="bi-kpi-card"
        onClick={onDrillRegister}
        title="Open matching items in Register"
      >
        <div className="bi-kpi-top">
          <div>
            <div className="bi-kpi-label">Items in Slice</div>
            <div className="bi-kpi-value">{live.items.toLocaleString()}</div>
          </div>
          <ReadinessRing
            value={live.located}
            total={live.items}
            color="var(--bi-ok)"
            label={`${live.located} of ${live.items} located`}
          />
        </div>
        <div className="bi-kpi-foot">
          <span className="bi-meta">Located: {live.located.toLocaleString()}</span>
          <span className="bi-inline-link">Register ↗</span>
        </div>
      </Button>

      <Button
        variant="ghost"
        className={unlocatedOnly ? "bi-kpi-card is-active" : "bi-kpi-card"}
        onClick={onToggleUnlocated}
        title="Toggle unlocated-only slicer"
      >
        <div className="bi-kpi-top">
          <div>
            <div className="bi-kpi-label">Unlocated</div>
            <div className="bi-kpi-value">{live.unlocated.toLocaleString()}</div>
          </div>
          <ReadinessRing
            value={live.unlocated}
            total={Math.max(1, baseline.totalItems)}
            color="var(--bi-warn)"
            label={`${live.unlocated} unlocated`}
          />
        </div>
        <div className="bi-kpi-foot">
          <span className={`bi-delta ${unlocBadge.tone}`}>{unlocBadge.text}</span>
          <span
            className="bi-inline-link"
            role="link"
            tabIndex={0}
            onClick={(e) => {
              e.stopPropagation();
              onOpenPlace();
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                e.stopPropagation();
                onOpenPlace();
              }
            }}
          >
            Place ↗
          </span>
        </div>
      </Button>

      <Button
        variant="ghost"
        className="bi-kpi-card"
        onClick={onDrillRegister}
        title="Drill through to Register"
      >
        <div className="bi-kpi-top">
          <div>
            <div className="bi-kpi-label">Shortfalls</div>
            <div className="bi-kpi-value">{live.shortfalls.toLocaleString()}</div>
          </div>
          <MiniClassBar totalShortfalls={live.shortfalls}
            segments={classSegments}
            label={`Shortfall class breakdown: ${live.shortfalls} total`}
          />
        </div>
        <div className="bi-kpi-foot">
          <span className={`bi-delta ${sfBadge.tone}`}>{sfBadge.text}</span>
          <span className="bi-meta">{classCount} {classCount === 1 ? "class" : "classes"}</span>
        </div>
      </Button>

      {live.awaitingOrder > 0 && (
        <Button
          variant="ghost"
          className={activeShortfallClass === "awaiting-order" ? "bi-kpi-card is-active" : "bi-kpi-card"}
          onClick={onToggleAwaitingOrder}
          title="Filter awaiting order shortfalls"
        >
          <div className="bi-kpi-top">
            <div>
              <div className="bi-kpi-label">Awaiting Order</div>
              <div className="bi-kpi-value">{live.awaitingOrder.toLocaleString()}</div>
            </div>
            <ReadinessRing value={live.awaitingOrder} total={Math.max(1, live.shortfalls)} color="var(--bi-warn)" label={`${live.awaitingOrder} awaiting order`} />
          </div>
          <div className="bi-kpi-foot">
            <span className={`bi-delta ${awBadge.tone}`}>{awBadge.text}</span>
          </div>
        </Button>
      )}
      {live.damaged > 0 && (
        <Button
          variant="ghost"
          className={activeCondition === "D" ? "bi-kpi-card is-active" : "bi-kpi-card"}
          onClick={onToggleDamaged}
          title="Filter damaged condition items"
        >
          <div className="bi-kpi-top">
            <div>
              <div className="bi-kpi-label">Damaged / Bad</div>
              <div className="bi-kpi-value">{live.damaged.toLocaleString()}</div>
            </div>
            <Badge tone="bad" className="bi-badge bad">{live.damaged} flagged</Badge>
          </div>
          <div className="bi-kpi-foot">
            <span className={`bi-delta ${dmgBadge.tone}`}>{dmgBadge.text}</span>
          </div>
        </Button>
      )}
      {live.pairedQty > 0 && (
        <div className="bi-kpi-card is-static">
          <div className="bi-kpi-top">
            <div>
              <div className="bi-kpi-label">OH/REQ Pairs</div>
              <div className="bi-kpi-value">{live.pairedQty.toLocaleString()}</div>
            </div>
            <ReadinessRing value={live.pairedQty} total={Math.max(1, live.items)} color="var(--bi-accent)" label={`${live.pairedQty} items with both numeric OH and REQ`} />
          </div>
          <div className="bi-kpi-foot">
            <span className="bi-meta">Numeric pairs only</span>
          </div>
        </div>
      )}
      {(live.awaitingOrder === 0 || live.damaged === 0 || live.pairedQty === 0) && (
        <div className="bi-zero-kpi-strip" role="note" aria-label="Zero-count metrics">
          {[
            live.awaitingOrder === 0 ? "Awaiting Order: 0" : null,
            live.damaged === 0 ? "Damaged / Bad: 0" : null,
            live.pairedQty === 0 ? "OH/REQ Variance Pairs: 0" : null,
          ].filter(Boolean).join(", ")}
        </div>
      )}
    </section>
  );
}
