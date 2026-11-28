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
  info: "text-info",
  success: "text-success",
  warning: "text-warning",
  danger: "text-danger",
};

export const Banner: React.FC<BannerProps> = ({
  title,
  description,
  variant = "info",
  action,
  className = "",
}) => (
  <section className={clsx("ui-surface w-full rounded-xl px-4 py-3.5", className)}>
    <div className="flex items-center justify-between gap-4">
      <div className="flex items-start gap-3">
        <span
          className={clsx("flex h-5 shrink-0 items-center", variantStyles[variant])}
          aria-hidden="true"
        >
          <span className="ui-dot" />
        </span>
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
