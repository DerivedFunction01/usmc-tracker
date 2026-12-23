import type { TextareaHTMLAttributes } from "react";

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  mono?: boolean;
  invalid?: boolean;
}

export function Textarea({ mono = false, invalid = false, className = "", ...rest }: TextareaProps) {
  return (
    <textarea
      aria-invalid={invalid || undefined}
      className={`ui-textarea${mono ? " ui-mono" : ""} ${className}`.trim()}
      {...rest}
    />
  );
}
