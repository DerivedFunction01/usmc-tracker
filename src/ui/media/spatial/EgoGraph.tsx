import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { Button } from "../../primitives/Button";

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

const NODE_W = 124;
const NODE_H = 42;

/** Below this rendered width the ellipse form's labels fall under
 * the legible floor (the 640-unit yard frame at phone width reads
 * at roughly 6 px), so the portrait axis form stands instead
 * (ZP-04, FC-29's order at the yard level). */
const PORTRAIT_FLOOR_PX = 560;

/**
 * The 1-hop spatial ego graph: the selected entity at the centre,
 * its neighbours as linked nodes, each edge carrying its
 * relation. A node is an act: selecting it re-centres the graph
 * on that entity. The full edge list stands as the walk's table
 * reading; this is the picture's graph mode.
 *
 * Two forms stand over the one model. The yard form is the whole
 * graph on an ellipse, its frame sized so no two node texts
 * intersect at the standing viewports. The portrait axis form
 * opens on the standing zone (the centre and its neighbours
 * stacked on one axis at native text size) and the whole yard
 * stands one act away behind the Show whole graph act. Which
 * form stands follows the rendered width, never a separate
 * surface.
 */
export function EgoGraph({
  centerId,
  centerKind,
  centerKindLabel,
  neighbours,
  onSelect,
  ariaLabel,
}: EgoGraphProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [yardOpen, setYardOpen] = useState(false);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const sync = () => setWidth(el.clientWidth);
    sync();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(sync);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const portrait = width > 0 && width < PORTRAIT_FLOOR_PX;
  const axisForm = portrait && !yardOpen;

  const activate = (n: EgoGraphNeighbour) => onSelect?.(n.targetKind, n.targetId);
  const onKey = (n: EgoGraphNeighbour) => (e: KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      activate(n);
    }
  };

  const nodeGroup = (n: EgoGraphNeighbour, nx: number, ny: number, w: number) => (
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
        x={nx - w / 2}
        y={ny - NODE_H / 2}
        width={w}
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

  if (axisForm) {
    const rowStep = 54;
    const firstRowY = 92;
    const height = firstRowY + Math.max(0, neighbours.length - 1) * rowStep + 34;
    return (
      <div className="ui-egograph-wrap" ref={wrapRef}>
        <div className="ui-form-row">
          <Button size="compact" variant="secondary" onClick={() => setYardOpen(true)}>
            Show whole graph
          </Button>
        </div>
        <svg
          className="ui-egograph"
          data-testid="egograph"
          data-form="axis"
          viewBox={`0 0 360 ${height}`}
          role="img"
          aria-label={ariaLabel ?? `1-hop graph around ${centerId}`}
        >
          {neighbours.map((n, idx) => (
            <line
              key={`edge-${n.edgeId}`}
              className={`ui-egograph-edge${n.emphasis ? " is-emphasis" : ""}${n.placeholder ? " is-placeholder" : ""}`}
              x1={180}
              y1={54}
              x2={180}
              y2={firstRowY + idx * rowStep - NODE_H / 2}
            />
          ))}
          {neighbours.map((n, idx) => nodeGroup(n, 180, firstRowY + idx * rowStep, 300))}
          <rect className="ui-egograph-center-box" x={30} y={8} width={300} height={46} rx={7} />
          <text className="ui-egograph-center-id" x={180} y={29}>
            {centerId}
          </text>
          <text className="ui-egograph-center-kind" x={180} y={47}>
            {centerKindLabel || centerKind}
          </text>
        </svg>
      </div>
    );
  }

  const cx = 320;
  const cy = 140;
  const rx = 235;
  const ry = 100;
  return (
    <div className="ui-egograph-wrap" ref={wrapRef}>
      {portrait && (
        <div className="ui-form-row">
          <Button size="compact" variant="secondary" onClick={() => setYardOpen(false)}>
            Standing zone
          </Button>
        </div>
      )}
      <svg
        className="ui-egograph"
        data-testid="egograph"
        data-form="yard"
        viewBox="0 0 640 280"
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
          return nodeGroup(n, nx, ny, NODE_W);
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
    </div>
  );
}
