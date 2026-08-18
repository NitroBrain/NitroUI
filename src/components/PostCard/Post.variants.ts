import type { Orientation, Size, TextSIze, Variant } from "./Post.types";

export const textSizeVariant: Record<TextSIze, string> = {
  sm: "text-[13px]",
  md: "text-[16px]",
  lg: "text-[19px]",
};

export const variantStyles: Record<Variant, string> = {
  default: "ui-surface",
  glass: "bg-white/80 backdrop-blur-xl border border-slate-200 shadow-sm",
  gradient: "bg-slate-900 text-white border border-slate-900 shadow-md",
  minimal: "bg-transparent dark:bg-transparent border-0 shadow-none",
  outlined: "bg-transparent dark:bg-transparent border border-slate-300 shadow-none",
};

export const sizeStyles: Record<Size, string> = {
  sm: "w-64 p-2",
  md: "w-80 p-3",
  lg: "w-96 p-4",
};

export const orientationStyles: Record<Orientation, string> = {
  vertical: "flex flex-col",
  horizontal: "flex flex-row items-stretch gap-4 w-full",
};
