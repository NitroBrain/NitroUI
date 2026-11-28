import type { Size } from "../../type/common";
import type { BadgeVariant } from "./Badge.types";

export const variantStyles: Record<BadgeVariant, string> = {
  neutral:
    "text-fg-soft border-overlay/[0.08] bg-overlay/[0.04] shadow-[inset_0_1px_0_rgb(255_255_255/calc(0.05*var(--nb-hl)))]",
  primary:
    "text-primary-fg border-primary-hi/60 bg-primary bg-gradient-to-b from-primary-hi to-primary shadow-[inset_0_1px_0_rgb(255_255_255/0.3),0_0_12px_-4px_rgb(var(--nb-primary)/calc(0.5*var(--nb-glow)))]",
  success:
    "text-fg-soft border-success/20 bg-success/[0.06] shadow-[inset_0_1px_0_rgb(255_255_255/calc(0.04*var(--nb-hl)))]",
  warning:
    "text-fg-soft border-warning/20 bg-warning/[0.06] shadow-[inset_0_1px_0_rgb(255_255_255/calc(0.04*var(--nb-hl)))]",
  danger:
    "text-fg-soft border-danger/20 bg-danger/[0.06] shadow-[inset_0_1px_0_rgb(255_255_255/calc(0.04*var(--nb-hl)))]",
  info: "text-fg-soft border-info/20 bg-info/[0.06] shadow-[inset_0_1px_0_rgb(255_255_255/calc(0.04*var(--nb-hl)))]",
};

export const dotStyles: Record<BadgeVariant, string> = {
  neutral: "text-fg-subtle",
  primary: "text-primary-fg",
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
