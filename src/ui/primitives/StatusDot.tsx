export type StatusTone = "ok" | "warn" | "bad" | "accent" | "muted";

export interface StatusDotProps {
  tone: StatusTone;
  label?: string;
  size?: 6 | 8;
}

export function StatusDot({ tone, label, size = 6 }: StatusDotProps) {
  return (
    <span className="ui-dot-wrap">
      <span
        className={`ui-dot ui-dot-${tone}`}
        style={{ width: size, height: size }}
        aria-hidden="true"
      />
      {label && <span>{label}</span>}
    </span>
  );
}
