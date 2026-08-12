import { variantStyles } from "../theme";
import { Info, CheckCircle, AlertTriangle, XCircle, HelpCircle, Circle } from "lucide-react";
import type { AlertVariant } from "./Alert.types";

export const variantsAlert: Record<
  AlertVariant,
  { filled: string; outlined: string; icon: React.ElementType }
> = {
  primary: {
    ...variantStyles.primary,
    icon: Info,
  },
  white: {
    ...variantStyles.white,
    icon: Circle,
  },
  secondary: {
    ...variantStyles.secondary,
    icon: Circle,
  },
  success: {
    ...variantStyles.success,
    icon: CheckCircle,
  },
  info: {
    ...variantStyles.info,
    icon: Info,
  },
  warning: {
    ...variantStyles.warning,
    icon: AlertTriangle,
  },
  help: {
    ...variantStyles.help,
    icon: HelpCircle,
  },
  danger: {
    ...variantStyles.danger,
    icon: XCircle,
  },
  text: {
    ...variantStyles.text,
    icon: Info,
  },
};
