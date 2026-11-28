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
  primary: "text-primary",
  success: "text-success",
  warning: "text-warning",
  danger: "text-danger",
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
      {showLabel && (
        <div className="mb-2 flex items-baseline justify-between">
          <span className="ui-caption">Progress</span>
          <span className="ui-meta text-fg-soft">{percent}%</span>
        </div>
      )}
      <div
        role="progressbar"
        aria-valuenow={safeValue}
        aria-valuemin={0}
        aria-valuemax={max}
        className="relative h-1.5 w-full overflow-hidden rounded-full bg-overlay/[0.06] shadow-[inset_0_1px_1px_rgb(0_0_0/calc(0.4*var(--nb-sk)))]"
      >
        <div
          className={clsx(
            "h-full rounded-full bg-current shadow-[0_0_12px_0_currentColor] transition-[width] duration-500 ease-out",
            variantStyles[variant],
          )}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
};

export default ProgressBar;
