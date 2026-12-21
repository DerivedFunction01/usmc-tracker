export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps {
  value: string;
  options: readonly SelectOption[];
  label: string;
  onChange: (value: string) => void;
  compact?: boolean;
  disabled?: boolean;
  className?: string;
}

export function Select({ value, options, label, onChange, compact = false, disabled, className = "" }: SelectProps) {
  return (
    <select
      aria-label={label}
      value={value}
      disabled={disabled}
      onChange={(e) => onChange(e.target.value)}
      className={`ui-select${compact ? " ui-select-compact" : ""} ${className}`.trim()}
    >
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  );
}
