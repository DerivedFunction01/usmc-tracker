import type { ReactNode } from "react";
import { gapClassName, type SpaceStep } from "./spacingModel";

export type StackAlign = "stretch" | "start" | "center" | "end";

export interface StackProps {
  children: ReactNode;
  /** The spacing step between siblings. Defaults to step 2 (8px). */
  gap?: SpaceStep;
  align?: StackAlign;
  className?: string;
  ariaLabel?: string;
}

/**
 * The auto-gap kit's column form: a flex column whose children are
 * separated by the container's gap step from the spacing scale and
 * by nothing else — no child margin is consulted or required, so a
 * button composed under a preceding sibling stands separated by
 * construction. The member carries no padding and no margin of its
 * own: it separates siblings, it does not inset.
 */
export function Stack({ children, gap, align = "stretch", className = "", ariaLabel }: StackProps) {
  const cls = [
    "ui-stack",
    align !== "stretch" ? `ui-stack-align-${align}` : "",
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
