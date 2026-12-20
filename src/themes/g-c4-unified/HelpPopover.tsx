/** Reusable accessible progressive-disclosure HelpPopover (?) and Kbd pill (G-C4 v2.2). */
import { useEffect, useId, useRef, useState, type ReactNode } from "react";

export interface HelpPopoverProps {
  /** Short accessible label, e.g. "Smart Paste help". */
  label: string;
  /** Brief popover body (15–40 words). */
  children: ReactNode;
  /** Preferred horizontal alignment relative to trigger button. */
  align?: "left" | "right";
  /** Optional test ID for Playwright verification. */
  testId?: string;
}

export function HelpPopover({ label, children, align = "left", testId }: HelpPopoverProps) {
  const [open, setOpen] = useState(false);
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
          className={`help-pop-panel help-pop-${align}`}
          onClick={(ev) => ev.stopPropagation()}
        >
          {children}
        </div>
      )}
    </span>
  );
}

export function Kbd({ children }: { children: ReactNode }) {
  return <kbd className="kbd-pill">{children}</kbd>;
}
