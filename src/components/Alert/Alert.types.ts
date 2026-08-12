import type { Variant } from "../theme";

export type AlertVariant = Variant;

type AlertStyle = "filled" | "outlined";

type SizeType = "sm" | "md" | "lg";

export interface AlertProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: AlertVariant;
  styleType?: AlertStyle;
  title?: string;
  size?: "sm" | "md" | "lg";
  icon?: React.ElementType;
}

export const AlertSize: Record<SizeType, string> = {
  sm: "px-3 py-3 text-sm",
  md: "px-4 py-4 text-base",
  lg: "px-5 py-5 text-lg",
};
