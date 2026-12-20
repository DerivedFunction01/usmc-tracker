/** Readiness Ops Panel: Home's one surface, its inner views
 * switched by a row in the shell's own navigation form (Lane
 * B, N4: no second bespoke navigation stack under the
 * shell's). The views are the operator's work, named for it:
 * Overview, Shortfalls by Class, Bays, Timeline, Spatial.
 * Media stands as its own destination in the shell's model
 * (N2: one surface, one door), not as a Home sub-view.
 * Strictly zero SQL. */
import type { AnalyticsPort, RegisterOptions } from "../../core/ports";
import { BiDashboard } from "./BiDashboard";
import { PivotMatrixTab } from "./ops/PivotMatrixTab";
import { BayHeatmapTab } from "./ops/BayHeatmapTab";
import { HorizonTimelineTab } from "./ops/HorizonTimelineTab";
import { SpatialGraphTab } from "./ops/SpatialGraphTab";
import type { OpsSubTab } from "./CommandPalette";
import type { ThemePolarity } from "./types";

export interface ReadinessOpsPanelProps {
  analytics: AnalyticsPort;
  activeTab: OpsSubTab;
  onTabChange: (t: OpsSubTab) => void;
  onSetPolarity: (p: ThemePolarity) => void;
  onDrillToRegister: (opts: RegisterOptions, itemId?: string | null) => void;
  onDrillToPlate: (plateId: string) => void;
  onOpenPlace: () => void;
  onOpenSessions: () => void;
}

export function ReadinessOpsPanel({
  analytics,
  activeTab,
  onTabChange,
  onSetPolarity,
  onDrillToRegister,
  onDrillToPlate,
  onOpenPlace,
  onOpenSessions,
}: ReadinessOpsPanelProps) {
  return (
    <div className="gc4-ops-wrap">
      {/* D2 cure: the population content on these views states
       * its data basis on its face. With no pack loaded, what
       * renders is demonstration data and reads as such; with
       * a pack standing, the basis is that pack. */}
      <p className="gc4-basis-line" data-testid="home-basis-line">
        {analytics.ready
          ? `Data basis: the loaded ${analytics.population} pack (${analytics.baseline.totalItems.toLocaleString()} items).`
          : "Data basis: demonstration data. No pack is loaded."}
      </p>

      <div className="gc4-subtab-bar" role="tablist" aria-label="Home views">
        <span className="gc4-nav-group-label" aria-hidden="true">Home</span>
        {([
          ["bi", "Overview"],
          ["pivot", "Shortfalls by Class"],
          ["heatmap", "Bays"],
          ["horizon", "Timeline"],
          ["spatial", "Spatial"],
        ] as const).map(([key, label]) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={activeTab === key}
            className={`bi-nav-btn${activeTab === key ? " active" : ""}`}
            onClick={() => onTabChange(key)}
          >
            {label}
          </button>
        ))}
      </div>

      <div key={activeTab} className="gc4-panel-enter">
      {activeTab === "bi" && (
        <BiDashboard
          onDrillToRegister={onDrillToRegister}
          onDrillToPlate={onDrillToPlate}
          onOpenPlace={onOpenPlace}
          onSetPolarity={onSetPolarity}
        />
      )}

      {activeTab === "pivot" && (
        <PivotMatrixTab
          analytics={analytics}
          onDrillClass={(cls) => onDrillToRegister({ shortfallClass: cls })}
        />
      )}

      {activeTab === "heatmap" && (
        <BayHeatmapTab analytics={analytics} onOpenPlace={onOpenPlace} />
      )}

      {activeTab === "horizon" && (
        <HorizonTimelineTab analytics={analytics} onOpenSessions={onOpenSessions} />
      )}

      {activeTab === "spatial" && (
        <SpatialGraphTab population={analytics.population} />
      )}
      </div>
    </div>
  );
}
