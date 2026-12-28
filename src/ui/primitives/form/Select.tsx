import { forwardRef, type SelectHTMLAttributes } from "react";

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps
  extends Omit<Omit<SelectHTMLAttributes<HTMLSelectElement>, "value">, "onChange"> {
  value: string;
  options: readonly SelectOption[];
  label?: string;
  onChange: (value: string) => void;
  testId?: string;
  compact?: boolean;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  {
    value,
    options,
    label,
    onChange,
    id,
    testId,
    compact = false,
    disabled,
    className = "",
    "aria-label": ariaLabel,
    ...rest
  },
  ref,
) {
  return (
    <select
      ref={ref}
      id={id}
      data-testid={testId}
      aria-label={ariaLabel ?? label}
      value={value}
      disabled={disabled}
      onChange={(e) => onChange(e.target.value)}
      className={`ui-select${compact ? " ui-select-compact" : ""} ${className}`.trim()}
      {...rest}
    >
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  );
});
