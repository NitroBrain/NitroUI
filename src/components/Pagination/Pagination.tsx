import React from "react";
import clsx from "clsx";

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  className?: string;
}

export const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
  className = "",
}) => {
  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

  return (
    <nav aria-label="Pagination" className={clsx("inline-flex items-center gap-1", className)}>
      <button
        type="button"
        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        disabled={currentPage === 1}
        className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-50 ui-focus-ring ui-interactive ui-hover-lift ui-press disabled:opacity-50 disabled:transform-none disabled:shadow-none"
      >
        Prev
      </button>

      {pages.map((page) => (
        <button
          key={page}
          type="button"
          onClick={() => onPageChange(page)}
          className={clsx(
            "rounded-xl px-3 py-1.5 text-sm ui-focus-ring ui-interactive ui-hover-lift ui-press",
            page === currentPage
              ? "bg-slate-900 text-white"
              : "border border-slate-200 text-slate-700 hover:bg-slate-50",
          )}
        >
          {page}
        </button>
      ))}

      <button
        type="button"
        onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
        disabled={currentPage === totalPages}
        className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-50 ui-focus-ring ui-interactive ui-hover-lift ui-press disabled:opacity-50 disabled:transform-none disabled:shadow-none"
      >
        Next
      </button>
    </nav>
  );
};

export default Pagination;
