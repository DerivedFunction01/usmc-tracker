import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";

export type ButtonVariant = "default" | "primary" | "danger" | "ghost";
export type ButtonSize = "compact" | "default" | "touch";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  armed?: boolean;
  children: ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = "default",
    size = "default",
    armed = false,
    className = "",
    type = "button",
    children,
    ...rest
  },
  ref,
) {
  const cls = [
    "ui-btn",
    variant !== "default" ? `ui-btn-${variant}` : "",
    size !== "default" ? `ui-btn-${size}` : "",
    armed ? "ui-btn-danger" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");
  return (
    <button ref={ref} type={type} className={cls} {...rest}>
      {children}
    </button>
  );
});
