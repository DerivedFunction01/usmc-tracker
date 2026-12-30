import { forwardRef, useState, type KeyboardEvent } from "react";
import { Minus, Plus } from "lucide-react";
import { IconButton } from "../IconButton";
import { Input } from "./Input";
import {
  canStepQty,
  parseQtyText,
  settleQtyText,
  stepQty,
  type QtyBounds,
} from "./qtyStepperModel";

export type QtyStepperSize = "compact" | "default" | "touch";

export interface QtyStepperProps {
  /** The standing value; null is the unset state and renders empty. */
  value: number | null;
  onChange: (value: number | null) => void;
  /** Names the quantity for the field and the step acts' labels. */
  label: string;
  min?: number;
  max?: number;
  step?: number;
  /** Whether emptying the field commits the unset state. Defaults to true. */
  allowEmpty?: boolean;
  size?: QtyStepperSize;
  disabled?: boolean;
  invalid?: boolean;
  decrementLabel?: string;
  incrementLabel?: string;
  className?: string;
  testId?: string;
}

/**
 * The kit's quantity member: a decrement act, a directly editable
 * value field, and an increment act in one row, composing the kit's
 * IconButton and Input members. Its whole value law stands in
 * qtyStepperModel: digits-only entry committing per keystroke, the
 * unset state distinct from zero, step acts clamped to the bounds,
 * and the settle on blur or Enter. It carries no label of its own;
 * a Field wraps it where a label stands, as with every control.
 */
export const QtyStepper = forwardRef<HTMLInputElement, QtyStepperProps>(function QtyStepper(
  {
    value,
    onChange,
    label,
    min,
    max,
    step,
    allowEmpty,
    size = "default",
    disabled = false,
    invalid = false,
    decrementLabel,
    incrementLabel,
    className = "",
    testId,
  },
  ref,
) {
  const bounds: QtyBounds = { min, max, step, allowEmpty };
  /* The in-progress edit text; null stands for no edit in progress,
     where the field shows the standing value. */
  const [text, setText] = useState<string | null>(null);
  const display = text ?? (value === null ? "" : String(value));

  const commitText = (raw: string) => {
    const parsed = parseQtyText(raw);
    if (parsed.kind === "invalid") return;
    setText(raw);
    if (parsed.kind === "value") {
      onChange(parsed.value);
    } else if (allowEmpty ?? true) {
      onChange(null);
    }
  };

  const settle = () => {
    if (text === null) return;
    const settled = settleQtyText(text, bounds, value);
    setText(null);
    if (settled !== value) onChange(settled);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      settle();
    } else if (e.key === "Escape") {
      e.preventDefault();
      setText(null);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      onChange(stepQty(value, 1, bounds));
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      onChange(stepQty(value, -1, bounds));
    }
  };

  const cls = ["ui-qty-stepper", size !== "default" ? `ui-qty-stepper-${size}` : "", className]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={cls} data-testid={testId}>
      <IconButton
        icon={Minus}
        label={decrementLabel ?? `Decrement ${label}`}
        size={size}
        disabled={disabled || !canStepQty(value, -1, bounds)}
        onClick={() => onChange(stepQty(value, -1, bounds))}
      />
      <Input
        ref={ref}
        type="text"
        inputMode="numeric"
        pattern="[0-9]*"
        mono
        compact={size === "compact"}
        className="ui-qty-input"
        aria-label={label}
        aria-invalid={invalid || undefined}
        disabled={disabled}
        value={display}
        onChange={(e) => commitText(e.target.value)}
        onBlur={settle}
        onKeyDown={onKeyDown}
        onFocus={(e) => e.target.select()}
      />
      <IconButton
        icon={Plus}
        label={incrementLabel ?? `Increment ${label}`}
        size={size}
        disabled={disabled || !canStepQty(value, 1, bounds)}
        onClick={() => onChange(stepQty(value, 1, bounds))}
      />
    </div>
  );
});
