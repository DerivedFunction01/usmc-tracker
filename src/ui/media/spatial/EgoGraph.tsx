import type { KeyboardEvent } from "react";

export interface EgoGraphNeighbour {
  edgeId: string;
  relation: string;
  relationLabel: string;
  /** An unverified-placeholder edge renders dashed. */
  placeholder: boolean;
  /** A same-as identity edge renders with the stronger stroke. */
  emphasis: boolean;
  targetKind: string;
  targetId: string;
  targetLabel: string;
}

export interface EgoGraphProps {
  centerId: string;
  centerKind: string;
  centerKindLabel: string;
  neighbours: readonly EgoGraphNeighbour[];
  onSelect?: (kind: string, id: string) => void;
  ariaLabel?: string;
}

const NODE_W = 132;
const NODE_H = 42;

/**
 * The 1-hop spatial ego graph: the selected entity at the centre,
 * its neighbours as linked nodes on an ellipse, each edge carrying
 * its relation. A node is an act: selecting it re-centres the graph
 * on that entity. The full edge list stands as the walk's table
 * reading; this is the picture's graph mode.
 */
export function EgoGraph({
  centerId,
  centerKind,
  centerKindLabel,
  neighbours,
  onSelect,
  ariaLabel,
}: EgoGraphProps) {
  const cx = 280;
  const cy = 100;
  const rx = 198;
  const ry = 70;

  const activate = (n: EgoGraphNeighbour) => onSelect?.(n.targetKind, n.targetId);
  const onKey = (n: EgoGraphNeighbour) => (e: KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      activate(n);
    }
  };

  return (
    <svg
      className="ui-egograph"
      viewBox="0 0 560 200"
      role="img"
      aria-label={ariaLabel ?? `1-hop graph around ${centerId}`}
    >
      {neighbours.map((n, idx) => {
        const angle = ((idx * 360) / Math.max(1, neighbours.length) - 90) * (Math.PI / 180);
        const nx = cx + Math.cos(angle) * rx;
        const ny = cy + Math.sin(angle) * ry;
        return (
          <line
            key={`edge-${n.edgeId}`}
            className={`ui-egograph-edge${n.emphasis ? " is-emphasis" : ""}${n.placeholder ? " is-placeholder" : ""}`}
            x1={cx}
            y1={cy}
            x2={nx}
            y2={ny}
          />
        );
      })}
      {neighbours.map((n, idx) => {
        const angle = ((idx * 360) / Math.max(1, neighbours.length) - 90) * (Math.PI / 180);
        const nx = cx + Math.cos(angle) * rx;
        const ny = cy + Math.sin(angle) * ry;
        return (
          <g
            key={`node-${n.edgeId}`}
            className="ui-egograph-node"
            role={onSelect ? "button" : undefined}
            tabIndex={onSelect ? 0 : undefined}
            aria-label={`${n.targetId}, ${n.relationLabel}, ${n.targetLabel}`}
            onClick={onSelect ? () => activate(n) : undefined}
            onKeyDown={onSelect ? onKey(n) : undefined}
          >
            <title>{n.targetLabel}</title>
            <rect
              className="ui-egograph-node-box"
              x={nx - NODE_W / 2}
              y={ny - NODE_H / 2}
              width={NODE_W}
              height={NODE_H}
              rx={5}
            />
            <text className="ui-egograph-node-id" x={nx} y={ny - 3}>
              {n.targetId}
            </text>
            <text className="ui-egograph-node-rel" x={nx} y={ny + 13}>
              {n.relationLabel}
            </text>
          </g>
        );
      })}
      <circle className="ui-egograph-ring" cx={cx} cy={cy} r={30} />
      <rect
        className="ui-egograph-center-box"
        x={cx - 66}
        y={cy - 23}
        width={132}
        height={46}
        rx={7}
      />
      <text className="ui-egograph-center-id" x={cx} y={cy - 4}>
        {centerId}
      </text>
      <text className="ui-egograph-center-kind" x={cx} y={cy + 14}>
        {centerKindLabel || centerKind}
      </text>
    </svg>
  );
}
