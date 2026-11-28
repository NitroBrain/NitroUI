import type { Orientation, Size, TextSIze, Variant } from "./Post.types";

export const textSizeVariant: Record<TextSIze, string> = {
  sm: "text-[11px]",
  md: "text-xs",
  lg: "text-[13px]",
};

export const variantStyles: Record<Variant, string> = {
  default: "ui-surface hover:border-line-strong",
  glass:
    "border border-overlay/[0.08] bg-overlay/[0.03] shadow-highlight-strong backdrop-blur-xl hover:border-overlay/[0.14]",
  gradient:
    "border border-line bg-surface bg-[radial-gradient(90%_120%_at_100%_0%,rgb(var(--nb-help)/0.16),transparent_55%),radial-gradient(70%_90%_at_0%_100%,rgb(var(--nb-pink)/0.08),transparent_60%)] shadow-highlight hover:border-line-strong",
  minimal: "border border-transparent bg-transparent hover:bg-overlay/[0.02]",
  outlined: "border border-dashed border-line-strong bg-transparent hover:border-fg-faint",
};

export const sizeStyles: Record<Size, string> = {
  sm: "w-full max-w-sm",
  md: "w-full max-w-md",
  lg: "w-full max-w-lg",
};

export const orientationStyles: Record<Orientation, string> = {
  vertical: "flex flex-col gap-1 p-1.5",
  horizontal: "flex flex-row items-stretch gap-1 p-1.5",
};

export const imageStyles = {
  horizontal: "w-[38%] shrink-0 self-stretch min-h-[148px]",
  vertical: "aspect-[16/10] w-full",
} satisfies Record<Orientation, string>;
