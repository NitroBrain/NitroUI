import React from "react";
import clsx from "clsx";

export interface EmptyStateProps {
  title: string;
  description?: string;
  icon?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title,
  description,
  icon,
  action,
  className = "",
}) => (
  <div
    className={clsx(
      "flex w-full flex-col items-center justify-center rounded-xl border border-slate-200 bg-white p-8 text-center",
      className,
    )}
  >
    {icon && <div className="mb-3 text-slate-500">{icon}</div>}
    <h3 className="text-base font-semibold text-slate-900">{title}</h3>
    {description && <p className="mt-2 max-w-md text-sm text-slate-600">{description}</p>}
    {action && <div className="mt-4">{action}</div>}
  </div>
);

export default EmptyState;
