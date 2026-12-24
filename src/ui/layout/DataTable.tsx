import { useEffect, useState, type ReactNode } from "react";
import { Checkbox } from "../primitives/Checkbox";
import { EmptyStrip } from "../overlays/EmptyStrip";
import { PaginationBar, usePagination } from "./PaginationBar";

export interface DataTableColumn<T> {
  key: string;
  header: ReactNode;
  cell: (row: T) => ReactNode;
  numeric?: boolean;
  /** Priority columns survive the phone form; the rest fold away. */
  priority?: boolean;
  width?: string;
}

export interface DataTableProps<T> {
  columns: readonly DataTableColumn<T>[];
  rows: readonly T[];
  rowKey: (row: T) => string;
  selectedKey?: string | null;
  onSelect?: (row: T) => void;
  checkedKeys?: ReadonlySet<string>;
  onCheckedChange?: (keys: Set<string>) => void;
  /** Desktop page size; the phone form uses 10 (FND served paging sizes). */
  pageSize?: number;
  pageSizes?: number[];
  emptyMessage?: string;
  ariaLabel?: string;
  className?: string;
  footer?: ReactNode;
}

function usePhoneForm(): boolean {
  const [phone, setPhone] = useState<boolean>(
    () => typeof window !== "undefined" && window.innerWidth < 720,
  );
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 719px)");
    const onChange = () => setPhone(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return phone;
}

/**
 * The kit's one table: selection model (row select plus optional
 * checkbox multi-select with a header toggle), served paging, and the
 * three viewport forms. Phone keeps priority columns only; tablet and
 * desktop render the full table (the Inspector, not the table, changes
 * form at tablet width).
 */
export function DataTable<T>({
  columns,
  rows,
  rowKey,
  selectedKey = null,
  onSelect,
  checkedKeys,
  onCheckedChange,
  pageSize,
  pageSizes = [10, 25, 50, 100],
  emptyMessage = "No rows.",
  ariaLabel,
  className = "",
  footer,
}: DataTableProps<T>) {
  const phone = usePhoneForm();
  const effectivePageSize = pageSize ?? (phone ? 10 : 25);
  const pager = usePagination(rows, {
    initialPageSize: effectivePageSize,
    pageSizes,
  });
  useEffect(() => {
    pager.setPageSize(effectivePageSize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [effectivePageSize]);

  const visibleColumns = phone ? columns.filter((c) => c.priority) : columns;
  const checkable = Boolean(onCheckedChange);
  const pageKeys = pager.pageItems.map(rowKey);
  const allPageChecked =
    checkable && pageKeys.length > 0 && pageKeys.every((k) => checkedKeys?.has(k));

  const togglePage = () => {
    if (!onCheckedChange) return;
    const next = new Set(checkedKeys ?? []);
    if (allPageChecked) pageKeys.forEach((k) => next.delete(k));
    else pageKeys.forEach((k) => next.add(k));
    onCheckedChange(next);
  };
  const toggleRow = (key: string) => {
    if (!onCheckedChange) return;
    const next = new Set(checkedKeys ?? []);
    if (next.has(key)) next.delete(key);
    else next.add(key);
    onCheckedChange(next);
  };

  return (
    <div className={`ui-data-table-root ${className}`.trim()}>
      <div className="table-scroll ui-data-table-scroll">
        <table className="ui-data-table" aria-label={ariaLabel}>
          <thead>
            <tr>
              {checkable && (
                <th className="ui-data-table-check">
                  <Checkbox checked={allPageChecked} label="" onChange={togglePage} />
                </th>
              )}
              {visibleColumns.map((c) => (
                <th
                  key={c.key}
                  className={c.numeric ? "ui-ta-right" : undefined}
                  style={c.width ? { width: c.width } : undefined}
                >
                  {c.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {pager.pageItems.map((row) => {
              const key = rowKey(row);
              const selected = selectedKey === key;
              return (
                <tr
                  key={key}
                  className={selected ? "is-selected" : undefined}
                  aria-selected={selected || undefined}
                  onClick={onSelect ? () => onSelect(row) : undefined}
                >
                  {checkable && (
                    <td className="ui-data-table-check">
                      <Checkbox
                        checked={Boolean(checkedKeys?.has(key))}
                        label=""
                        onChange={() => toggleRow(key)}
                      />
                    </td>
                  )}
                  {visibleColumns.map((c) => (
                    <td key={c.key} className={c.numeric ? "ui-ta-right ui-tnum" : undefined}>
                      {c.cell(row)}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
        {rows.length === 0 && <EmptyStrip message={emptyMessage} />}
      </div>
      {rows.length > 0 && (
        <PaginationBar
          page={pager.page}
          totalPages={pager.totalPages}
          totalItems={pager.totalItems}
          pageSize={pager.pageSize}
          pageSizes={pager.pageSizes}
          onPageChange={pager.setPage}
          onPageSizeChange={pager.setPageSize}
          label={ariaLabel ? `${ariaLabel} pagination` : "Table pagination"}
        />
      )}
      {footer}
    </div>
  );
}
