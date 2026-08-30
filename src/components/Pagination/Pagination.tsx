import React from "react";
import clsx from "clsx";
import { Button } from "../Button";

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
      <Button
        type="button"
        size="sm"
        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        disabled={currentPage === 1}
      >
        Prev
      </Button>

      {pages.map((page) => (
        <button
          key={page}
          type="button"
          onClick={() => onPageChange(page)}
          className={clsx(
            "rounded-full h-9 min-w-9 px-2 text-sm font-medium flex items-center justify-center ui-interactive ui-hover-lift ui-press",
            page === currentPage
              ? "bg-slate-900 text-white shadow-xs"
              : "border border-slate-200 text-slate-700 hover:bg-slate-50",
          )}
        >
          {page}
        </button>
      ))}

      <Button
        type="button"
        size="sm"
        onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
        disabled={currentPage === totalPages}
      >
        Next
      </Button>
    </nav>
  );
};

export default Pagination;
