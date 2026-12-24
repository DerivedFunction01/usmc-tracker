/* The one named-point overlay (C5): a point declared once per image
 * renders in the M31 form wherever the image is cited — an open ring
 * on the part itself, a leader line to a numbered badge standing in
 * dead space beside it, no marker covering the part it identifies.
 * The badge is the act target; selecting it selects the point's
 * entity on the consuming surface. Badge placement derives from the
 * anchor: offset past the region's edge toward the nearest corner,
 * clamped inside the frame, so the leader never crosses the part. */
export interface NamedPoint {
  id: string;
  /** The badge's number or short mark (a callout number where the
   * image carries them, else the point's index). */
  badge: string;
  /** The point's served label, for the badge's accessible name. */
  label: string;
  /** Anchor centre in normalized [0,1] image coordinates. */
  x: number;
  y: number;
  /** Region size in normalized units; the ring hugs it. */
  w?: number;
  h?: number;
  active?: boolean;
}

function badgePosition(p: NamedPoint): { bx: number; by: number } {
  const hw = (p.w ?? 0.04) / 2;
  const hh = (p.h ?? 0.04) / 2;
  const gap = 0.035;
  const bx = p.x + (p.x < 0.5 ? hw + gap : -(hw + gap));
  const by = p.y + (p.y < 0.5 ? hh + gap : -(hh + gap));
  return {
    bx: Math.min(0.97, Math.max(0.03, bx)),
    by: Math.min(0.97, Math.max(0.03, by)),
  };
}

export function NamedPointOverlay({
  points,
  onSelect,
}: {
  points: NamedPoint[];
  onSelect?: (id: string) => void;
}) {
  if (points.length === 0) return null;
  return (
    <div className="ui-np-layer" aria-label="Named points">
      <svg className="ui-np-leaders" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {points.map((p) => {
          const { bx, by } = badgePosition(p);
          return (
            <line
              key={p.id}
              x1={p.x * 100}
              y1={p.y * 100}
              x2={bx * 100}
              y2={by * 100}
              className={`ui-np-leader${p.active ? " is-active" : ""}`}
              vectorEffect="non-scaling-stroke"
            />
          );
        })}
      </svg>
      {points.map((p) => {
        const { bx, by } = badgePosition(p);
        const w = Math.max(0.028, p.w ?? 0.04);
        const h = Math.max(0.028, p.h ?? 0.04);
        return (
          <span key={p.id}>
            <span
              className={`ui-np-ring${p.active ? " is-active" : ""}`}
              style={{
                left: `${p.x * 100}%`,
                top: `${p.y * 100}%`,
                width: `${w * 100}%`,
                height: `${h * 100}%`,
              }}
              aria-hidden="true"
            />
            <button
              type="button"
              className={`ui-np-badge${p.active ? " is-active" : ""}`}
              style={{ left: `${bx * 100}%`, top: `${by * 100}%` }}
              data-point-id={p.id}
              aria-label={p.label}
              aria-pressed={p.active ?? false}
              title={p.label}
              onClick={() => onSelect?.(p.id)}
            >
              {p.badge}
            </button>
          </span>
        );
      })}
    </div>
  );
}
