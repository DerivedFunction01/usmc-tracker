import type { ReactNode } from "react";

export function Card({
  children,
  interactive = false,
  className = "",
  onClick,
}: {
  children: ReactNode;
  interactive?: boolean;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <div
      className={`ui-card${interactive ? " ui-card-interactive" : ""} ${className}`.trim()}
      onClick={onClick}
    >
      {children}
    </div>
  );
}
