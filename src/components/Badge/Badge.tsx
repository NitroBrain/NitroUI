import React from "react";
import clsx from "clsx";
import type { BadgeProps } from "./Badge.types";
import { sizeStyles, variantStyles } from "./Badge.variants";

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = "neutral",
  size = "sm",
  rounded = true,
  className = "",
}) => (
  <span
    className={clsx(
      "inline-flex items-center font-medium tracking-tight",
      variantStyles[variant],
      sizeStyles[size],
      rounded ? "rounded-full" : "rounded-xl",
      className,
    )}
  >
    {children}
  </span>
);

export default Badge;
