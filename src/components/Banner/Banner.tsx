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
  info: "bg-sky-50 text-sky-900 border-sky-200",
  success: "bg-emerald-50 text-emerald-900 border-emerald-200",
  warning: "bg-amber-50 text-amber-900 border-amber-200",
  danger: "bg-rose-50 text-rose-900 border-rose-200",
};

export const Banner: React.FC<BannerProps> = ({
  title,
  description,
  variant = "info",
  action,
  className = "",
}) => (
  <section
    className={clsx("w-full rounded-2xl border p-4 shadow-sm", variantStyles[variant], className)}
  >
    <div className="flex items-start justify-between gap-4">
      <div>
        <h3 className="text-sm font-semibold">{title}</h3>
        {description && <p className="mt-1 text-sm opacity-90">{description}</p>}
      </div>
      {action && <div>{action}</div>}
    </div>
  </section>
);

export default Banner;
