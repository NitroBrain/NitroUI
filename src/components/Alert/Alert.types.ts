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
  sm: "p-3",
  md: "p-4",
  lg: "p-5",
};
