import type { AlertVariant } from "./Alert.types";

export const alertSurface = {
  filled: "ui-surface",
  outlined: "border border-line-strong bg-transparent",
} as const;

export const alertAccent: Record<AlertVariant, string> = {
  primary: "text-fg",
  white: "text-fg",
  secondary: "text-fg-muted",
  success: "text-success",
  info: "text-info",
  warning: "text-warning",
  help: "text-help",
  danger: "text-danger",
  text: "text-fg-subtle",
};
