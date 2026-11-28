import type { Variant } from "../theme";
import type { SidebarSurface } from "./Sidebar.types";

export const surfaceStyles: Record<SidebarSurface, string> = {
  glass: "bg-surface/70 backdrop-blur-xl border-r border-white/[0.06]",
  solid: "bg-surface border-r border-line",
  muted: "bg-canvas border-r border-line",
  bordered: "bg-surface border border-line rounded-2xl shadow-highlight",
};

export interface VariantTheme {
  activeItem: string;
  activeChild: string;
  /** Colour of the glowing dot badge (applied as text colour; the dot uses currentColor) */
  indicator: string;
  iconActive: string;
  /** Count badge text colour */
  badge: string;
}

const accent = (text: string, glow: string): VariantTheme => ({
  activeItem: `ui-active ${glow}`,
  activeChild: "bg-white/[0.05] text-fg",
  indicator: text,
  iconActive: text,
  badge: text,
});

// Literal class strings so Tailwind's JIT can see them.
export const variantThemes: Record<Variant, VariantTheme> = {
  primary: accent("text-fg", ""),
  white: accent("text-fg", ""),
  secondary: { ...accent("text-fg-soft", ""), activeItem: "bg-white/[0.04] text-fg border border-transparent" },
  success: accent("text-success", "shadow-[inset_2px_0_0_rgb(var(--nb-success))]"),
  info: accent("text-info", "shadow-[inset_2px_0_0_rgb(var(--nb-info))]"),
  warning: accent("text-warning", "shadow-[inset_2px_0_0_rgb(var(--nb-warning))]"),
  help: accent("text-help", "shadow-[inset_2px_0_0_rgb(var(--nb-help))]"),
  danger: accent("text-danger", "shadow-[inset_2px_0_0_rgb(var(--nb-danger))]"),
  text: { ...accent("text-fg", ""), activeItem: "text-fg border border-transparent" },
};
