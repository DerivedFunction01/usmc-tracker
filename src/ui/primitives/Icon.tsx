import type { LucideIcon } from "lucide-react";

export type IconSize = 12 | 14 | 16 | 18 | 20;

export interface IconProps {
  as: LucideIcon;
  size?: IconSize;
  strokeWidth?: 1.5 | 1.75;
  className?: string;
}

export function Icon({ as: Comp, size = 14, strokeWidth = 1.75, className }: IconProps) {
  return <Comp size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" />;
}
