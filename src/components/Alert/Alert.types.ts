import type { Size } from "../../type/common";
import type { Variant } from "../theme";

export type AlertVariant = Variant;

type AlertStyle = "filled" | "outlined";

export interface AlertProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: AlertVariant;
  styleType?: AlertStyle;
  title?: string;
  size?: Size;
  icon?: React.ElementType;
}

export const AlertSize: Record<Size, string> = {
  sm: "px-3 py-3 text-sm",
  md: "px-4 py-4 text-base",
  lg: "px-5 py-5 text-lg",
};
