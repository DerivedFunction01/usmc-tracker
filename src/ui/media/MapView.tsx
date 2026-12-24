import type { ReactNode } from "react";
import { SegmentedControl } from "../layout/SegmentedControl";

export type MapViewMode = "board" | "walk" | "picture";

export interface MapTile {
  id: string;
  name: string;
  count: number;
  shortfalls: number;
  tier: "t0" | "t1" | "t2" | "t3" | "fault";
  selected?: boolean;
}

export interface MapViewProps {
  mode: MapViewMode;
  onModeChange: (mode: MapViewMode) => void;
  modes?: readonly MapViewMode[];
  /** Board mode: the place's own tiles. */
  tiles?: readonly MapTile[];
  onTileSelect?: (id: string) => void;
  /** Walk mode content (the spatial graph walk). */
  walk?: ReactNode;
  /** Picture mode content (the place's media). */
  picture?: ReactNode;
  ariaLabel?: string;
}

const MODE_LABELS: Record<MapViewMode, string> = {
  board: "Board",
  walk: "Walk",
  picture: "Picture",
};

/**
 * A place rendered three ways under one member: the board of its
 * tiles, the walk over its spatial graph, and its pictures. The mode
 * control is the kit SegmentedControl; tile density tiers come from
 * the token scale, and the unlocated tray is a tile of its own, never
 * merged into a place.
 */
export function MapView({
  mode,
  onModeChange,
  modes = ["board", "walk", "picture"],
  tiles = [],
  onTileSelect,
  walk,
  picture,
  ariaLabel = "Place view",
}: MapViewProps) {
  return (
    <div className="ui-mapview" aria-label={ariaLabel}>
      <SegmentedControl
        ariaLabel="Place mode"
        options={modes.map((m) => ({ value: m, label: MODE_LABELS[m] }))}
        value={mode}
        onChange={onModeChange}
      />
      {mode === "board" && (
        <div className="ui-mapview-board">
          {tiles.map((tile) => (
            <button
              key={tile.id}
              type="button"
              className={`ui-map-tile ${tile.tier}${tile.selected ? " is-selected" : ""}`}
              onClick={() => onTileSelect?.(tile.id)}
              title={`${tile.name}: ${tile.count} items, ${tile.shortfalls} shortfalls`}
            >
              <span className="ui-map-tile-name">{tile.name}</span>
              <span className="ui-map-tile-count ui-tnum">{tile.count.toLocaleString()}</span>
              <span className="ui-map-tile-meta">
                {tile.shortfalls > 0
                  ? `${tile.shortfalls} shortfall${tile.shortfalls === 1 ? "" : "s"}`
                  : "nominal"}
              </span>
            </button>
          ))}
          {tiles.length === 0 && <div className="ui-mapview-empty">No places in this pack.</div>}
        </div>
      )}
      {mode === "walk" && <div className="ui-mapview-walk">{walk}</div>}
      {mode === "picture" && <div className="ui-mapview-picture">{picture}</div>}
    </div>
  );
}
