/** Single reusable zero-prose pagination bar & hook (G-C4 v2.9.0 / checkpoint-006).
 * Enforces standing anti-scroll rule: Prev / Page X of Y / Next + compact page-size selector. */
import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "../primitives/Button";
import { Select } from "../primitives/Select";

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
    setPageSize: (next: number) => {
      setPageSize(next);
      setPage(1);
    },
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
    <nav className="gc4-pagination" aria-label={label}>
      <Button
        size="compact"
        className="gc4-pg-btn"
        disabled={page <= 1}
        onClick={() => onPageChange(Math.max(1, page - 1))}
        aria-label="Previous page"
      >
        <ChevronLeft size={14} aria-hidden="true" />
        <span>Prev</span>
      </Button>
      <span className="gc4-pg-status">
        Page {page} of {totalPages}
      </span>
      <Button
        size="compact"
        className="gc4-pg-btn"
        disabled={page >= totalPages}
        onClick={() => onPageChange(Math.min(totalPages, page + 1))}
        aria-label="Next page"
      >
        <span>Next</span>
        <ChevronRight size={14} aria-hidden="true" />
      </Button>
      <Select
        compact
        className="gc4-pg-size"
        aria-label="Rows per page"
        value={String(pageSize)}
        onChange={(val) => onPageSizeChange(Number(val))}
        options={pageSizes.map((sz) => ({ value: String(sz), label: `${sz}/pg` }))}
      />
    </nav>
  );
}
