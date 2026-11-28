import type { Variant } from "../theme";

export interface VariantConfig {
  accentBg: string;
  iconColor: string;
  textColor: string;
  hoverBg: string;
}

export const variants: Record<Variant, VariantConfig> = {
  primary: {
    accentBg: "bg-primary",
    iconColor: "text-primary",
    textColor: "text-fg",
    hoverBg: "hover:bg-overlay/[0.02]",
  },
  white: {
    accentBg: "bg-line-strong",
    iconColor: "text-fg-muted",
    textColor: "text-fg",
    hoverBg: "hover:bg-overlay/[0.02]",
  },
  secondary: {
    accentBg: "bg-fg",
    iconColor: "text-fg-muted",
    textColor: "text-fg",
    hoverBg: "hover:bg-overlay/[0.02]",
  },
  success: {
    accentBg: "bg-success",
    iconColor: "text-success",
    textColor: "text-fg",
    hoverBg: "hover:bg-success/[0.04]",
  },
  info: {
    accentBg: "bg-info",
    iconColor: "text-info",
    textColor: "text-fg",
    hoverBg: "hover:bg-info/[0.04]",
  },
  warning: {
    accentBg: "bg-warning",
    iconColor: "text-warning",
    textColor: "text-fg",
    hoverBg: "hover:bg-warning/[0.04]",
  },
  help: {
    accentBg: "bg-help",
    iconColor: "text-help",
    textColor: "text-fg",
    hoverBg: "hover:bg-help/[0.04]",
  },
  danger: {
    accentBg: "bg-danger",
    iconColor: "text-danger",
    textColor: "text-fg",
    hoverBg: "hover:bg-danger/[0.04]",
  },
  text: {
    accentBg: "bg-fg-subtle",
    iconColor: "text-fg-muted",
    textColor: "text-fg",
    hoverBg: "hover:bg-overlay/[0.02]",
  },
};
