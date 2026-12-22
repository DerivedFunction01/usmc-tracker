/** Branch A - Crisp hairline SVG ViewCube + Lock Orbit toggle (G-C4 v3.11.0).
 * Zero CDN, zero glow/particles, >=10px effective SVG labels, touch-safe 44px orbit lock. */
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
        width="100"
        height="100"
        viewBox="0 0 100 104"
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
          <circle cx="50" cy="6" r="10" fill="transparent" stroke="none" />
          <circle
            cx="50"
            cy="6"
            r="4"
            className={`vc-corner${activePreset === "iso" ? " active" : ""}`}
            pointerEvents="none"
          />
        </g>

        {/* Quick REAR / FIT bottom row with >=10px effective label font */}
        <g
          className="vc-mini-action"
          data-testid="viewcube-face-rear"
          role="button"
          tabIndex={0}
          aria-label="Snap to Rear view"
          onClick={() => onSnapPreset("rear")}
          onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onSnapPreset("rear"); } }}
        >
          <rect x="6" y="76" width="42" height="24" rx="2" className={`vc-pill${activePreset === "rear" ? " active" : ""}`} />
          <text x="27" y="92" textAnchor="middle" className="vc-sub">REAR</text>
        </g>
        <g
          className="vc-mini-action"
          data-testid="viewcube-fit-btn"
          role="button"
          tabIndex={0}
          aria-label="Fit model to viewport"
          onClick={onFit}
          onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onFit(); } }}
        >
          <rect x="52" y="76" width="42" height="24" rx="2" className="vc-pill" />
          <text x="73" y="92" textAnchor="middle" className="vc-sub">FIT</text>
        </g>
      </svg>
    </div>
  );
}
