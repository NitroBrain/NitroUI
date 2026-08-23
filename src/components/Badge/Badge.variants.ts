import type { Size } from "../../type/common";
import type { BadgeVariant } from "./Badge.types";

export const variantStyles: Record<BadgeVariant, string> = {
  neutral: "bg-slate-100 text-slate-700 border border-slate-200",
  primary: "bg-slate-900 text-white border border-slate-900",
  success: "bg-emerald-100 text-emerald-700 border border-emerald-200",
  warning: "bg-amber-100 text-amber-800 border border-amber-200",
  danger: "bg-rose-100 text-rose-700 border border-rose-200",
  info: "bg-sky-100 text-sky-700 border border-sky-200",
};

export const sizeStyles: Record<Size, string> = {
  sm: "px-2 py-0.5 text-xs",
  md: "px-2.5 py-1 text-sm",
  lg: "px-3.5 py-1.5 text-lg",
};
