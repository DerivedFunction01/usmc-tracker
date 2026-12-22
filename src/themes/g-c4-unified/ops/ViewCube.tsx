/** Branch A - Compact 64x64px hairline SVG ViewCube + Lock Orbit toggle (G-C4 v2.1).
 * Zero CDN, zero glow/particles, ortho/iso snaps, touch-safe orbit lock for 390px. */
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
        {lockOrbit ? <Lock size={11} aria-hidden="true" /> : <Unlock size={11} aria-hidden="true" />}
        <span>{lockOrbit ? "Locked" : "Orbit"}</span>
      </button>

      <svg
        width="64"
        height="64"
        viewBox="0 0 64 66"
        className="vc-svg"
        data-testid="viewcube-svg"
        role="group"
        aria-label="Orientation cube presets"
      >
        {/* Isometric Top face */}
        <polygon
          points="32,8 52,18 32,28 12,18"
          className={`vc-face${activePreset === "top" ? " active" : ""}`}
          data-testid="viewcube-face-top"
          role="button"
          tabIndex={0}
          aria-label="Snap to Top view"
          onClick={() => onSnapPreset("top")}
          onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onSnapPreset("top"); } }}
        />
        <text x="32" y="20.5" textAnchor="middle" className="vc-label" pointerEvents="none">TOP</text>

        {/* Isometric Front-Left face */}
        <polygon
          points="12,18 32,28 32,48 12,38"
          className={`vc-face${activePreset === "front" ? " active" : ""}`}
          data-testid="viewcube-face-front"
          role="button"
          tabIndex={0}
          aria-label="Snap to Front view"
          onClick={() => onSnapPreset("front")}
          onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onSnapPreset("front"); } }}
        />
        <text x="22" y="36" textAnchor="middle" className="vc-label" pointerEvents="none">FRT</text>

        {/* Isometric Side-Right face */}
        <polygon
          points="32,28 52,18 52,38 32,48"
          className={`vc-face${activePreset === "side" ? " active" : ""}`}
          data-testid="viewcube-face-side"
          role="button"
          tabIndex={0}
          aria-label="Snap to Side view"
          onClick={() => onSnapPreset("side")}
          onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onSnapPreset("side"); } }}
        />
        <text x="42" y="36" textAnchor="middle" className="vc-label" pointerEvents="none">SIDE</text>

        {/* Corner ISO snap (larger transparent hit target preserves legibility) */}
        <g
          className="vc-iso-action"
          data-testid="viewcube-face-iso"
          role="button"
          tabIndex={0}
          aria-label="Snap to Isometric view"
          onClick={() => onSnapPreset("iso")}
          onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onSnapPreset("iso"); } }}
        >
          <circle cx="32" cy="28" r="10" fill="transparent" stroke="none" />
          <circle
            cx="32"
            cy="28"
            r="4.5"
            className={`vc-corner${activePreset === "iso" ? " active" : ""}`}
            pointerEvents="none"
          />
        </g>

        {/* Quick REAR / FIT bottom row */}
        <g
          className="vc-mini-action"
          data-testid="viewcube-face-rear"
          role="button"
          tabIndex={0}
          aria-label="Snap to Rear view"
          onClick={() => onSnapPreset("rear")}
          onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onSnapPreset("rear"); } }}
        >
          <rect x="6" y="49" width="26" height="16" rx="1" className={`vc-pill${activePreset === "rear" ? " active" : ""}`} />
          <text x="18" y="59.5" textAnchor="middle" className="vc-sub">REAR</text>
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
          <rect x="34" y="49" width="26" height="16" rx="1" className="vc-pill" />
          <text x="46" y="59.5" textAnchor="middle" className="vc-sub">FIT</text>
        </g>
      </svg>
    </div>
  );
}
