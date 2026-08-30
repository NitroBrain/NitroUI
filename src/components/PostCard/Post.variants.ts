import type { Orientation, Size, TextSIze, Variant } from "./Post.types";

export const textSizeVariant: Record<TextSIze, string> = {
  sm: "text-sm",
  md: "text-md",
  lg: "text-lg",
};

export const variantStyles: Record<Variant, string> = {
  default: "ui-surface",
  glass: "bg-white/80 backdrop-blur-xl border border-slate-200 shadow-sm",
  gradient: "bg-slate-900 text-white border border-slate-900 shadow-md",
  minimal: "bg-transparent dark:bg-transparent border-0 shadow-none",
  outlined: "bg-transparent dark:bg-transparent border border-slate-300 shadow-none",
};

export const sizeStyles: Record<Size, string> = {
  sm: "w-full max-w-sm p-2",
  md: "w-full max-w-md p-2",
  lg: "w-full max-w-lg p-2",
};

export const orientationStyles: Record<Orientation, string> = {
  vertical: "flex flex-col",
  horizontal: "flex flex-row items-stretch gap-4 w-full",
};

export const imageStyles = {
  horizontal: "rounded-2xl object-cover w-5/12 h-full",
  vertical: "rounded-2xl object-cover w-full h-48 mb-4",
} satisfies Record<Orientation, string>;
