import { forwardRef, type InputHTMLAttributes } from "react";

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  type?: "text" | "search" | "number" | "date" | "range" | "password";
  mono?: boolean;
  invalid?: boolean;
  compact?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { type = "text", mono = false, invalid = false, compact = false, className = "", ...rest },
  ref,
) {
  const isMono = mono || type === "number";
  const baseCls = type === "range" ? "ui-range" : "ui-input";
  const cls = `${baseCls}${compact && type !== "range" ? " ui-input-compact" : ""}${isMono ? " ui-mono" : ""} ${className}`.trim();
  return (
    <input
      ref={ref}
      type={type}
      aria-invalid={invalid || undefined}
      className={cls}
      {...rest}
    />
  );
});
