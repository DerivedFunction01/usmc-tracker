import type { ReactNode } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { IconButton } from "../primitives/IconButton";

export interface DrawerProps {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
}

export function Drawer({ open, title, onClose, children }: DrawerProps) {
  if (!open || typeof document === "undefined") return null;
  return createPortal(
    <>
      <div className="ui-drawer-backdrop" aria-hidden="true" onClick={onClose} />
      <div className="ui-drawer" role="dialog" aria-modal="true" aria-label={title}>
        <div className="ui-toolbar">
          <strong>{title}</strong>
          <IconButton icon={X} label={`Close ${title}`} onClick={onClose} size="compact" />
        </div>
        {children}
      </div>
    </>,
    document.body
  );
}
