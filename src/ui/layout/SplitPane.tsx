import type { ReactNode } from "react";

export function SplitPane({
  primary,
  secondary,
  className = "",
}: {
  primary: ReactNode;
  secondary: ReactNode;
  className?: string;
}) {
  return (
    <div className={`ui-split ${className}`.trim()}>
      <div>{primary}</div>
      <aside>{secondary}</aside>
    </div>
  );
}
