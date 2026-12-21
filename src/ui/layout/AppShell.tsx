import type { ReactNode } from "react";

export interface AppShellProps {
  header: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  className?: string;
}

export function AppShell({ header, children, footer, className = "" }: AppShellProps) {
  return (
    <div className={`ui-shell ${className}`.trim()}>
      {header}
      <main className="bi-main">{children}</main>
      {footer}
    </div>
  );
}
