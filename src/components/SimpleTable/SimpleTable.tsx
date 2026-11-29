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
  <div className={clsx("ui-surface min-w-0 overflow-x-auto [contain:inline-size]", className)}>
    <table className="w-full min-w-[560px] text-left text-sm">
      <thead className="text-fg-subtle">
        <tr>
          {columns.map((column) => (
            <th
              key={String(column.key)}
              className="px-4 py-3 font-mono text-[11px] font-normal tracking-wide"
            >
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
            <tr
              key={rowKey}
              className="border-t border-line text-fg-soft transition-colors hover:bg-overlay/[0.02]"
            >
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
