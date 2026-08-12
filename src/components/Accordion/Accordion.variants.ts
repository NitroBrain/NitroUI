import { Info, Circle, CheckCircle, AlertTriangle, HelpCircle, XCircle } from "lucide-react";
import { modernVariantStyles, type Variant } from "../theme";

type VariantConfig = {
  filled: string;
  outlined: string;
  icon: React.ElementType;
  focusRing: string;
};

export const variants: Record<Variant, VariantConfig> = {
  primary: {
    ...modernVariantStyles.primary,
    icon: Info,
    focusRing: "focus:ring-slate-200",
  },
  white: {
    ...modernVariantStyles.white,
    icon: Circle,
    focusRing: "focus:ring-slate-200",
  },
  secondary: {
    ...modernVariantStyles.secondary,
    icon: Circle,
    focusRing: "focus:ring-slate-200",
  },
  success: {
    ...modernVariantStyles.success,
    icon: CheckCircle,
    focusRing: "focus:ring-emerald-200",
  },
  info: {
    ...modernVariantStyles.info,
    icon: Info,
    focusRing: "focus:ring-sky-200",
  },
  warning: {
    ...modernVariantStyles.warning,
    icon: AlertTriangle,
    focusRing: "focus:ring-amber-200",
  },
  help: {
    ...modernVariantStyles.help,
    icon: HelpCircle,
    focusRing: "focus:ring-violet-200",
  },
  danger: {
    ...modernVariantStyles.danger,
    icon: XCircle,
    focusRing: "focus:ring-rose-200",
  },
  text: {
    ...modernVariantStyles.text,
    icon: Info,
    focusRing: "focus:ring-slate-200",
  },
};
