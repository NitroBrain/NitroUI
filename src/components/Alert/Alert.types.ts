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
  sm: "px-3 py-2.5",
  md: "px-4 py-3.5",
  lg: "px-5 py-4",
};
