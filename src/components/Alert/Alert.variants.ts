import { Info, CheckCircle2, AlertTriangle, XCircle, HelpCircle, Sparkles, Circle } from "lucide-react";
import type { AlertVariant } from "./Alert.types";

export type AlertRecipe = {
  filled: string;
  outlined: string;
  /** Text colour; the side bar renders with currentColor */
  accent: string;
  chip: string;
  icon: React.ElementType;
};

// Class strings are literal so Tailwind's JIT can see them.
export const variantsAlert: Record<AlertVariant, AlertRecipe> = {
  primary: {
    filled: "bg-surface border-line bg-[radial-gradient(80%_140%_at_0%_0%,rgb(255_255_255/0.06),transparent_60%)]",
    outlined: "bg-transparent border-line-strong",
    accent: "text-fg",
    chip: "bg-white/[0.08] border-white/[0.12] text-fg",
    icon: Sparkles,
  },
  white: {
    filled: "bg-surface border-line bg-[radial-gradient(80%_140%_at_0%_0%,rgb(255_255_255/0.05),transparent_60%)]",
    outlined: "bg-transparent border-line-strong",
    accent: "text-fg-soft",
    chip: "bg-white/[0.06] border-white/[0.1] text-fg-soft",
    icon: Circle,
  },
  secondary: {
    filled: "bg-inset border-line",
    outlined: "bg-transparent border-line",
    accent: "text-fg-muted",
    chip: "bg-white/[0.04] border-line text-fg-muted",
    icon: Circle,
  },
  success: {
    filled: "bg-surface border-line bg-[radial-gradient(80%_140%_at_0%_0%,rgb(var(--nb-success)/0.1),transparent_60%)]",
    outlined: "bg-transparent border-success/25",
    accent: "text-success",
    chip: "bg-success/10 border-success/20 text-success",
    icon: CheckCircle2,
  },
  info: {
    filled: "bg-surface border-line bg-[radial-gradient(80%_140%_at_0%_0%,rgb(var(--nb-info)/0.1),transparent_60%)]",
    outlined: "bg-transparent border-info/25",
    accent: "text-info",
    chip: "bg-info/10 border-info/20 text-info",
    icon: Info,
  },
  warning: {
    filled: "bg-surface border-line bg-[radial-gradient(80%_140%_at_0%_0%,rgb(var(--nb-warning)/0.1),transparent_60%)]",
    outlined: "bg-transparent border-warning/25",
    accent: "text-warning",
    chip: "bg-warning/10 border-warning/20 text-warning",
    icon: AlertTriangle,
  },
  help: {
    filled: "bg-surface border-line bg-[radial-gradient(80%_140%_at_0%_0%,rgb(var(--nb-help)/0.1),transparent_60%)]",
    outlined: "bg-transparent border-help/25",
    accent: "text-help",
    chip: "bg-help/10 border-help/20 text-help",
    icon: HelpCircle,
  },
  danger: {
    filled: "bg-surface border-line bg-[radial-gradient(80%_140%_at_0%_0%,rgb(var(--nb-danger)/0.1),transparent_60%)]",
    outlined: "bg-transparent border-danger/25",
    accent: "text-danger",
    chip: "bg-danger/10 border-danger/20 text-danger",
    icon: XCircle,
  },
  text: {
    filled: "bg-transparent border-transparent",
    outlined: "bg-transparent border-line",
    accent: "text-fg-muted",
    chip: "bg-white/[0.04] border-line text-fg-muted",
    icon: Info,
  },
};
