import { Info, Circle, CheckCircle, AlertTriangle, HelpCircle, XCircle } from "lucide-react";
import { variantStyles, type Variant } from "../theme";

type VariantConfig = {
  filled: string;
  outlined: string;
  icon: React.ElementType;
  focusRing: string;
};

export const variants: Record<Variant, VariantConfig> = {
  primary: {
    ...variantStyles.primary,
    icon: Info,
    focusRing: "focus:ring-slate-200",
  },
  white: {
    ...variantStyles.white,
    icon: Circle,
    focusRing: "focus:ring-slate-200",
  },
  secondary: {
    ...variantStyles.secondary,
    icon: Circle,
    focusRing: "focus:ring-slate-200",
  },
  success: {
    ...variantStyles.success,
    icon: CheckCircle,
    focusRing: "focus:ring-emerald-200",
  },
  info: {
    ...variantStyles.info,
    icon: Info,
    focusRing: "focus:ring-sky-200",
  },
  warning: {
    ...variantStyles.warning,
    icon: AlertTriangle,
    focusRing: "focus:ring-amber-200",
  },
  help: {
    ...variantStyles.help,
    icon: HelpCircle,
    focusRing: "focus:ring-violet-200",
  },
  danger: {
    ...variantStyles.danger,
    icon: XCircle,
    focusRing: "focus:ring-rose-200",
  },
  text: {
    ...variantStyles.text,
    icon: Info,
    focusRing: "focus:ring-slate-200",
  },
};
