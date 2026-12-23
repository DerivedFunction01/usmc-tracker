import type { ReactNode } from "react";

export interface AppHeaderProps {
  brand: ReactNode;
  controls?: ReactNode;
  nav?: ReactNode;
  className?: string;
}

export function AppHeader({ brand, controls, nav, className = "" }: AppHeaderProps) {
  return (
    <header className={`ui-app-header bi-header ${className}`.trim()}>
      <div className="ui-app-header-top bi-header-top">
        <div className="ui-app-header-brand bi-brand">{brand}</div>
        {controls ? <div className="ui-app-header-controls bi-controls">{controls}</div> : null}
      </div>
      {nav}
    </header>
  );
}

export interface ResponsiveToolbarProps {
  ariaLabel?: string;
  className?: string;
  children: ReactNode;
}

export function ResponsiveToolbar({ ariaLabel, className = "", children }: ResponsiveToolbarProps) {
  return (
    <div className={`ui-toolbar ui-responsive-toolbar ${className}`.trim()} role="toolbar" aria-label={ariaLabel}>
      {children}
    </div>
  );
}

export interface SectionHeaderProps {
  className?: string;
  children: ReactNode;
}

/** Non-landmark header container for cards, columns, and printable packet sections. */
export function SectionHeader({ className = "", children }: SectionHeaderProps) {
  return <div className={`ui-section-header ${className}`.trim()}>{children}</div>;
}
