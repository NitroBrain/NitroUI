import React from "react";
import clsx from "clsx";

export interface ListGroupItem {
  id: string;
  label: string;
  description?: string;
}

export interface ListGroupProps {
  items: ListGroupItem[];
  activeId?: string;
  onSelect?: (id: string) => void;
  className?: string;
}

export const ListGroup: React.FC<ListGroupProps> = ({
  items,
  activeId,
  onSelect,
  className = "",
}) => (
  <ul className={clsx("overflow-hidden ui-surface", className)}>
    {items.map((item) => {
      const active = item.id === activeId;
      return (
        <li key={item.id}>
          <button
            type="button"
            onClick={() => onSelect?.(item.id)}
            className={clsx(
              "w-full border-b border-slate-100 px-4 py-3 text-left last:border-b-0 ui-focus-ring ui-interactive ui-press",
              active ? "bg-slate-100" : "hover:bg-slate-50",
            )}
          >
            <p className="text-sm font-medium tracking-tight text-slate-900">{item.label}</p>
            {item.description && <p className="mt-1 text-xs text-slate-500">{item.description}</p>}
          </button>
        </li>
      );
    })}
  </ul>
);

export default ListGroup;
