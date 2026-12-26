import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { CircleHelp, X } from "lucide-react";
import { Button } from "../primitives/Button";
import { IconButton } from "../primitives/IconButton";

/**
 * The kit's one overlay primitive: Modal, Drawer, Popover, Menu, Toast
 * and the palette are role configurations of this base, under one
 * dismissal law (Esc, scrim act, outside act).
 */
export type OverlayRole = "modal" | "drawer" | "palette";

export interface OverlayProps {
  open: boolean;
  onClose: () => void;
  role: OverlayRole;
  ariaLabel: string;
  children: ReactNode;
  className?: string;
}

export function Overlay({ open, onClose, role, ariaLabel, children, className = "" }: OverlayProps) {
  const panelRef = useRef<HTMLDivElement | null>(null);
  const restoreRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return undefined;
    restoreRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const timer = window.setTimeout(() => {
      const panel = panelRef.current;
      if (!panel) return;
      const focusable = panel.querySelector<HTMLElement>(
        "input, select, textarea, button, [tabindex]",
      );
      (focusable ?? panel).focus({ preventScroll: true });
    }, 20);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKey);
      const target = restoreRef.current;
      if (target && target.isConnected) target.focus({ preventScroll: true });
    };
  }, [open, onClose]);

  if (!open) return null;
  const node = (
    <div className={`ui-overlay ui-overlay-${role}`} onClick={onClose}>
      <div
        ref={panelRef}
        className={`ui-overlay-panel ${className}`.trim()}
        role="dialog"
        aria-modal={role !== "drawer" ? true : undefined}
        aria-label={ariaLabel}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
  return typeof document !== "undefined" ? createPortal(node, document.body) : node;
}

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  className?: string;
}

export function Modal({ open, onClose, title, children, className = "" }: ModalProps) {
  return (
    <Overlay open={open} onClose={onClose} role="modal" ariaLabel={title} className={className}>
      <div className="ui-overlay-head">
        <h2 className="ui-overlay-title">{title}</h2>
        <IconButton icon={X} label="Close" onClick={onClose} />
      </div>
      {children}
    </Overlay>
  );
}

export interface DrawerProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  className?: string;
}

export function Drawer({ open, onClose, title, children, className = "" }: DrawerProps) {
  return (
    <Overlay open={open} onClose={onClose} role="drawer" ariaLabel={title} className={className}>
      <div className="ui-overlay-head">
        <h2 className="ui-overlay-title">{title}</h2>
        <IconButton icon={X} label="Close" onClick={onClose} />
      </div>
      {children}
    </Overlay>
  );
}

/** Popover and Menu are the anchored configurations: no scrim, they
 * close on the next outside act or Esc. Render inside a positioned
 * wrapper (class ui-anchor). */
export interface PopoverProps {
  onClose: () => void;
  ariaLabel: string;
  children: ReactNode;
  className?: string;
  align?: "left" | "right";
}

export function Popover({ onClose, ariaLabel, children, className = "", align = "left" }: PopoverProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const onPointer = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) onClose();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [onClose]);
  return (
    <div
      ref={ref}
      className={`ui-popover ui-popover-${align} ${className}`.trim()}
      role="dialog"
      aria-label={ariaLabel}
    >
      {children}
    </div>
  );
}

export interface HelpPopoverProps {
  label: string;
  children: ReactNode;
  align?: "left" | "right";
  testId?: string;
}

export function HelpPopover({ label, children, align = "left", testId }: HelpPopoverProps) {
  const [open, setOpen] = useState(false);
  return (
    <span className="ui-anchor">
      <Button
        size="compact"
        className="ui-help-btn"
        aria-label={label}
        aria-expanded={open}
        data-testid={testId}
        onClick={() => setOpen((v) => !v)}
      >
        <CircleHelp size={14} aria-hidden="true" />
        Help
      </Button>
      {open && (
        <Popover onClose={() => setOpen(false)} ariaLabel={label} align={align}>
          {children}
        </Popover>
      )}
    </span>
  );
}

export interface MenuItem {
  id: string;
  label: ReactNode;
  hint?: string;
  disabled?: boolean;
  onSelect: () => void;
}

export interface MenuProps {
  items: readonly MenuItem[];
  onClose: () => void;
  ariaLabel: string;
  className?: string;
}

export function Menu({ items, onClose, ariaLabel, className = "" }: MenuProps) {
  return (
    <Popover onClose={onClose} ariaLabel={ariaLabel} className={`ui-menu ${className}`.trim()} align="right">
      {items.map((item) => (
        <Button
          key={item.id}
          variant="ghost"
          className="ui-menu-item"
          disabled={item.disabled}
          onClick={() => {
            item.onSelect();
            onClose();
          }}
        >
          <span>{item.label}</span>
          {item.hint && <span className="ui-menu-hint">{item.hint}</span>}
        </Button>
      ))}
    </Popover>
  );
}

export interface ToastItem {
  id: string;
  message: string;
  tone?: "ok" | "warn" | "bad" | "neutral";
  actionLabel?: string;
  onAction?: () => void;
}

export interface ToastHostProps {
  toasts: readonly ToastItem[];
  onDismiss: (id: string) => void;
}

export function ToastHost({ toasts, onDismiss }: ToastHostProps) {
  if (toasts.length === 0) return null;
  return (
    <div className="ui-toast-host" role="status" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className={`ui-toast ui-toast-${t.tone ?? "neutral"}`}>
          <span className="ui-toast-msg">{t.message}</span>
          {t.actionLabel && t.onAction && (
            <Button
              size="compact"
              variant="ghost"
              onClick={() => {
                t.onAction?.();
                onDismiss(t.id);
              }}
            >
              {t.actionLabel}
            </Button>
          )}
          <IconButton icon={X} label="Dismiss" size="compact" onClick={() => onDismiss(t.id)} />
        </div>
      ))}
    </div>
  );
}
