/** Readiness Ops Panel combining 6 switchable sub-tabs:
 * 1. BI Pareto Analytics (G-T25)
 * 2. 5-Column Pivot Matrix (G-T26)
 * 3. Leaf-Normalized Bay Heat-Map (G-T27)
 * 4. Pack-Scoped Horizon Timeline (G-T28 / Wave A)
 * 5. Spatial Graph Explorer (D2 spatial-overlay.json)
 * 6. Corpus media_mappings Overlay (assets + coverage gaps)
 * Strictly zero SQL. */
import type { AnalyticsPort, RegisterOptions } from "../../core/ports";
import { BiDashboard } from "./BiDashboard";
import { PivotMatrixTab } from "./ops/PivotMatrixTab";
import { BayHeatmapTab } from "./ops/BayHeatmapTab";
import { HorizonTimelineTab } from "./ops/HorizonTimelineTab";
import { SpatialGraphTab } from "./ops/SpatialGraphTab";
import { MediaMappingsTab } from "./ops/MediaMappingsTab";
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
      <div className="gc4-subtab-bar" role="tablist" aria-label="Readiness Ops sub-tabs">
        {([
          ["bi", "BI Pareto"],
          ["pivot", "Pivot Matrix"],
          ["heatmap", "Bay Heat-Map"],
          ["horizon", "Horizon"],
          ["spatial", "Spatial Graph"],
          ["media", "Media Mappings"],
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

      {activeTab === "media" && (
        <MediaMappingsTab population={analytics.population} />
      )}
      </div>
    </div>
  );
}
