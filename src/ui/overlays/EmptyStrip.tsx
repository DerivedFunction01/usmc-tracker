import type { ReactNode } from "react";

export interface EmptyStripProps {
  message: string;
  action?: ReactNode;
}

export function EmptyStrip({ message, action }: EmptyStripProps) {
  return (
    <div className="bi-empty-strip" role="status">
      <span className="bi-empty-strip-msg">{message}</span>
      {action}
    </div>
  );
}
