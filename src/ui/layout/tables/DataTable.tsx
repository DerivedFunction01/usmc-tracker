import { useEffect, useState, type ReactNode } from "react";
import { Checkbox } from "../../primitives/form/Checkbox";
import { EmptyStrip } from "../../overlays/EmptyStrip";
import { PaginationBar, usePagination } from "./PaginationBar";

export interface DataTableColumn<T> {
  key: string;
  header: ReactNode;
  cell: (row: T) => ReactNode;
  numeric?: boolean;
  /** Priority columns survive the phone form; the rest fold away. */
  priority?: boolean;
  width?: string;
  /** Class carried by the column's body cells in every rendering. */
  cellClassName?: string;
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
  /** Phone form only: the stacked summary row. The priority columns
   * stand as [identifier, name, status]: the identifier and the
   * status share the first line (status trailing), the name takes
   * the full second line. Opt-in per table; the column order is the
   * form's contract. */
  phoneStack?: boolean;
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
 * checkbox multi-select), served paging, three viewport forms. Phone
 * keeps priority columns only.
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
  phoneStack = false,
}: DataTableProps<T>) {
  const phone = usePhoneForm();
  const effectivePageSize = pageSize ?? (phone ? 10 : 25);
  const pager = usePagination(rows, {
    initialPageSize: effectivePageSize,
    pageSizes,
  });
  useEffect(() => {
    pager.setPageSize(effectivePageSize);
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
      <div className="ui-data-table-scroll">
        <table className={`ui-data-table${phone && phoneStack ? " ui-data-table-stack" : ""}`} aria-label={ariaLabel}>
          <thead>
            <tr>
              {checkable && (
                <th className="ui-data-table-check">
                  <Checkbox checked={allPageChecked} label="" ariaLabel="Select page" onChange={togglePage} />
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
                        ariaLabel={`Select row ${key}`}
                        onChange={() => toggleRow(key)}
                      />
                    </td>
                  )}
                  {visibleColumns.map((c) => (
                    <td
                      key={c.key}
                      className={`${c.numeric ? "ui-ta-right ui-tnum" : ""} ${c.cellClassName ?? ""}`.trim() || undefined}
                    >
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

export interface DataTableSessionGridProps<T> {
  columns: readonly DataTableColumn<T>[];
  rows: readonly T[];
  rowKey: (row: T) => string;
  emptyMessage?: string;
  ariaLabel?: string;
  className?: string;
  footer?: ReactNode;
}

/**
 * The session-grid rendering of the same member (RD SS2.2): the
 * session's lines stand whole, unpaged, in one table, advancing line
 * by line; the column model, table form, and phone priority form are
 * the DataTable's own. Sessions' advance form and the I/O count grid
 * share this rendering (RD SS4, one form).
 */
export function DataTableSessionGrid<T>({
  columns,
  rows,
  rowKey,
  emptyMessage = "No rows.",
  ariaLabel,
  className = "",
  footer,
}: DataTableSessionGridProps<T>) {
  const phone = usePhoneForm();
  const visibleColumns = phone ? columns.filter((c) => c.priority) : columns;

  return (
    <div className={`ui-data-table-root ${className}`.trim()}>
      <div className="ui-data-table-scroll">
        <table className="ui-data-table" aria-label={ariaLabel}>
          <thead>
            <tr>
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
            {rows.map((row) => (
              <tr key={rowKey(row)}>
                {visibleColumns.map((c) => (
                  <td
                    key={c.key}
                    className={`${c.numeric ? "ui-ta-right ui-tnum" : ""} ${c.cellClassName ?? ""}`.trim() || undefined}
                  >
                    {c.cell(row)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        {rows.length === 0 && <EmptyStrip message={emptyMessage} />}
      </div>
      {footer}
    </div>
  );
}
