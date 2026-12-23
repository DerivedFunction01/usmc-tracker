import type { ReactNode } from "react";

export interface KeyValueRow {
  key?: string;
  label: ReactNode;
  value: ReactNode;
  valueClassName?: string;
}

export interface KeyValueTableProps {
  rows?: KeyValueRow[];
  className?: string;
  compact?: boolean;
  ariaLabel?: string;
  children?: ReactNode;
}

export function KeyValueTable({
  rows,
  className = "",
  compact = false,
  ariaLabel,
  children,
}: KeyValueTableProps) {
  const tableCls = ["ui-kv-table", compact ? "ui-kv-table-compact" : "", className]
    .filter(Boolean)
    .join(" ");
  return (
    <table className={tableCls} aria-label={ariaLabel}>
      <tbody>
        {rows
          ? rows.map((row, idx) => (
              <tr key={row.key ?? (typeof row.label === "string" ? row.label : String(idx))}>
                <th scope="row">{row.label}</th>
                <td className={row.valueClassName}>{row.value}</td>
              </tr>
            ))
          : children}
      </tbody>
    </table>
  );
}
