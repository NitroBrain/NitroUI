import React from "react";
import clsx from "clsx";

export interface SegmentedItem {
  id: string;
  label: string;
}

export interface SegmentedControlProps {
  items: SegmentedItem[];
  value: string;
  onChange: (id: string) => void;
  className?: string;
}

export const SegmentedControl: React.FC<SegmentedControlProps> = ({
  items,
  value,
  onChange,
  className = "",
}) => (
  <div className={clsx("inline-flex rounded-lg bg-slate-100 p-1", className)} role="tablist">
    {items.map((item) => {
      const active = item.id === value;
      return (
        <button
          key={item.id}
          type="button"
          role="tab"
          aria-selected={active}
          onClick={() => onChange(item.id)}
          className={clsx(
            "rounded-md px-3 py-1.5 text-sm transition-colors ui-focus-ring ui-interactive ui-press",
            active ? "bg-white text-slate-900 shadow-sm" : "text-slate-600 hover:text-slate-900",
          )}
        >
          {item.label}
        </button>
      );
    })}
  </div>
);

export default SegmentedControl;
