/** Reusable accessible progressive-disclosure HelpPopover (?) and Kbd pill (G-C4 v3.8.0 / checkpoint-016). */
import { useEffect, useId, useRef, useState, type ReactNode } from "react";

export interface HelpPopoverProps {
  /** Short accessible label, e.g. "Smart Paste help". */
  label: string;
  /** Brief popover body (15 to 40 words). */
  children: ReactNode;
  /** Preferred horizontal alignment relative to trigger button. */
  align?: "left" | "right";
  /** Optional test ID for Playwright verification. */
  testId?: string;
}

export function HelpPopover({ label, children, align = "left", testId }: HelpPopoverProps) {
  const [open, setOpen] = useState(false);
  const [effectiveAlign, setEffectiveAlign] = useState<"left" | "right">(align);
  const panelId = useId();
  const wrapRef = useRef<HTMLSpanElement | null>(null);
  const btnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (ev: KeyboardEvent) => {
      if (ev.key === "Escape") {
        setOpen(false);
        btnRef.current?.focus();
      }
    };
    const onDown = (ev: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(ev.target as Node)) {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onDown);
    };
  }, [open]);

  return (
    <span className="help-pop-wrap" ref={wrapRef}>
      <button
        ref={btnRef}
        type="button"
        className="help-pop-btn"
        aria-label={label}
        aria-expanded={open}
        aria-controls={panelId}
        title={label}
        data-testid={testId}
        onClick={(ev) => {
          ev.stopPropagation();
          if (!open && btnRef.current) {
            const rect = btnRef.current.getBoundingClientRect();
            const spaceRight = window.innerWidth - rect.left;
            const spaceLeft = rect.right;
            if (align === "left" && spaceRight < 310 && spaceLeft > spaceRight) {
              setEffectiveAlign("right");
            } else if (align === "right" && spaceLeft < 310 && spaceRight > spaceLeft) {
              setEffectiveAlign("left");
            } else {
              setEffectiveAlign(align);
            }
          }
          setOpen((v) => !v);
        }}
      >
        ?
      </button>
      {open && (
        <div
          id={panelId}
          role="dialog"
          aria-label={label}
          className={`help-pop-panel help-pop-${effectiveAlign}`}
          onClick={(ev) => ev.stopPropagation()}
        >
          {children}
        </div>
      )}
    </span>
  );
}

