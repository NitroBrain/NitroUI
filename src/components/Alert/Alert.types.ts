import type { Size } from "../../type/common";
import type { Variant } from "../theme";

export type AlertVariant = Variant;
export type AlertStyle = "filled" | "outlined";

export interface AlertProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  variant?: AlertVariant;
  styleType?: AlertStyle;
  title?: React.ReactNode;
  size?: Size;
  icon?: React.ElementType;
  action?: React.ReactNode;
  onDismiss?: () => void;
  dismissLabel?: string;
}

export const AlertSize: Record<Size, string> = {
  sm: "gap-2.5 px-3 py-2.5",
  md: "gap-3 px-4 py-3.5",
  lg: "gap-3.5 px-5 py-4",
};
