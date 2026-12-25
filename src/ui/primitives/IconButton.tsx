import { forwardRef, type ButtonHTMLAttributes } from "react";
import type { LucideIcon } from "lucide-react";
import { Icon, type IconSize } from "./Icon";

export type IconButtonSize = "compact" | "default" | "touch";

export interface IconButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  "aria-label"?: never;
  icon: LucideIcon;
  label: string;
  size?: IconButtonSize;
  iconSize?: IconSize;
  tooltip?: string;
}

/**
 * The kit's icon-button member: a button whose content is a lone icon
 * carries no border in its rest state. Rest state: borderless,
 * transparent background, square hit area by size. Hover: subtle tint.
 * Focus: accessible :focus-visible outline. The overlay close button
 * (Modal, Drawer) and the toast dismiss are this member's named forms;
 * toolbar-row icon acts stand on ToolbarButton, the toolbar member,
 * under the same borderless invariant.
 */
export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { icon, label, size = "default", iconSize = 14, tooltip, className = "", type = "button", ...rest },
  ref,
) {
  const cls = [
    "ui-icon-btn",
    size !== "default" ? `ui-icon-btn-${size}` : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");
  return (
    <button
      ref={ref}
      type={type}
      className={cls}
      aria-label={label}
      data-tip={tooltip ?? label}
      {...rest}
    >
      <Icon as={icon} size={iconSize} />
    </button>
  );
});
