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
  <div className={clsx("inline-flex rounded-full bg-slate-100 p-1 border border-transparent", className)} role="tablist">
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
            "rounded-full px-4 py-1.5 text-sm font-medium transition-colors ui-interactive ui-press",
            active
              ? "bg-white text-slate-900 shadow-sm shadow-slate-900/5"
              : "text-slate-600 hover:text-slate-900",
          )}
        >
          {item.label}
        </button>
      );
    })}
  </div>
);

export default SegmentedControl;
