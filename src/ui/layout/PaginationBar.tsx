/** Single reusable zero-prose pagination bar & hook (G-C4 v2.9.0 / checkpoint-006).
 * Enforces standing anti-scroll rule: Prev / Page X of Y / Next + compact page-size selector.
 * The group is one borderless control family (owner ruling 2026-12-26, Google's
 * pagination the named reference): the acts are the kit's borderless toolbar
 * form, the current page reads as a state, and the page-size selector stands
 * at the same compact height as the acts. */
import { useCallback, useEffect, useMemo, useState } from "react";
import { ToolbarButton } from "../primitives/ToolbarButton";
import { Select } from "../primitives/form/Select";

export interface UsePaginationOptions {
  initialPageSize?: number;
  pageSizes?: readonly number[];
}

export function usePagination<T>(items: readonly T[], opts: UsePaginationOptions = {}) {
  const sizes = opts.pageSizes ?? [10, 25, 50];
  const [pageSize, setPageSize] = useState<number>(opts.initialPageSize ?? sizes[0]);
  const [page, setPage] = useState<number>(1);

  const totalItems = items.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const safePage = Math.min(page, totalPages);

  useEffect(() => {
    if (page > totalPages) setPage(totalPages);
  }, [page, totalPages]);

  const pageItems = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return items.slice(start, start + pageSize);
  }, [items, safePage, pageSize]);

  return {
    page: safePage,
    setPage,
    pageSize,
    setPageSize: useCallback((next: number) => {
      setPageSize(next);
      setPage(1);
    }, []),
    pageSizes: sizes,
    totalItems,
    totalPages,
    pageItems,
  };
}

export interface PaginationBarProps {
  page: number;
  totalPages: number;
  totalItems: number;
  pageSize: number;
  pageSizes: readonly number[];
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
  label?: string;
}

export function PaginationBar({
  page,
  totalPages,
  totalItems,
  pageSize,
  pageSizes,
  onPageChange,
  onPageSizeChange,
  label = "Pagination",
}: PaginationBarProps) {
  if (totalItems === 0) return null;
  return (
    <nav className="ui-pagination" aria-label={label}>
      <ToolbarButton
        disabled={page <= 1}
        onClick={() => onPageChange(Math.max(1, page - 1))}
        aria-label="Previous page"
      >
        <span>Prev</span>
      </ToolbarButton>
      <span>
        Page {page} of {totalPages}
      </span>
      <ToolbarButton
        disabled={page >= totalPages}
        onClick={() => onPageChange(Math.min(totalPages, page + 1))}
        aria-label="Next page"
      >
        <span>Next</span>
      </ToolbarButton>
      <Select
        compact
        aria-label="Rows per page"
        value={String(pageSize)}
        onChange={(val) => onPageSizeChange(Number(val))}
        options={pageSizes.map((sz) => ({ value: String(sz), label: `${sz}/pg` }))}
      />
    </nav>
  );
}
