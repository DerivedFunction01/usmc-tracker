import {
  forwardRef,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from "react";

/**
 * The variant set is the kit of record's (spec-driven-starter ui-kit
 * Button): primary, secondary, danger, ghost. There is no "default"
 * variant: the outlined workhorse form is the secondary variant, and
 * an act takes the variant that owns it.
 */
export type ButtonVariant = "primary" | "secondary" | "danger" | "ghost";
export type ButtonSize = "compact" | "default" | "touch";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /**
   * Two-step destructive confirm: arming is a state, never a variant.
   * First act arms in place (armed face repeats the verb via `armLabel`);
   * second fires; the arm lapses on timeout, blur, or another arm.
   */
  armable?: boolean;
  /** Face shown while armed; must repeat the destructive verb. */
  armLabel?: ReactNode;
  armTimeoutMs?: number;
  children: ReactNode;
}

let disarmCurrent: (() => void) | null = null;

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = "secondary",
    size = "default",
    armable = false,
    armLabel,
    armTimeoutMs = 3000,
    className = "",
    type = "button",
    children,
    onClick,
    onBlur,
    ...rest
  },
  ref,
) {
  const [armed, setArmed] = useState(false);
  const timerRef = useRef<number | null>(null);

  const disarm = useCallback(() => {
    setArmed(false);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (disarmCurrent === disarm) disarmCurrent = null;
  }, []);

  useEffect(
    () => () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      if (disarmCurrent === disarm) disarmCurrent = null;
    },
    [disarm],
  );

  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    if (armable && !armed) {
      e.preventDefault();
      if (disarmCurrent && disarmCurrent !== disarm) disarmCurrent();
      setArmed(true);
      disarmCurrent = disarm;
      timerRef.current = window.setTimeout(disarm, armTimeoutMs);
      return;
    }
    if (armed) disarm();
    onClick?.(e);
  };

  const cls = [
    "ui-btn",
    variant !== "secondary" ? `ui-btn-${variant}` : "",
    size !== "default" ? `ui-btn-${size}` : "",
    armed ? "is-armed" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");
  return (
    <button
      ref={ref}
      type={type}
      className={cls}
      data-armed={armed ? "true" : undefined}
      onClick={handleClick}
      onBlur={(e) => {
        if (armed) disarm();
        onBlur?.(e);
      }}
      {...rest}
    >
      {armed && armLabel !== undefined ? armLabel : children}
    </button>
  );
});
