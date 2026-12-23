/** Leaf-Normalized Bay Density Heat-Map for G-C4 Readiness Ops.
 * Explicitly non-metric schematic zone grid - zero fabricated GPS or floorplans.
 * Strictly zero SQL. */
import { useMemo } from "react";
import type { AnalyticsPort } from "../../../core/ports";
import { Button } from "../../../ui";

export interface BayHeatmapTabProps {
  analytics: AnalyticsPort;
  onOpenPlace: () => void;
}

interface HeatCell {
  id: string;
  name: string;
  shortName: string;
  count: number;
  shortfalls: number;
  unlocated: boolean;
  tier: "t0" | "t1" | "t2" | "t3" | "fault";
}

function shortBayLabel(raw: string): string {
  const s = raw.trim();
  const f70 = s.match(/F70\s+container\s*\((?:sheet\s*(\d+))/i);
  if (f70) return `F70 (Sheet ${f70[1]})`;
  if (/VIPIR-L204/i.test(s)) return "VIPIR-L204 Kit";
  if (/DCP-F83.*Pelican/i.test(s)) return "DCP-F83 (Pelican)";
  if (/Grey Banding Tools/i.test(s)) return "Grey Banding Tools";
  if (/Black Toolbox 1/i.test(s)) return "Black Toolbox 1";
  return s.length > 22 ? `${s.slice(0, 20).trim()}…` : s;
}

export function BayHeatmapTab({ analytics, onOpenPlace }: BayHeatmapTabProps) {
  const cells = useMemo<HeatCell[]>(() => {
    const map = new Map<string, { name: string; count: number; shortfalls: number; unlocated: boolean }>();
    for (const it of analytics.items) {
      const key = it.unlocated ? "__unlocated__" : it.rootBayId;
      const cur = map.get(key) ?? {
        name: it.unlocated ? "No location assigned (Tray)" : it.rootBayName,
        count: 0,
        shortfalls: 0,
        unlocated: it.unlocated,
      };
      cur.count += 1;
      if (it.shortfallClass) cur.shortfalls += 1;
      map.set(key, cur);
    }

    const leafValues = Array.from(map.values()).filter((v) => !v.unlocated).map((v) => v.count);
    const maxLeaf = Math.max(1, ...leafValues);

    return Array.from(map.entries())
      .map(([id, v]): HeatCell => {
        const ratio = v.unlocated ? 1 : v.count / maxLeaf;
        let tier: HeatCell["tier"] = "t0";
        if (v.shortfalls > 0) tier = "fault";
        else if (ratio >= 0.65) tier = "t3";
        else if (ratio >= 0.3) tier = "t2";
        else if (ratio > 0) tier = "t1";
        return {
          id,
          name: v.name,
          shortName: shortBayLabel(v.name),
          count: v.count,
          shortfalls: v.shortfalls,
          unlocated: v.unlocated,
          tier,
        };
      })
      .sort((a, b) => Number(a.unlocated) - Number(b.unlocated) || b.shortfalls - a.shortfalls || b.count - a.count);
  }, [analytics]);

  const unlocatedTray = cells.find((c) => c.unlocated);
  const locatedBays = cells.filter((c) => !c.unlocated);

  return (
    <section className="bi-card" aria-label="Leaf-normalized bay density heat-map">
      <div className="bi-card-head">
        <div>
          <h2 className="bi-card-title">Schematic Zone Grid - Bay Density Heat-Map</h2>
          <p className="bi-card-sub">
            Non-metric schematic layout normalized against max located leaf bay ({locatedBays.length} located bay
            {locatedBays.length === 1 ? "" : "s"}).
          </p>
        </div>
        <Button className="bi-nav-btn" onClick={onOpenPlace}>
          Open Place &rarr;
        </Button>
      </div>

      {unlocatedTray && (
        <div className="gc4-tray-banner">
          <div>
            <strong>Overflow Stash Tray (Strictly Separated):</strong> {unlocatedTray.count.toLocaleString()} unlocated items
            {unlocatedTray.shortfalls > 0 ? ` (${unlocatedTray.shortfalls} shortfall items)` : ""}
          </div>
          <Button className="bi-link-btn" onClick={onOpenPlace}>Inspect tray &rarr;</Button>
        </div>
      )}

      <div className="gc4-heatmap-grid">
        {locatedBays.map((cell) => (
          <Button
            key={cell.id}
            type="button"
            className={`gc4-heat-tile ${cell.tier}`}
            onClick={onOpenPlace}
            title={`${cell.name}: ${cell.count} items, ${cell.shortfalls} shortfalls`}
          >
            <div className="gc4-heat-name">{cell.shortName}</div>
            <div className="gc4-heat-count">{cell.count.toLocaleString()}</div>
            <div className="gc4-heat-meta">
              {cell.shortfalls > 0 ? `${cell.shortfalls} shortfall${cell.shortfalls === 1 ? "" : "s"}` : "nominal"}
            </div>
          </Button>
        ))}
        {locatedBays.length === 0 && (
          <div className="bi-empty compact">No located bays in this pack.</div>
        )}
      </div>

      <div className="gc4-heat-legend">
        <span><i className="gc4-swatch t1" /> Low density</span>
        <span><i className="gc4-swatch t2" /> Moderate density</span>
        <span><i className="gc4-swatch t3" /> High density</span>
        <span><i className="gc4-swatch fault" /> Active shortfall bay</span>
      </div>
    </section>
  );
}
