import type { Variant } from "../theme";

export interface VariantConfig {
  accentBg: string;
  iconColor: string;
  textColor: string;
  hoverBg: string;
}

export const variants: Record<Variant, VariantConfig> = {
  primary: {
    accentBg: "bg-slate-950",
    iconColor: "text-slate-950",
    textColor: "text-slate-950 font-semibold",
    hoverBg: "hover:bg-slate-50/50",
  },
  white: {
    accentBg: "bg-slate-300",
    iconColor: "text-slate-500",
    textColor: "text-slate-800 font-semibold",
    hoverBg: "hover:bg-slate-50/50",
  },
  secondary: {
    accentBg: "bg-slate-600",
    iconColor: "text-slate-600",
    textColor: "text-slate-800 font-semibold",
    hoverBg: "hover:bg-slate-50/50",
  },
  success: {
    accentBg: "bg-emerald-600",
    iconColor: "text-emerald-600",
    textColor: "text-emerald-800 font-semibold",
    hoverBg: "hover:bg-emerald-50/30",
  },
  info: {
    accentBg: "bg-sky-600",
    iconColor: "text-sky-600",
    textColor: "text-sky-800 font-semibold",
    hoverBg: "hover:bg-sky-50/30",
  },
  warning: {
    accentBg: "bg-amber-500",
    iconColor: "text-amber-600",
    textColor: "text-amber-900 font-semibold",
    hoverBg: "hover:bg-amber-50/30",
  },
  help: {
    accentBg: "bg-violet-600",
    iconColor: "text-violet-600",
    textColor: "text-violet-800 font-semibold",
    hoverBg: "hover:bg-violet-50/30",
  },
  danger: {
    accentBg: "bg-rose-600",
    iconColor: "text-rose-600",
    textColor: "text-rose-800 font-semibold",
    hoverBg: "hover:bg-rose-50/30",
  },
  text: {
    accentBg: "bg-slate-400",
    iconColor: "text-slate-600",
    textColor: "text-slate-900 font-semibold",
    hoverBg: "hover:bg-slate-50/50",
  },
};
