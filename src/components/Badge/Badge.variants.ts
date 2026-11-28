import type { Size } from "../../type/common";
import type { BadgeVariant } from "./Badge.types";

export const variantStyles: Record<BadgeVariant, string> = {
  neutral:
    "text-fg-soft border-white/[0.08] bg-white/[0.04] shadow-[inset_0_1px_0_rgb(255_255_255/0.05)]",
  primary:
    "text-canvas border-white/70 bg-gradient-to-b from-white to-fg-soft shadow-[inset_0_1px_0_rgb(255_255_255/0.9),0_0_12px_-4px_rgb(255_255_255/0.4)]",
  success:
    "text-fg-soft border-success/20 bg-success/[0.06] shadow-[inset_0_1px_0_rgb(255_255_255/0.04)]",
  warning:
    "text-fg-soft border-warning/20 bg-warning/[0.06] shadow-[inset_0_1px_0_rgb(255_255_255/0.04)]",
  danger:
    "text-fg-soft border-danger/20 bg-danger/[0.06] shadow-[inset_0_1px_0_rgb(255_255_255/0.04)]",
  info: "text-fg-soft border-info/20 bg-info/[0.06] shadow-[inset_0_1px_0_rgb(255_255_255/0.04)]",
};

/** Status dot colour (rendered with currentColor). */
export const dotStyles: Record<BadgeVariant, string> = {
  neutral: "text-fg-subtle",
  primary: "text-canvas",
  success: "text-success",
  warning: "text-warning",
  danger: "text-danger",
  info: "text-info",
};

export const sizeStyles: Record<Size, string> = {
  sm: "h-[22px] gap-1.5 px-2 text-[11px] [&_svg]:h-3 [&_svg]:w-3",
  md: "h-6 gap-1.5 px-2.5 text-xs [&_svg]:h-3.5 [&_svg]:w-3.5",
  lg: "h-7 gap-2 px-3 text-[13px] [&_svg]:h-4 [&_svg]:w-4",
};

export const radiusStyles: Record<Size, string> = {
  sm: "rounded-md",
  md: "rounded-md",
  lg: "rounded-lg",
};
