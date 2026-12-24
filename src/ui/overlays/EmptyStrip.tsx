import type { ReactNode } from "react";

export interface EmptyStripProps {
  message: string;
  action?: ReactNode;
  className?: string;
}

export function EmptyStrip({ message, action, className }: EmptyStripProps) {
  const cls = className ? `ui-empty-strip ${className}` : "ui-empty-strip";
  return (
    <div className={cls} role="status">
      <span className="ui-empty-strip-msg">{message}</span>
      {action}
    </div>
  );
}
