import { useRef, useState, type ReactNode } from "react";
import { Maximize, Minus, Plus } from "lucide-react";
import { Button } from "../primitives/Button";

export interface ZoomStageProps {
  children: ReactNode;
  ariaLabel: string;
  className?: string;
  min?: number;
  max?: number;
  step?: number;
}

function clamp(v: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, v));
}

/**
 * The shared zoom stage: one scale and pan state, button and drag
 * forms, a percentage readout, and a reset act. Plates render their
 * raster on it; the media and model viewers carry the same law in
 * their own stages.
 */
export function ZoomStage({
  children,
  ariaLabel,
  className = "",
  min = 0.5,
  max = 4,
  step = 0.25,
}: ZoomStageProps) {
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const dragRef = useRef<{ startX: number; startY: number; panX: number; panY: number } | null>(null);

  const reset = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  return (
    <div className={`ui-zoomstage ${className}`.trim()}>
      <div
        className="ui-zoomstage-viewport"
        role="img"
        aria-label={ariaLabel}
        onPointerDown={(e) => {
          if (zoom <= 1) return;
          dragRef.current = { startX: e.clientX, startY: e.clientY, panX: pan.x, panY: pan.y };
          (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
        }}
        onPointerMove={(e) => {
          const drag = dragRef.current;
          if (!drag) return;
          setPan({ x: drag.panX + (e.clientX - drag.startX), y: drag.panY + (e.clientY - drag.startY) });
        }}
        onPointerUp={() => {
          dragRef.current = null;
        }}
      >
        <div
          className="ui-zoomstage-content"
          style={{ transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})` }}
        >
          {children}
        </div>
      </div>
      <div className="ui-zoomstage-bar">
        <Button size="compact" onClick={() => setZoom((z) => clamp(z - step, min, max))} aria-label="Zoom out">
          <Minus size={14} aria-hidden="true" />
        </Button>
        <span className="ui-zoomstage-pct ui-tnum">{Math.round(zoom * 100)}%</span>
        <Button size="compact" onClick={() => setZoom((z) => clamp(z + step, min, max))} aria-label="Zoom in">
          <Plus size={14} aria-hidden="true" />
        </Button>
        <Button size="compact" onClick={reset} aria-label="Reset zoom">
          <Maximize size={14} aria-hidden="true" />
        </Button>
      </div>
    </div>
  );
}
