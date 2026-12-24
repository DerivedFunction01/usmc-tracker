import type { ReactNode } from "react";

export interface EmptyStateProps {
  message: string;
  detail?: string;
  action?: ReactNode;
  compact?: boolean;
  className?: string;
  testId?: string;
}

export function EmptyState({
  message,
  detail,
  action,
  compact = false,
  className = "",
  testId,
}: EmptyStateProps) {
  return (
    <div
      className={`ui-empty-state ui-empty-strip${compact ? " ui-empty-state-compact" : ""} ${className}`.trim()}
      role="status"
      data-testid={testId}
    >
      <div className="ui-empty-state-copy">
        <span className="ui-empty-strip-msg ui-empty-state-msg">{message}</span>
        {detail ? <span className="ui-empty-state-detail">{detail}</span> : null}
      </div>
      {action ? <div className="ui-empty-state-action">{action}</div> : null}
    </div>
  );
}
