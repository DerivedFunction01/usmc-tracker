import { useState, type ReactNode } from "react";
import { SectionTabs } from "../layout/SectionTabs";
import { SegmentedControl } from "../layout/SegmentedControl";
import { MAP_MODE_LABELS, MAP_PICTURE_LABELS } from "../../core/ports/facades/labels";

export type MapPictureKind = "media" | "graph";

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
  mode?: MapViewMode;
  onModeChange?: (mode: MapViewMode) => void;
  modes?: readonly MapViewMode[];
  /** Board mode: the place's own tiles. */
  tiles?: readonly MapTile[];
  onTileSelect?: (id: string) => void;
  /** Walk mode content (the spatial graph walk). */
  walk?: ReactNode;
  /** Picture mode content (the place's media). */
  picture?: ReactNode;
  /** The graph rendering: a mode of the picture, never a separate
   * tab or destination. Where it stands, the picture carries its
   * own mode control (Picture, Graph). */
  graph?: ReactNode;
  ariaLabel?: string;
}

/**
 * A place rendered three ways under one member: tile board, spatial
 * walk, pictures, with the graph as a mode of the picture. The
 * standings switch is the kit's underline tab bar (standings take
 * the tab bar under the interior grammar); the picture's own kind
 * toggle (media, graph) is a mode inside the standing and keeps
 * the kit SegmentedControl. The unlocated tray is a tile of its
 * own, never merged into a place.
 */
export function MapView({
  mode = "board",
  onModeChange,
  modes = ["board", "walk", "picture"],
  tiles = [],
  onTileSelect,
  walk,
  picture,
  graph,
  ariaLabel = "Place view",
}: MapViewProps) {
  const [pictureKind, setPictureKind] = useState<MapPictureKind>("media");
  return (
    <div className="ui-mapview" aria-label={ariaLabel}>
      {modes.length > 1 && onModeChange && (
        <SectionTabs
          ariaLabel="Place standings"
          tabs={modes.map((m) => ({ id: m, label: MAP_MODE_LABELS[m] }))}
          activeId={mode}
          onSelect={(id) => onModeChange(id as MapViewMode)}
        />
      )}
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
      {mode === "picture" && (
        <div className="ui-mapview-picture">
          {graph && (
            <SegmentedControl
              ariaLabel="Picture mode"
              options={(["media", "graph"] as const).map((k) => ({
                value: k,
                label: MAP_PICTURE_LABELS[k],
              }))}
              value={pictureKind}
              onChange={setPictureKind}
            />
          )}
          {graph && pictureKind === "graph" ? graph : picture}
        </div>
      )}
    </div>
  );
}
