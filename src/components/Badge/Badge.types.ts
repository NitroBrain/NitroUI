import type { Size } from "../../type/common";

export type BadgeVariant = "neutral" | "primary" | "success" | "warning" | "danger" | "info";

export interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  size?: Size;
  /** Fully rounded pill instead of the default soft-square chip */
  rounded?: boolean;
  /** Show the glowing status dot (defaults to true for coloured variants) */
  dot?: boolean;
  className?: string;
}
