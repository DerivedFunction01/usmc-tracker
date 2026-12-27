export interface CheckboxProps {
  checked: boolean;
  label: string;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
  className?: string;
  /* Accessible name for the control itself, for the label-less form
     (label="") used in table check columns: the member carries the
     name so consuming surfaces inherit it instead of standing
     nameless checkboxes. */
  ariaLabel?: string;
}

export function Checkbox({ checked, label, onChange, disabled, className = "", ariaLabel }: CheckboxProps) {
  return (
    <label className={`ui-checkbox-label ${className}`.trim()}>
      <input
        type="checkbox"
        checked={checked}
        disabled={disabled}
        aria-label={ariaLabel}
        onChange={(e) => onChange(e.target.checked)}
      />
      <span>{label}</span>
    </label>
  );
}
