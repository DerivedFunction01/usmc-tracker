import type { ReactNode } from "react";

export interface DataTableProps {
  className?: string;
  wrapperClassName?: string;
  /** Wrap table in horizontal scroll container (default true). */
  scroll?: boolean;
  /** Compact cell padding variant. */
  compact?: boolean;
  ariaLabel?: string;
  /** Optional footer slot (e.g. PaginationBar). */
  footer?: ReactNode;
  children: ReactNode;
}

export function DataTable({
  className = "",
  wrapperClassName = "",
  scroll = true,
  compact = false,
  ariaLabel,
  footer,
  children,
}: DataTableProps) {
  const tableCls = ["ui-data-table", compact ? "ui-data-table-compact" : "", className]
    .filter(Boolean)
    .join(" ");
  const tableEl = (
    <table className={tableCls} aria-label={ariaLabel}>
      {children}
    </table>
  );

  if (!scroll && !footer && !wrapperClassName) {
    return tableEl;
  }

  return (
    <div className={`ui-data-table-root ${wrapperClassName}`.trim()}>
      {scroll ? <div className="table-scroll ui-data-table-scroll">{tableEl}</div> : tableEl}
      {footer ? <div className="ui-data-table-footer">{footer}</div> : null}
    </div>
  );
}
