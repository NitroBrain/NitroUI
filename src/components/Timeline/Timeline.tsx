import React from "react";
import clsx from "clsx";

export interface TimelineItem {
  id: string;
  title: string;
  description?: string;
  timestamp?: string;
}

export interface TimelineProps {
  items: TimelineItem[];
  className?: string;
}

export const Timeline: React.FC<TimelineProps> = ({ items, className = "" }) => (
  <ol className={clsx("relative border-s border-slate-200", className)}>
    {items.map((item) => (
      <li key={item.id} className="ms-5 pb-6 last:pb-0">
        <span className="absolute -start-1.5 mt-1.5 h-3 w-3 rounded-full bg-slate-900" />
        <h4 className="text-sm font-semibold text-slate-900">{item.title}</h4>
        {item.timestamp && <p className="text-xs text-slate-500">{item.timestamp}</p>}
        {item.description && <p className="mt-1 text-sm text-slate-600">{item.description}</p>}
      </li>
    ))}
  </ol>
);

export default Timeline;
