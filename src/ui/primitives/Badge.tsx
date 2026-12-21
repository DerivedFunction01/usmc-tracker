import type { ReactNode } from "react";

export type BadgeTone = "neutral" | "ok" | "warn" | "bad" | "accent" | "violet";

export interface BadgeProps {
  tone?: BadgeTone;
  mono?: boolean;
  children: ReactNode;
  className?: string;
}

export function Badge({ tone = "neutral", mono = false, children, className = "" }: BadgeProps) {
  return (
    <span className={`ui-badge ui-badge-${tone}${mono ? " ui-badge-mono" : ""} ${className}`.trim()}>
      {children}
    </span>
  );
}
