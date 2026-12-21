import type { ReactNode } from "react";

export interface TooltipProps {
  tip: string;
  children: ReactNode;
}

export function Tooltip({ tip, children }: TooltipProps) {
  return (
    <span data-tip={tip} className="ui-tooltip-wrap">
      {children}
    </span>
  );
}
