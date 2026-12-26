import { forwardRef } from "react";
import { Maximize2, Minimize2, Minus, Plus, RotateCcw } from "lucide-react";
import { IconButton } from "../primitives/IconButton";
import { ToolbarButton } from "../primitives/ToolbarButton";

/**
 * The viewer chrome kit: the controls every visual surface shares,
 * in one form each, under one placement and glyph law.
 *
 * - Zoom is one cluster (out, percentage readout, in, reset) under
 *   one law: 0.5 to 3.5 by steps of 0.25, the readout always
 *   standing. A surface's stage keeps its own zoom state; the
 *   cluster is the only display that state wears.
 * - Reset is RotateCcw everywhere, and resets the surface's view
 *   state (zoom and pan, or the camera) as that surface defines it.
 * - Expand is one act form (Maximize2 with its word; Minimize2
 *   with Close while expanded), standing in the row's own
 *   ToolbarButton form so it reads as one of its row, never as a
 *   different member beside it. The Maximize glyph means expand
 *   and nothing else, on every surface.
 * - Mode switches are the kit SegmentedControl; no surface rolls
 *   its own segmented pair.
 */

export const VIEWER_ZOOM_MIN = 0.5;
export const VIEWER_ZOOM_MAX = 3.5;
export const VIEWER_ZOOM_STEP = 0.25;

export function clampViewerZoom(z: number): number {
  return Math.max(VIEWER_ZOOM_MIN, Math.min(VIEWER_ZOOM_MAX, Math.round(z * 100) / 100));
}

export interface ZoomClusterProps {
  zoom: number;
  onZoomChange: (zoom: number) => void;
  onReset: () => void;
  className?: string;
  testIdPrefix?: string;
}

export function ZoomCluster({ zoom, onZoomChange, onReset, className = "", testIdPrefix }: ZoomClusterProps) {
  const tid = (name: string) => (testIdPrefix ? { "data-testid": `${testIdPrefix}-${name}` } : {});
  return (
    <div className={`ui-viewer-zoom ${className}`.trim()} role="group" aria-label="Zoom controls">
      <IconButton
        size="compact"
        icon={Minus}
        iconSize={12}
        label="Zoom out"
        {...tid("zoom-out")}
        onClick={() => onZoomChange(clampViewerZoom(zoom - VIEWER_ZOOM_STEP))}
      />
      <span className="ui-viewer-zoom-pct ui-tnum" aria-label={`Zoom ${Math.round(zoom * 100)} percent`}>
        {Math.round(zoom * 100)}%
      </span>
      <IconButton
        size="compact"
        icon={Plus}
        iconSize={12}
        label="Zoom in"
        {...tid("zoom-in")}
        onClick={() => onZoomChange(clampViewerZoom(zoom + VIEWER_ZOOM_STEP))}
      />
      <IconButton
        size="compact"
        icon={RotateCcw}
        iconSize={12}
        label="Reset view"
        {...tid("zoom-reset")}
        onClick={onReset}
      />
    </div>
  );
}

export interface ExpandButtonProps {
  expanded: boolean;
  onToggle: () => void;
  className?: string;
  testId?: string;
}

export const ExpandButton = forwardRef<HTMLButtonElement, ExpandButtonProps>(function ExpandButton(
  { expanded, onToggle, className = "", testId },
  ref,
) {
  return (
    <ToolbarButton
      ref={ref}
      icon={expanded ? Minimize2 : Maximize2}
      iconSize={14}
      className={className}
      data-testid={testId}
      label={expanded ? "Exit expanded view" : "Expand view"}
      onClick={onToggle}
    >
      {expanded ? "Close" : "Expand"}
    </ToolbarButton>
  );
});
