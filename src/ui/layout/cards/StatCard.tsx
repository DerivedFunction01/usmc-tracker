import type { ReactNode } from "react";
import { Card } from "./Card";

export interface StatCardProps {
  label: string;
  value: ReactNode;
  badge?: ReactNode;
  tone?: "ok" | "warn" | "crit" | "neutral";
  onClick?: () => void;
  className?: string;
}

/** One served count over its label, with an optional slice badge. The
 * card is the act when it carries one: it drills to the surface that
 * owns the count. */
export function StatCard({ label, value, badge, tone = "neutral", onClick, className = "" }: StatCardProps) {
  return (
    <Card interactive={Boolean(onClick)} onClick={onClick} className={`ui-stat-card ${className}`.trim()}>
      <div className="ui-stat-label">{label}</div>
      <div className={`ui-stat-value ui-stat-${tone}`}>{value}</div>
      {badge && <div className="ui-stat-badge">{badge}</div>}
    </Card>
  );
}
