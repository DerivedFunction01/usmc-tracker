import type { ReactNode } from "react";
import { Button } from "../primitives/Button";

export interface SegmentedOption<T extends string = string> {
  value: T;
  label: string;
  icon?: ReactNode;
  dataAttrs?: Record<string, string>;
  testId?: string;
}

export interface SegmentedControlProps<T extends string = string> {
  options: readonly SegmentedOption<T>[];
  value: T;
  onChange: (value: T) => void;
  ariaLabel: string;
  className?: string;
  itemClassName?: string;
  activeItemClassName?: string;
}

export function SegmentedControl<T extends string = string>({
  options,
  value,
  onChange,
  ariaLabel,
  className = "",
  itemClassName = "",
  activeItemClassName = "active",
}: SegmentedControlProps<T>) {
  return (
    <div className={`ui-segmented ${className}`.trim()} role="group" aria-label={ariaLabel}>
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <Button
            key={opt.value}
            variant="ghost"
            size="compact"
            className={`ui-segmented-btn ${itemClassName}${active ? ` is-active ${activeItemClassName}` : ""}`.trim()}
            aria-pressed={active}
            data-testid={opt.testId}
            onClick={() => onChange(opt.value)}
            {...(opt.dataAttrs || {})}
          >
            {opt.icon}
            <span>{opt.label}</span>
          </Button>
        );
      })}
    </div>
  );
}
