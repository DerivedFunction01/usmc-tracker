import { Button } from "../ui";
/** G-T25 v1.1 Power BI Readiness Analytics Dashboard (Home route).
 * Thin orchestrator (< 260 lines) composing SlicerBar, KpiStrip, offline SVG charts,
 * and DrillThroughTable. Zero SQL, zero external CDN. */
import { useEffect, useMemo, useState } from "react";
import {
  isDamagedCondition,
  naturalCompare,
  useAnalytics,
  type RegisterOptions,
} from "../core/ports";
import { humanLabel } from "../core/ports/facades/labels";
import { packStorageKey } from "../core/ports/facades/packScope";
import {
  DistributionBars,
  ParetoChart,
  StackedVarianceChart,
  type ParetoDatum,
  type VarianceDatum,
} from "./charts";
import { DrillThroughTable } from "./DrillThroughTable";
import { KpiStrip } from "./KpiStrip";
import { SlicerBar } from "./SlicerBar";
import {
  EMPTY_SLICERS,
  PRESET_BOOKMARKS,
  hasAnySlicer,
  type BiBookmark,
  type BiSlicers,
  type ThemePolarity,
} from "../core/ports/facades/theme";

const BOOKMARKS_KEY = "gt25-bi-bookmarks-v1";

interface Props {
  onDrillToRegister: (opts: RegisterOptions, itemId?: string | null) => void;
  onDrillToPlate: (plateId: string) => void;
  onOpenPlace: () => void;
  onSetPolarity: (polarity: ThemePolarity) => void;
}

