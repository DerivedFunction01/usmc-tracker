import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { Icon, type IconSize } from "./Icon";

export interface ToolbarButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon?: LucideIcon;
  iconSize?: IconSize;
  trailingIcon?: LucideIcon;
  active?: boolean;
  label?: string;
  children?: ReactNode;
}

/**
 * Shared borderless toolbar / utility button primitive.
 * Rest state: borderless, transparent background, tight proportional padding (~28-30px), crisp icons.
 * Hover/active: subtle tint. Focus: accessible :focus-visible outline.
 */
export const ToolbarButton = forwardRef<HTMLButtonElement, ToolbarButtonProps>(function ToolbarButton(
  {
    icon,
    iconSize,
    trailingIcon,
    active = false,
    label,
    className = "",
    type = "button",
    children,
    ...rest
  },
  ref,
) {
  const isIconOnly = Boolean(icon && children === undefined);
  const resolvedIconSize: IconSize = iconSize ?? (isIconOnly ? 18 : 16);
  const cls = [
    "ui-toolbar-btn",
    isIconOnly ? "ui-toolbar-btn-icon" : "",
    active ? "active" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      ref={ref}
      type={type}
      className={cls}
      aria-label={rest["aria-label"] ?? label}
      title={rest.title ?? label}
      aria-pressed={rest["aria-pressed"] ?? (active ? true : undefined)}
      {...rest}
    >
      {icon && <Icon as={icon} size={resolvedIconSize} aria-hidden="true" />}
      {children}
      {trailingIcon && <Icon as={trailingIcon} size={resolvedIconSize} aria-hidden="true" />}
    </button>
  );
});
