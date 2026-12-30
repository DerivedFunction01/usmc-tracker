import type { ReactNode } from "react";
import { gapClassName, type SpaceStep } from "./spacingModel";

export type FlowAlign = "center" | "start" | "end" | "stretch";

export interface FlowProps {
  children: ReactNode;
  /** The spacing step between siblings, on both axes. Defaults to step 2 (8px). */
  gap?: SpaceStep;
  align?: FlowAlign;
  className?: string;
  ariaLabel?: string;
}

/**
 * The auto-gap kit's row form: a wrapping flex row whose children
 * are separated by the container's gap step from the spacing scale
 * on both axes. Like Stack, it carries no padding and no margin of
 * its own; sibling separation is the container's property, set once
 * from the scale.
 */
export function Flow({ children, gap, align = "center", className = "", ariaLabel }: FlowProps) {
  const cls = [
    "ui-flow",
    align !== "center" ? `ui-flow-align-${align}` : "",
    gapClassName(gap),
    className,
  ]
    .filter(Boolean)
    .join(" ");
  return (
    <div className={cls} aria-label={ariaLabel}>
      {children}
    </div>
  );
}
