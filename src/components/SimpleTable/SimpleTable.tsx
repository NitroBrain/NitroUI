import React from "react";
import clsx from "clsx";

export interface SimpleTableColumn<T> {
  key: keyof T;
  header: string;
}

export interface SimpleTableProps<T extends Record<string, React.ReactNode>> {
  columns: SimpleTableColumn<T>[];
  rows: T[];
  className?: string;
}

export const SimpleTable = <T extends Record<string, React.ReactNode>>({
  columns,
  rows,
  className = "",
}: SimpleTableProps<T>) => (
  <div className={clsx("overflow-x-auto rounded-2xl border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-slate-900 shadow-sm shadow-slate-900/5", className)}>
    <table className="min-w-full text-left text-sm">
      <thead className="bg-slate-50 text-slate-700 dark:bg-slate-800/60 dark:text-slate-300">
        <tr>
          {columns.map((column) => (
            <th key={String(column.key)} className="px-4 py-3 font-semibold">
              {column.header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => {
          const candidateId = row.id;
          const rowKey =
            typeof candidateId === "string" || typeof candidateId === "number"
              ? String(candidateId)
              : Object.entries(row)
                  .map(([key, value]) => {
                    if (
                      typeof value === "string" ||
                      typeof value === "number" ||
                      typeof value === "boolean"
                    ) {
                      return `${key}:${value}`;
                    }

                    if (value == null) {
                      return `${key}:empty`;
                    }

                    if (Array.isArray(value)) {
                      return `${key}:array-${value.length}`;
                    }

                    return `${key}:node`;
                  })
                  .join("|");

          return (
            <tr key={rowKey} className="border-t border-slate-100 dark:border-slate-800/80 text-slate-700 dark:text-slate-300">
              {columns.map((column) => (
                <td key={String(column.key)} className="px-4 py-3">
                  {row[column.key]}
                </td>
              ))}
            </tr>
          );
        })}
      </tbody>
    </table>
  </div>
);

export default SimpleTable;
