import React from "react";
import clsx from "clsx";

type ProgressVariant = "primary" | "success" | "warning" | "danger";

export interface ProgressBarProps {
  value: number;
  max?: number;
  showLabel?: boolean;
  variant?: ProgressVariant;
  className?: string;
}

const variantStyles: Record<ProgressVariant, string> = {
  primary: "[&::-webkit-progress-value]:bg-slate-900 [&::-moz-progress-bar]:bg-slate-900",
  success: "[&::-webkit-progress-value]:bg-emerald-600 [&::-moz-progress-bar]:bg-emerald-600",
  warning: "[&::-webkit-progress-value]:bg-amber-500 [&::-moz-progress-bar]:bg-amber-500",
  danger: "[&::-webkit-progress-value]:bg-rose-600 [&::-moz-progress-bar]:bg-rose-600",
};

export const ProgressBar: React.FC<ProgressBarProps> = ({
  value,
  max = 100,
  showLabel = true,
  variant = "primary",
  className = "",
}) => {
  const safeValue = Math.max(0, Math.min(value, max));
  const percent = Math.round((safeValue / max) * 100);

  return (
    <div className={clsx("w-full", className)}>
      <progress
        value={safeValue}
        max={max}
        className={clsx(
          "h-2 w-full overflow-hidden rounded-full [&::-webkit-progress-bar]:rounded-full [&::-webkit-progress-bar]:bg-slate-200 [&::-webkit-progress-value]:rounded-full",
          variantStyles[variant],
        )}
      />
      {showLabel && <p className="mt-1 text-xs font-medium text-slate-600">{percent}%</p>}
    </div>
  );
};

export default ProgressBar;
