import { X } from "lucide-react";
import { IconButton } from "../primitives/IconButton";

export interface ToastItem {
  id: string;
  message: string;
  tone?: "info" | "error";
}

export interface ToastHostProps {
  items: readonly ToastItem[];
  onDismiss: (id: string) => void;
}

export function ToastHost({ items, onDismiss }: ToastHostProps) {
  if (items.length === 0) return null;
  return (
    <div className="ui-toast-host" aria-live="polite">
      {items.map((t) => (
        <div
          key={t.id}
          role={t.tone === "error" ? "alert" : "status"}
          className={`ui-toast${t.tone === "error" ? " ui-toast-error" : ""}`}
        >
          <span>{t.message}</span>
          <IconButton icon={X} label="Dismiss notification" size="compact" onClick={() => onDismiss(t.id)} />
        </div>
      ))}
    </div>
  );
}
