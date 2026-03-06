import React from "react";
import clsx from "clsx";

type StatusDotVariant = "online" | "offline" | "away" | "busy";

export interface StatusDotProps {
  variant?: StatusDotVariant;
  label?: string;
  className?: string;
}

const variantStyles: Record<StatusDotVariant, string> = {
  online: "bg-emerald-500",
  offline: "bg-slate-400",
  away: "bg-amber-500",
  busy: "bg-rose-500",
};

export const StatusDot: React.FC<StatusDotProps> = ({
  variant = "online",
  label,
  className = "",
}) => (
  <span className={clsx("inline-flex items-center gap-2", className)}>
    <span className={clsx("h-2.5 w-2.5 rounded-full", variantStyles[variant])} aria-hidden="true" />
    {label && <span className="text-sm text-slate-700">{label}</span>}
  </span>
);

export default StatusDot;
