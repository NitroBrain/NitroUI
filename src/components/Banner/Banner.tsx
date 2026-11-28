import React from "react";
import clsx from "clsx";

type BannerVariant = "info" | "success" | "warning" | "danger";

export interface BannerProps {
  title: string;
  description?: string;
  variant?: BannerVariant;
  action?: React.ReactNode;
  className?: string;
}

const variantStyles: Record<BannerVariant, string> = {
  info: "border-info/20 [--banner:var(--nb-info)] text-info",
  success: "border-success/20 [--banner:var(--nb-success)] text-success",
  warning: "border-warning/20 [--banner:var(--nb-warning)] text-warning",
  danger: "border-danger/20 [--banner:var(--nb-danger)] text-danger",
};

export const Banner: React.FC<BannerProps> = ({
  title,
  description,
  variant = "info",
  action,
  className = "",
}) => (
  <section
    className={clsx(
      "relative w-full overflow-hidden rounded-2xl border bg-surface p-4 shadow-highlight",
      "bg-[radial-gradient(120%_140%_at_0%_0%,rgb(var(--banner)/0.14),transparent_55%)]",
      variantStyles[variant],
      className,
    )}
  >
    <div className="flex items-center justify-between gap-4">
      <div className="flex items-start gap-3">
        <span className="ui-dot mt-1.5" aria-hidden="true" />
        <div>
          <h3 className="text-sm font-medium text-fg">{title}</h3>
          {description && <p className="mt-0.5 text-sm text-fg-muted">{description}</p>}
        </div>
      </div>
      {action && <div>{action}</div>}
    </div>
  </section>
);

export default Banner;
