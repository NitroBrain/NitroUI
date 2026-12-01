import React, { useState, useMemo, useCallback } from "react";
import clsx from "clsx";
import {
  ChevronUp,
  ChevronDown,
  ChevronsUpDown,
  ChevronLeft,
  ChevronRight,
  Search,
  X,
} from "lucide-react";

export type DataTableColumnDef<T> = {
  key: keyof T & string;
  header: string;
  sortable?: boolean;
  width?: string;
  align?: "left" | "center" | "right";
  render?: (value: T[keyof T], row: T) => React.ReactNode;
};

type SortDirection = "asc" | "desc" | null;

export interface DataTableProps<T extends Record<string, unknown>> {
  columns: DataTableColumnDef<T>[];
  data: T[];
  rowKey?: keyof T;
  selectable?: boolean;
  selectedRows?: T[];
  onSelectionChange?: (rows: T[]) => void;
  searchable?: boolean;
  searchPlaceholder?: string;
  searchKeys?: (keyof T)[];
  pagination?: boolean;
  pageSize?: number;
  pageSizeOptions?: number[];
  striped?: boolean;
  compact?: boolean;
  className?: string;
  emptyMessage?: string;
  loading?: boolean;
}

export function DataTable<T extends Record<string, unknown>>({
  columns,
  data,
  rowKey,
  selectable = false,
  selectedRows: controlledSelected,
  onSelectionChange,
  searchable = false,
  searchPlaceholder = "Search…",
  searchKeys,
  pagination = true,
  pageSize: initialPageSize = 10,
  pageSizeOptions = [10, 25, 50],
  striped = true,
  compact = false,
  className = "",
  emptyMessage = "No data to display.",
  loading = false,
}: DataTableProps<T>) {
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<SortDirection>(null);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(initialPageSize);
  const [internalSelected, setInternalSelected] = useState<T[]>([]);

  const isControlled = controlledSelected !== undefined;
  const selected = isControlled ? controlledSelected! : internalSelected;

  const setSelected = useCallback(
    (rows: T[]) => {
      if (!isControlled) {
        setInternalSelected(rows);
      }

      onSelectionChange?.(rows);
    },
    [isControlled, onSelectionChange],
  );

  const searched = useMemo(() => {
    if (!query) {
      return data;
    }

    const q = query.toLowerCase();
    const keys = searchKeys ?? (columns.map((c) => c.key) as (keyof T)[]);
    return data.filter((row) =>
      keys.some((k) =>
        String(row[k] ?? "")
          .toLowerCase()
          .includes(q),
      ),
    );
  }, [data, query, searchKeys, columns]);

  const sorted = useMemo(() => {
    if (!sortKey || !sortDir) {
      return searched;
    }

    return [...searched].sort((a, b) => {
      const aVal = a[sortKey as keyof T];
      const bVal = b[sortKey as keyof T];
      const cmp =
        typeof aVal === "number" && typeof bVal === "number"
          ? aVal - bVal
          : String(aVal ?? "").localeCompare(String(bVal ?? ""));
      return sortDir === "asc" ? cmp : -cmp;
    });
  }, [searched, sortKey, sortDir]);

  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize));
  const paginated = pagination ? sorted.slice((page - 1) * pageSize, page * pageSize) : sorted;

  const handleSort = (key: string) => {
    if (sortKey !== key) {
      setSortKey(key);
      setSortDir("asc");
    } else if (sortDir === "asc") {
      setSortDir("desc");
    } else {
      setSortKey(null);
      setSortDir(null);
    }

    setPage(1);
  };

  const handleSearch = (q: string) => {
    setQuery(q);
    setPage(1);
  };

  const rowId = (row: T): string => (rowKey ? String(row[rowKey]) : JSON.stringify(row));

  const isSelected = (row: T) => selected.some((r) => rowId(r) === rowId(row));

  const toggleRow = (row: T) => {
    const next = isSelected(row)
      ? selected.filter((r) => rowId(r) !== rowId(row))
      : [...selected, row];
    setSelected(next);
  };

  const toggleAll = () => {
    if (selected.length === paginated.length) {
      setSelected([]);
    } else {
      setSelected([...paginated]);
    }
  };

  const SortIcon = ({ col }: { col: DataTableColumnDef<T> }) => {
    if (!col.sortable) {
      return null;
    }

    if (sortKey !== col.key) {
      return <ChevronsUpDown className="h-3.5 w-3.5 text-fg-faint" />;
    }

    if (sortDir === "asc") {
      return <ChevronUp className="h-3.5 w-3.5 text-fg-soft" />;
    }

    return <ChevronDown className="h-3.5 w-3.5 text-fg-soft" />;
  };

  return (
    <div className={clsx("flex flex-col gap-3 w-full", className)}>
      {searchable && (
        <div className="flex items-center gap-2">
          <div className="relative flex-1 max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-fg-subtle" />
            <input
              type="text"
              value={query}
              onChange={(e) => handleSearch(e.target.value)}
              placeholder={searchPlaceholder}
              className="ui-control ui-interactive h-9 w-full pl-9 pr-8 text-sm"
            />
            {query && (
              <button
                type="button"
                onClick={() => handleSearch("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-fg-subtle hover:text-fg-muted"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
          {selectable && selected.length > 0 && (
            <span className="ui-meta">{selected.length} selected</span>
          )}
        </div>
      )}

      <div className="ui-surface w-full min-w-0 overflow-x-auto [contain:inline-size]">
        <table className="w-full min-w-[640px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-line">
              {selectable && (
                <th className="w-10 px-3 py-3">
                  <input
                    type="checkbox"
                    checked={paginated.length > 0 && selected.length === paginated.length}
                    ref={(el) => {
                      if (el) {
                        el.indeterminate =
                          selected.length > 0 && selected.length < paginated.length;
                      }
                    }}
                    onChange={toggleAll}
                    className="h-3.5 w-3.5 rounded border-line-strong accent-primary"
                  />
                </th>
              )}
              {columns.map((col) => (
                <th
                  key={col.key}
                  style={{ width: col.width }}
                  className={clsx(
                    "px-4 text-left font-mono text-[11px] font-normal tracking-wide text-fg-subtle select-none",
                    compact ? "py-2" : "py-3",
                    col.align === "center" && "text-center",
                    col.align === "right" && "text-right",
                    col.sortable && "cursor-pointer hover:text-fg-soft transition-colors",
                  )}
                  onClick={col.sortable ? () => handleSort(col.key) : undefined}
                >
                  <span className="inline-flex items-center gap-1.5">
                    {col.header}
                    <SortIcon col={col} />
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              Array.from({ length: pageSize }).map((_, i) => (
                <tr key={i} className="border-b border-line">
                  {selectable && (
                    <td className="px-3 py-3">
                      <div className="h-4 w-4 rounded bg-elevated-2 animate-pulse" />
                    </td>
                  )}
                  {columns.map((col) => (
                    <td key={col.key} className="px-4 py-3">
                      <div className="h-3 rounded-full bg-elevated-2 animate-pulse" />
                    </td>
                  ))}
                </tr>
              ))
            ) : paginated.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length + (selectable ? 1 : 0)}
                  className="px-4 py-12 text-center text-sm text-fg-subtle"
                >
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              paginated.map((row, i) => (
                <tr
                  key={rowId(row)}
                  onClick={selectable ? () => toggleRow(row) : undefined}
                  className={clsx(
                    "border-b border-line last:border-b-0 transition-colors",
                    selectable && "cursor-pointer",
                    isSelected(row)
                      ? "bg-overlay/[0.04] shadow-[inset_2px_0_0_rgb(from_var(--nb-primary)_r_g_b)]"
                      : striped && i % 2 === 1
                        ? "bg-overlay/[0.015]"
                        : "",
                    !isSelected(row) && "hover:bg-overlay/[0.025]",
                  )}
                >
                  {selectable && (
                    <td className="px-3" onClick={(e) => e.stopPropagation()}>
                      <input
                        type="checkbox"
                        checked={isSelected(row)}
                        onChange={() => toggleRow(row)}
                        className="h-3.5 w-3.5 rounded border-line-strong accent-primary"
                      />
                    </td>
                  )}
                  {columns.map((col) => (
                    <td
                      key={col.key}
                      className={clsx(
                        "px-4 text-fg-soft",
                        compact ? "py-2" : "py-3",
                        col.align === "center" && "text-center",
                        col.align === "right" && "text-right",
                      )}
                    >
                      {col.render
                        ? col.render(row[col.key as keyof T], row)
                        : String(row[col.key as keyof T] ?? "")}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {pagination && (
        <div className="flex items-center justify-between text-xs text-fg-muted">
          <div className="flex items-center gap-2">
            <span>Rows per page:</span>
            <select
              value={pageSize}
              onChange={(e) => {
                setPageSize(Number(e.target.value));
                setPage(1);
              }}
              className="ui-control h-7 px-2 font-mono text-xs"
            >
              {pageSizeOptions.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
          <div className="flex items-center gap-1">
            <span className="ui-meta mr-1">
              {sorted.length === 0
                ? "0"
                : `${(page - 1) * pageSize + 1}–${Math.min(page * pageSize, sorted.length)}`}{" "}
              of {sorted.length}
            </span>
            <button
              type="button"
              disabled={page === 1}
              onClick={() => setPage((p) => p - 1)}
              className="rounded-lg border border-line bg-inset p-1 text-fg-muted hover:bg-elevated hover:text-fg disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              disabled={page >= totalPages}
              onClick={() => setPage((p) => p + 1)}
              className="rounded-lg border border-line bg-inset p-1 text-fg-muted hover:bg-elevated hover:text-fg disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default DataTable;
