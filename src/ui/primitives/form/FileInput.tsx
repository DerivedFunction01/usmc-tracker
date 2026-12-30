import { forwardRef, useRef, type InputHTMLAttributes, type ReactNode } from "react";
import { Button, type ButtonSize, type ButtonVariant } from "../Button";

export interface FileInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: string;
}

/** Visually hidden or direct file input primitive for kit-compliant file pickers. */
export const FileInput = forwardRef<HTMLInputElement, FileInputProps>(function FileInput(
  { className = "", label, "aria-label": ariaLabel, ...rest },
  ref,
) {
  return (
    <input
      ref={ref}
      type="file"
      aria-label={ariaLabel ?? label}
      className={`ui-file-input ${className}`.trim()}
      {...rest}
    />
  );
});

type TriggerOmitted =
  | "type"
  | "children"
  | "size";

export interface FileTriggerProps extends Omit<InputHTMLAttributes<HTMLInputElement>, TriggerOmitted> {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  buttonClassName?: string;
  buttonTestId?: string;
}

/** Button-backed file picker trigger composing unified Button + hidden FileInput. */
export const FileTrigger = forwardRef<HTMLInputElement, FileTriggerProps>(function FileTrigger(
  {
    children,
    variant = "secondary",
    size = "default",
    buttonClassName = "",
    buttonTestId,
    disabled,
    className = "",
    onChange,
    ...rest
  },
  forwardedRef,
) {
  const localRef = useRef<HTMLInputElement | null>(null);
  const setRef = (node: HTMLInputElement | null) => {
    localRef.current = node;
    if (typeof forwardedRef === "function") forwardedRef(node);
    else if (forwardedRef) forwardedRef.current = node;
  };

  return (
    <span className={`ui-file-trigger ${className}`.trim()}>
      <Button
        variant={variant}
        size={size}
        disabled={disabled}
        className={buttonClassName}
        data-testid={buttonTestId}
        onClick={() => localRef.current?.click()}
      >
        {children}
      </Button>
      <FileInput
        ref={setRef}
        disabled={disabled}
        className="ui-file-input-hidden"
        tabIndex={-1}
        aria-hidden="true"
        onChange={onChange}
        {...rest}
      />
    </span>
  );
});
