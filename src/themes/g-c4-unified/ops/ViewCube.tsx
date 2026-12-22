/** Branch A - Crisp hairline SVG ViewCube + Lock Orbit toggle (G-C4 v3.15.0).
 * Zero CDN, zero glow/particles, >=10px effective SVG labels, touch-safe 44px controls. */
import { Lock, Unlock } from "lucide-react";
import type { Preset } from "./viewerMath";

export interface ViewCubeProps {
  activePreset: Preset;
  lockOrbit: boolean;
  onSnapPreset: (p: Preset) => void;
  onFit: () => void;
  onToggleLockOrbit: () => void;
}

export function ViewCube({
  activePreset,
  lockOrbit,
  onSnapPreset,
  onFit,
  onToggleLockOrbit,
}: ViewCubeProps) {
  return (
    <div className="vc-wrap" data-testid="viewcube-widget" aria-label="3D ViewCube orientation control">
      <button
        type="button"
        className={`vc-lock-btn${lockOrbit ? " active" : ""}`}
        data-testid="viewer-lock-orbit-btn"
        aria-pressed={lockOrbit}
        onClick={onToggleLockOrbit}
        title={lockOrbit ? "Orbit locked for touch/scroll" : "Lock 3D orbit"}
      >
        {lockOrbit ? <Lock size={13} aria-hidden="true" /> : <Unlock size={13} aria-hidden="true" />}
        <span>{lockOrbit ? "Locked" : "Orbit"}</span>
      </button>

      <svg
        width="92"
        height="72"
        viewBox="0 0 100 76"
        className="vc-svg"
        data-testid="viewcube-svg"
        role="group"
        aria-label="Orientation cube presets"
      >
        {/* Isometric Top face */}
        <polygon
          points="50,6 88,24 50,42 12,24"
          className={`vc-face${activePreset === "top" ? " active" : ""}`}
          data-testid="viewcube-face-top"
          role="button"
          tabIndex={0}
          aria-label="Snap to Top view"
          onClick={() => onSnapPreset("top")}
          onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onSnapPreset("top"); } }}
        />
        <text x="50" y="28" textAnchor="middle" className="vc-label" pointerEvents="none">TOP</text>

        {/* Isometric Front-Left face */}
        <polygon
          points="12,24 50,42 50,72 12,54"
          className={`vc-face${activePreset === "front" ? " active" : ""}`}
          data-testid="viewcube-face-front"
          role="button"
          tabIndex={0}
          aria-label="Snap to Front view"
          onClick={() => onSnapPreset("front")}
          onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onSnapPreset("front"); } }}
        />
        <text x="31" y="53" textAnchor="middle" className="vc-label" pointerEvents="none">FRT</text>

        {/* Isometric Side-Right face */}
        <polygon
          points="50,42 88,24 88,54 50,72"
          className={`vc-face${activePreset === "side" ? " active" : ""}`}
          data-testid="viewcube-face-side"
          role="button"
          tabIndex={0}
          aria-label="Snap to Side view"
          onClick={() => onSnapPreset("side")}
          onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onSnapPreset("side"); } }}
        />
        <text x="69" y="53" textAnchor="middle" className="vc-label" pointerEvents="none">SIDE</text>

        {/* Corner ISO snap positioned on top vertex so FRT/SIDE labels stay unobstructed */}
        <g
          className="vc-iso-action"
          data-testid="viewcube-face-iso"
          role="button"
          tabIndex={0}
          aria-label="Snap to Isometric view"
          onClick={() => onSnapPreset("iso")}
          onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onSnapPreset("iso"); } }}
        >
          <circle cx="50" cy="6" r="12" fill="transparent" stroke="none" />
          <circle
            cx="50"
            cy="6"
            r="4"
            className={`vc-corner${activePreset === "iso" ? " active" : ""}`}
            pointerEvents="none"
          />
        </g>
      </svg>

      <div className="vc-action-row" role="group" aria-label="Quick camera presets">
        <button
          type="button"
          className={`vc-action-btn${activePreset === "rear" ? " active" : ""}`}
          data-testid="viewcube-face-rear"
          aria-label="Snap to Rear view"
          onClick={() => onSnapPreset("rear")}
        >
          REAR
        </button>
        <button
          type="button"
          className="vc-action-btn"
          data-testid="viewcube-fit-btn"
          aria-label="Fit model to viewport"
          onClick={onFit}
        >
          FIT
        </button>
      </div>
    </div>
  );
}
