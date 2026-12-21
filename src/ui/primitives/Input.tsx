import type { InputHTMLAttributes } from "react";

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  type?: "text" | "search" | "number" | "date";
  mono?: boolean;
  invalid?: boolean;
}

export function Input({ type = "text", mono = false, invalid = false, className = "", ...rest }: InputProps) {
  const isMono = mono || type === "number";
  return (
    <input
      type={type}
      aria-invalid={invalid || undefined}
      className={`ui-input${isMono ? " ui-mono" : ""} ${className}`.trim()}
      {...rest}
    />
  );
}
