import type { LucideIcon } from "lucide-react";
import { Button, type ButtonSize, type ButtonVariant } from "./Button";
import { Icon, type IconSize } from "./Icon";

export interface IconButtonProps {
  icon: LucideIcon;
  label: string;
  onClick?: () => void;
  size?: ButtonSize;
  iconSize?: IconSize;
  variant?: ButtonVariant;
  disabled?: boolean;
  tooltip?: string;
  className?: string;
}

export function IconButton({
  icon,
  label,
  onClick,
  size = "default",
  iconSize = 14,
  variant = "default",
  disabled,
  tooltip,
  className = "",
}: IconButtonProps) {
  return (
    <Button
      variant={variant}
      size={size}
      disabled={disabled}
      onClick={onClick}
      aria-label={label}
      data-tip={tooltip ?? label}
      className={`ui-icon-btn ${className}`.trim()}
    >
      <Icon as={icon} size={iconSize} />
    </Button>
  );
}
