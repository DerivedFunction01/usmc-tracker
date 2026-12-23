import type { ReactNode } from "react";

export type BannerTone = "neutral" | "ok" | "warn" | "bad" | "accent";

export interface StatusBannerProps {
  tone?: BannerTone;
  role?: "status" | "alert" | "note";
  testId?: string;
  icon?: ReactNode;
  action?: ReactNode;
  compact?: boolean;
  className?: string;
  children: ReactNode;
}

export function StatusBanner({
  tone = "neutral",
  role = "status",
  testId,
  icon,
  action,
  compact = false,
  className = "",
  children,
}: StatusBannerProps) {
  const cls = [
    "ui-banner",
    `ui-banner-${tone}`,
    compact ? "ui-banner-compact" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");
  return (
    <div className={cls} role={role} data-testid={testId}>
      <div className="ui-banner-body">
        {icon ? <span className="ui-banner-icon" aria-hidden="true">{icon}</span> : null}
        <span className="ui-banner-text">{children}</span>
      </div>
      {action ? <div className="ui-banner-action">{action}</div> : null}
    </div>
  );
}
