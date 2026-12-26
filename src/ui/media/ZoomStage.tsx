import { useRef, useState, type ReactNode } from "react";
import { ZoomCluster, clampViewerZoom } from "./ViewerChrome";

export interface ZoomStageProps {
  children: ReactNode;
  ariaLabel: string;
  className?: string;
}

/**
 * The shared zoom stage: one scale and pan state, drag pan, and the
 * viewer chrome kit's ZoomCluster as its one zoom display, under
 * the kit's one zoom law. Plates and photographs render on it.
 */
export function ZoomStage({ children, ariaLabel, className = "" }: ZoomStageProps) {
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
        <ZoomCluster zoom={zoom} onZoomChange={(z) => setZoom(clampViewerZoom(z))} onReset={reset} />
      </div>
    </div>
  );
}