function loadCustomBookmarks(packId: string | null | undefined): BiBookmark[] {
  if (!packId) return [];
  try {
    const raw = localStorage.getItem(packStorageKey(packId, BOOKMARKS_KEY));
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveCustomBookmarks(packId: string | null | undefined, list: BiBookmark[]): void {
  if (!packId) return;
  try {
    localStorage.setItem(packStorageKey(packId, BOOKMARKS_KEY), JSON.stringify(list));
  } catch {
    /* file:// storage is best-effort */
  }
}

export function BiDashboard({
  onDrillToRegister,
  onDrillToPlate,
  onOpenPlace,
  onSetPolarity,
}: Props) {
  const analytics = useAnalytics();
  const [slicers, setSlicers] = useState<BiSlicers>(EMPTY_SLICERS);
  const [activeBookmarkId, setActiveBookmarkId] = useState<string>("preset-all");
  const [customBookmarks, setCustomBookmarks] = useState<BiBookmark[]>(() => loadCustomBookmarks(analytics.population));

  useEffect(() => {
    setSlicers(EMPTY_SLICERS);
    setActiveBookmarkId("preset-all");
    setCustomBookmarks(loadCustomBookmarks(analytics.population));
  }, [analytics.population]);

  const allBookmarks = useMemo(() => {
    const isMt = /motor[-_ ]?t|^mt$/i.test(String(analytics.population ?? ""));
    const filteredPresets = PRESET_BOOKMARKS.filter((bm) => isMt || bm.id !== "preset-mt-clean");
    return [...filteredPresets, ...customBookmarks];
  }, [analytics.population, customBookmarks]);

  const updateSlicer = <K extends keyof BiSlicers>(key: K, value: BiSlicers[K]) => {
    setActiveBookmarkId("");
    setSlicers((prev) => ({ ...prev, [key]: value }));
  };

  const applyBookmark = (bm: BiBookmark) => {
    setSlicers({ ...bm.slicers });
    setActiveBookmarkId(bm.id);
    if (bm.polarity) onSetPolarity(bm.polarity);
  };

  const saveBookmark = (label: string) => {
    const bm: BiBookmark = {
      id: `custom-${Date.now()}`,
      label,
      description: "Saved operator filter snapshot",
      preset: false,
      slicers: { ...slicers },
    };
    const next = [bm, ...customBookmarks].slice(0, 6);
    setCustomBookmarks(next);
    saveCustomBookmarks(analytics.population, next);
    setActiveBookmarkId(bm.id);
  };

  const resetAll = () => {
    setSlicers(EMPTY_SLICERS);
    setActiveBookmarkId("preset-all");
  };

  const filteredItems = useMemo(() => {
    const q = slicers.search.trim().toLowerCase();
    return analytics.items.filter((it) => {
      if (slicers.shortfallClass && it.shortfallClass !== slicers.shortfallClass) return false;
      if (slicers.fscGroup && it.fscGroup !== slicers.fscGroup) return false;
      if (slicers.locationBay && it.rootBayId !== slicers.locationBay) return false;
      if (slicers.unlocatedOnly && !it.unlocated) return false;
      if (slicers.conditionStatus) {
        const key = it.conditionCode || "UNSET";
        if (key !== slicers.conditionStatus) return false;
      }
      if (slicers.systemOrKit && it.systemOrKit !== slicers.systemOrKit) return false;
      if (q) {
        const hay = `${it.id} ${it.label} ${it.partNumber} ${it.nsn} ${it.systemOrKit} ${it.rootBayName}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [analytics.items, slicers]);

  const filteredShortfalls = useMemo(() => {
    const q = slicers.search.trim().toLowerCase();
    return analytics.shortfalls.filter((sf) => {
      if (slicers.shortfallClass && sf.shortfallClass !== slicers.shortfallClass) return false;
      if (slicers.fscGroup && sf.fscGroup !== slicers.fscGroup) return false;
      if (slicers.locationBay) {
        if (slicers.locationBay === "__unlocated__") {
          if (sf.locationId !== null) return false;
        } else if (sf.locationId !== slicers.locationBay && sf.locationName !== slicers.locationBay) {
          const linked = sf.itemId ? analytics.items.find((x) => x.id === sf.itemId) : undefined;
          if (!linked || linked.rootBayId !== slicers.locationBay) return false;
        }
      }
      if (slicers.unlocatedOnly && sf.locationId !== null) return false;
      if (slicers.conditionStatus) {
        const key = sf.conditionCode || "UNSET";
        if (key !== slicers.conditionStatus) return false;
      }
      if (slicers.systemOrKit && sf.systemOrKit !== slicers.systemOrKit) return false;
      if (q) {
        const hay = `${sf.id} ${sf.itemId ?? ""} ${sf.nameAsWritten} ${sf.partNumber} ${sf.systemOrKit} ${sf.shortfallClass}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [analytics.shortfalls, analytics.items, slicers]);

  const liveCounts = useMemo(() => ({
    items: filteredItems.length,
    located: filteredItems.filter((i) => !i.unlocated).length,
    unlocated: filteredItems.filter((i) => i.unlocated).length,
    shortfalls: filteredShortfalls.length,
    awaitingOrder: filteredShortfalls.filter((s) => s.shortfallClass.toLowerCase().replace(/_/g, "-") === "awaiting-order").length,
    missingStatus: filteredShortfalls.filter((s) => s.shortfallClass === "missing_status").length,
    countVsDesign: filteredShortfalls.filter((s) => s.shortfallClass === "count_vs_design").length,
    shippedZero: filteredShortfalls.filter((s) => s.shortfallClass === "shipped_zero").length,
    damaged: filteredItems.filter((i) => isDamagedCondition(i.conditionCode)).length,
    pairedQty: filteredItems.filter((i) => i.qtyOnHandNum !== null && i.qtyRequiredNum !== null).length,
  }), [filteredItems, filteredShortfalls]);

  const shortfallPareto = useMemo<ParetoDatum[]>(() => {
    const counts = new Map<string, number>();
    for (const sf of filteredShortfalls) {
      const key = sf.systemOrKit || "(No system stated)";
      counts.set(key, (counts.get(key) ?? 0) + 1);
    }
    return [...counts.entries()]
      .map(([key, count]) => ({ key, label: key, count }))
      .sort((a, b) => b.count - a.count || naturalCompare(a.label, b.label));
  }, [filteredShortfalls]);

  const unlocatedPareto = useMemo<ParetoDatum[]>(() => {
    const counts = new Map<string, number>();
    for (const it of filteredItems) {
      if (!it.unlocated) continue;
      counts.set(it.systemOrKit, (counts.get(it.systemOrKit) ?? 0) + 1);
    }
    return [...counts.entries()]
      .map(([key, count]) => ({ key, label: key, count }))
      .sort((a, b) => b.count - a.count || naturalCompare(a.label, b.label));
  }, [filteredItems]);

  const varianceBars = useMemo<VarianceDatum[]>(() => (
    filteredItems
      .filter((i) => i.qtyOnHandNum !== null && i.qtyRequiredNum !== null)
      .map((i) => ({
        id: i.id,
        label: i.label,
        onHand: i.qtyOnHandNum as number,
        required: i.qtyRequiredNum as number,
      }))
      .sort((a, b) => (b.required - b.onHand) - (a.required - a.onHand))
  ), [filteredItems]);

  const sfClassDist = useMemo(() => {
    const map = new Map<string, number>();
    for (const sf of filteredShortfalls) {
      map.set(sf.shortfallClass, (map.get(sf.shortfallClass) ?? 0) + 1);
    }
    const palette: Record<string, string> = {
      missing_status: "var(--bi-bar-1)",
      awaiting_order: "var(--bi-bar-3)",
      count_vs_design: "var(--bi-bar-4)",
      shipped_zero: "var(--bi-bar-2)",
    };
    return [...map.entries()]
      .map(([key, count]) => ({
        key,
        label: humanLabel(key) || "Unknown",
        count,
        color: palette[key] ?? "var(--bi-bar-1)",
      }))
      .sort((a, b) => b.count - a.count || naturalCompare(a.label, b.label));
  }, [filteredShortfalls]);

  const fscDist = useMemo(() => {
    const map = new Map<string, number>();
    for (const it of filteredItems) {
      map.set(it.fscGroup, (map.get(it.fscGroup) ?? 0) + 1);
    }
    return [...map.entries()]
      .map(([key, count]) => ({
        key,
        label: key === "Unassigned" ? "Unassigned FSC" : `FSC ${key}`,
        count,
        color: key === "Unassigned" ? "var(--bi-ink-muted)" : "var(--bi-bar-1)",
      }))
      .sort((a, b) => {
        if (a.key === "Unassigned") return 1;
        if (b.key === "Unassigned") return -1;
        return b.count - a.count || naturalCompare(a.label, b.label);
      })
      .slice(0, 7);
  }, [filteredItems]);

  if (!analytics.ready) {
    return (
      <section className="bi-card">
        <h2 className="bi-card-title">Readiness Analytics Dashboard</h2>
        <p className="bi-card-sub">
          <div className="bi-empty-cta"><span>Import a pack to view KPIs</span><Button size="compact" className="amv-mini-btn bi-import-pack-btn" onClick={() => document.querySelector<HTMLInputElement>('input[type="file"]')?.click()}>Import Pack</Button></div>
        </p>
      </section>
    );
  }

  const currentRegisterOptions = (): RegisterOptions => ({
    shortfallClass: slicers.shortfallClass,
    fscGroup: slicers.fscGroup,
    locationId: slicers.locationBay,
    conditionStatus: slicers.conditionStatus,
    unlocatedOnly: slicers.unlocatedOnly,
    search: slicers.search || null,
  });

  const drillRows = [...filteredItems]
    .sort((a, b) => {
      const sa = a.shortfallClass ? 0 : 1;
      const sb = b.shortfallClass ? 0 : 1;
      if (sa !== sb) return sa - sb;
      return naturalCompare(a.id, b.id);
    })
    .slice(0, 40);

  return (
    <div className="bi-dashboard">
      <SlicerBar
        slicers={slicers}
        bookmarks={allBookmarks}
        activeBookmarkId={activeBookmarkId}
        shortfallClasses={analytics.shortfallClasses}
        fscGroups={analytics.fscGroups}
        locationBays={analytics.locationBays}
        conditionStatuses={analytics.conditionStatuses}
        baselineShortfalls={analytics.baseline.shortfalls}
        onUpdateSlicer={updateSlicer}
        onApplyBookmark={applyBookmark}
        onSaveBookmark={saveBookmark}
        onResetAll={resetAll}
      />

      <KpiStrip
        live={liveCounts}
        baseline={analytics.baseline}
        isFiltered={hasAnySlicer(slicers)}
        classCount={analytics.shortfallClasses.length}
        unlocatedOnly={slicers.unlocatedOnly}
        activeShortfallClass={slicers.shortfallClass}
        activeCondition={slicers.conditionStatus}
        onDrillRegister={() => onDrillToRegister(currentRegisterOptions())}
        onToggleUnlocated={() => updateSlicer("unlocatedOnly", !slicers.unlocatedOnly)}
        onOpenPlace={onOpenPlace}
        onToggleAwaitingOrder={() =>
          updateSlicer(
            "shortfallClass",
            slicers.shortfallClass === "awaiting_order" ? null : "awaiting_order"
          )
        }
        onToggleDamaged={() =>
          updateSlicer("conditionStatus", slicers.conditionStatus === "D" ? null : "D")
        }
      />

      <section className="bi-chart-grid" aria-label="Readiness analytics charts">
        <article className="bi-card">
          <div className="bi-card-head">
            <h2 className="bi-card-title">Shortfall Pareto (80/20 Focus)</h2>
            <span className="bi-card-sub">
              By system ({liveCounts.shortfalls})
            </span>
          </div>
          <ParetoChart
            data={shortfallPareto}
            barColor="var(--bi-bar-2)"
            activeKey={slicers.systemOrKit}
            onSelect={(key) => updateSlicer("systemOrKit", slicers.systemOrKit === key ? null : key)}
            emptyText="No shortfalls in slice"
            chartTitle="Shortfall Pareto chart ranking systems driving shortfalls"
          />
        </article>

        {(liveCounts.unlocated > 0 || unlocatedPareto.length > 0) && (
          <article className="bi-card">
            <div className="bi-card-head">
              <h2 className="bi-card-title">Unlocated Items Pareto (80/20 Focus)</h2>
              <span className="bi-card-sub">
                {liveCounts.unlocated.toLocaleString()} unlocated by system/container - click to filter
              </span>
            </div>
            <ParetoChart
              data={unlocatedPareto}
              barColor="var(--bi-bar-1)"
              activeKey={slicers.systemOrKit}
              onSelect={(key) => updateSlicer("systemOrKit", slicers.systemOrKit === key ? null : key)}
              emptyText="No unlocated items in the active slice."
              chartTitle="Unlocated items Pareto chart ranking systems driving unlocated inventory"
            />
          </article>
        )}

        {varianceBars.length > 0 && (
          <article className="bi-card">
            <div className="bi-card-head">
              <h2 className="bi-card-title">On-Hand vs. Required Variance</h2>
              <span className="bi-card-sub">
                {varianceBars.length} paired item(s) - click bar to inspect in Register
              </span>
            </div>
            <StackedVarianceChart
              data={varianceBars}
              onSelect={(itemId) => onDrillToRegister(currentRegisterOptions(), itemId)}
            />
          </article>
        )}

        <article className="bi-card">
          <div className="bi-card-head">
            <h2 className="bi-card-title">Shortfall Class &amp; FSC Breakdown</h2>
            <span className="bi-card-sub">Click any bar to cross-filter dashboard</span>
          </div>
          <div className="columns gc4-gap-10">
            <div>
              <div className="bi-section-label gc4-mb-6">Shortfall Class</div>
              <DistributionBars
                items={sfClassDist}
                activeKey={slicers.shortfallClass}
                onSelect={(k) => updateSlicer("shortfallClass", slicers.shortfallClass === k ? null : k)}
                emptyText="0 shortfalls in slice"
              />
            </div>
            <div>
              <div className="bi-section-label gc4-mb-6">Top FSC Groups</div>
              <DistributionBars
                items={fscDist}
                activeKey={slicers.fscGroup}
                onSelect={(k) => updateSlicer("fscGroup", slicers.fscGroup === k ? null : k)}
                emptyText="No FSC rows in slice"
              />
            </div>
          </div>
        </article>
      </section>

      <DrillThroughTable
        totalFilteredItems={filteredItems.length}
        totalFilteredShortfalls={filteredShortfalls.length}
        rows={drillRows}
        onOpenFilteredRegister={() => onDrillToRegister(currentRegisterOptions())}
        onInspectItem={(id) => onDrillToRegister(currentRegisterOptions(), id)}
        onInspectPlate={onDrillToPlate}
      />
    </div>
  );
}
