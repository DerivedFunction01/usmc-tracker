/** Branch B - 390px-only 5-wedge radial quick-action menu (G-C4 v2.1).
 * Touch-safe 44px+ targets, muted in NVG, zero audio/glow/particles, hairline CAD chrome. */
import { useState } from "react";
import { createPortal } from "react-dom";
import { Compass, Flag, MapPin, RotateCcw, ArrowUpRight, Plus, X } from "lucide-react";

export type RadialActionId = "issue" | "return" | "flag_fod" | "inspect" | "pin";

export interface RadialQuickMenuProps {
  onAction: (action: RadialActionId) => void;
  lastActionLabel?: string | null;
}

const WEDGES: Array<{
  id: RadialActionId;
  label: string;
  angleDeg: number;
  icon: typeof Compass;
}> = [
  { id: "issue", label: "Issue", angleDeg: -90, icon: ArrowUpRight },
  { id: "return", label: "Return", angleDeg: -18, icon: RotateCcw },
  { id: "flag_fod", label: "Flag FOD", angleDeg: 54, icon: Flag },
  { id: "inspect", label: "Inspect", angleDeg: 126, icon: Compass },
  { id: "pin", label: "Pin", angleDeg: 198, icon: MapPin },
];

export function RadialQuickMenu({ onAction, lastActionLabel }: RadialQuickMenuProps) {
  const [open, setOpen] = useState(false);

  const radius = 64;

  return (
    <div className="rqm-host" data-testid="radial-quick-menu-host">
      {open && typeof document !== "undefined" && createPortal(
        <>
          <div
            className="rqm-backdrop"
            aria-hidden="true"
            onClick={() => setOpen(false)}
          />
          <div
            className="rqm-ring"
            role="menu"
            aria-label="5-wedge spatial quick actions"
            data-testid="radial-quick-menu-panel"
          >
          <svg className="rqm-guide-svg" viewBox="0 0 180 180" aria-hidden="true">
            <circle cx="90" cy="90" r={radius} fill="none" stroke="var(--bi-border-strong)" strokeWidth="1" strokeDasharray="3 2" />
            {WEDGES.map((w) => {
              const rad = (w.angleDeg * Math.PI) / 180;
              const x2 = 90 + Math.cos(rad) * radius;
              const y2 = 90 + Math.sin(rad) * radius;
              return (
                <line
                  key={`spoke-${w.id}`}
                  x1="90"
                  y1="90"
                  x2={x2.toFixed(1)}
                  y2={y2.toFixed(1)}
                  stroke="var(--bi-border)"
                  strokeWidth="1"
                />
              );
            })}
          </svg>
          {WEDGES.map((w) => {
            const Icon = w.icon;
            const rad = (w.angleDeg * Math.PI) / 180;
            const x = 90 + Math.cos(rad) * radius;
            const y = 90 + Math.sin(rad) * radius;
            return (
              <button
                key={w.id}
                type="button"
                role="menuitem"
                className="rqm-wedge-btn"
                data-testid={`radial-action-${w.id}`}
                style={{ left: `${x - 24}px`, top: `${y - 24}px` }}
                onClick={() => {
                  onAction(w.id);
                  setOpen(false);
                }}
              >
                <Icon size={14} aria-hidden="true" />
                <span>{w.label}</span>
              </button>
            );
          })}
          </div>
        </>,
        document.body
      )}

      {lastActionLabel && !open && (
        <span className="rqm-toast" role="status" data-testid="radial-last-action">
          {lastActionLabel}
        </span>
      )}

      <button
        type="button"
        className={`rqm-trigger${open ? " active" : ""}`}
        data-testid="radial-menu-trigger"
        aria-expanded={open}
        aria-label={open ? "Close quick actions" : "Open 5-wedge quick actions"}
        onClick={() => setOpen((v) => !v)}
      >
        {open ? <X size={18} aria-hidden="true" /> : <Plus size={18} aria-hidden="true" />}
      </button>
    </div>
  );
}
