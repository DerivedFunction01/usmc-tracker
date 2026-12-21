import type { ReactNode } from "react";

export function Toolbar({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`ui-toolbar ${className}`.trim()}>{children}</div>;
}
