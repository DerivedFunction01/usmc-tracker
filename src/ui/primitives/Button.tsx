import {
  forwardRef,
  useEffect,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from "react";

export type ButtonVariant = "default" | "primary" | "danger" | "ghost";
export type ButtonSize = "compact" | "default" | "touch";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /**
   * Two-step destructive confirm, per the kit corpus entry: arming is a
   * state, never a variant. The first act arms the button in place (the
   * armed face repeats the destructive verb via `armLabel`); the second
   * act fires. The arm lapses on timeout, on blur, or when another
   * button arms. Where an Undo exists for the act, do not arm: fire and
   * offer Undo instead.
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
    variant = "default",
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

  const disarm = () => {
    setArmed(false);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (disarmCurrent === disarm) disarmCurrent = null;
  };

  useEffect(
    () => () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      if (disarmCurrent === disarm) disarmCurrent = null;
    },
    [],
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
    variant !== "default" ? `ui-btn-${variant}` : "",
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
