import React from "react";
import clsx from "./clsx";

export type IconProp = React.ElementType | React.ReactNode;

const isIconComponent = (icon: IconProp): icon is React.ElementType =>
  typeof icon === "function" || (typeof icon === "object" && icon !== null && "render" in icon);

/**
 * Renders an icon prop that can be either a component type (including
 * `forwardRef`/`memo` objects) or a ready-made React node.
 */
export const renderIcon = (
  icon: IconProp | null | undefined,
  className: string,
  wrapperClassName = "",
) => {
  if (!icon) {
    return null;
  }

  if (isIconComponent(icon)) {
    const Icon = icon;

    return <Icon className={className} aria-hidden="true" />;
  }

  return <span className={clsx("inline-flex", wrapperClassName, className)}>{icon}</span>;
};
