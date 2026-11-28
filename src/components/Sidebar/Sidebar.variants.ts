import type { Variant } from "../theme";
import type { SidebarSurface } from "./Sidebar.types";

export const surfaceStyles: Record<SidebarSurface, string> = {
  glass:
    "bg-surface border-r border-line shadow-highlight bg-[linear-gradient(180deg,rgb(255_255_255/calc(0.025*var(--nb-hl))),transparent_48px)]",
  solid: "bg-surface border-r border-line",
  muted: "bg-canvas border-r border-line",
  bordered: "bg-surface border border-line rounded-2xl shadow-highlight",
};

export interface VariantTheme {
  activeItem: string;
  activeChild: string;
  indicator: string;
  iconActive: string;
  badge: string;
}

const accent = (text: string, glow: string): VariantTheme => ({
  activeItem: `ui-active ${glow}`,
  activeChild: "bg-overlay/[0.05] text-fg",
  indicator: text,
  iconActive: text,
  badge: text,
});

export const variantThemes: Record<Variant, VariantTheme> = {
  primary: accent("text-primary", ""),
  white: accent("text-fg", ""),
  secondary: {
    ...accent("text-fg-soft", ""),
    activeItem: "bg-overlay/[0.04] text-fg border border-transparent",
  },
  success: accent("text-success", "shadow-[inset_2px_0_0_rgb(var(--nb-success))]"),
  info: accent("text-info", "shadow-[inset_2px_0_0_rgb(var(--nb-info))]"),
  warning: accent("text-warning", "shadow-[inset_2px_0_0_rgb(var(--nb-warning))]"),
  help: accent("text-help", "shadow-[inset_2px_0_0_rgb(var(--nb-help))]"),
  danger: accent("text-danger", "shadow-[inset_2px_0_0_rgb(var(--nb-danger))]"),
  text: { ...accent("text-fg", ""), activeItem: "text-fg border border-transparent" },
};
