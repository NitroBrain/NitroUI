import React from "react";
import clsx from "clsx";

export interface PanelProps {
  title?: string;
  description?: string;
  actions?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}

export const Panel: React.FC<PanelProps> = ({
  title,
  description,
  actions,
  children,
  className = "",
}) => (
  <section className={clsx("ui-surface", className)}>
    {(title || description || actions) && (
      <header className="flex items-start justify-between gap-3 border-b border-slate-200 dark:border-slate-800 px-4 py-3">
        <div>
          {title && (
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 tracking-tight">{title}</h3>
          )}
          {description && <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{description}</p>}
        </div>
        {actions && <div>{actions}</div>}
      </header>
    )}
    <div className="p-4">{children}</div>
  </section>
);

export default Panel;
