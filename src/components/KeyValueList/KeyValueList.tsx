import React from "react";
import clsx from "clsx";

export interface KeyValueItem {
  key: string;
  value: React.ReactNode;
}

export interface KeyValueListProps {
  items: KeyValueItem[];
  className?: string;
}

export const KeyValueList: React.FC<KeyValueListProps> = ({ items, className = "" }) => (
  <dl
    className={clsx(
      "w-full divide-y divide-slate-100 rounded-2xl border border-slate-200/80 bg-white overflow-hidden shadow-sm shadow-slate-900/5",
      className,
    )}
  >
    {items.map((item) => (
      <div key={item.key} className="grid grid-cols-2 gap-3 px-4 py-3 text-sm">
        <dt className="font-medium text-slate-600">{item.key}</dt>
        <dd className="text-right text-slate-900">{item.value}</dd>
      </div>
    ))}
  </dl>
);

export default KeyValueList;
