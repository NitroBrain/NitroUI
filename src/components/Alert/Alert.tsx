import React from "react";
import clsx from "clsx";
import { AlertSize, type AlertProps } from "./Alert.types";
import { variantsAlert } from "./Alert.variants";

export const Alert = React.forwardRef<HTMLDivElement, AlertProps>(
  (
    {
      variant = "primary",
      styleType = "filled",
      size = "md",
      title,
      icon,
      children,
      className,
      ...props
    },
    ref,
  ) => {
    const Icon = icon || variantsAlert[variant].icon;

    return (
      <article
        ref={ref}
        role="alert"
        className={clsx(
          "w-full rounded-lg p-4 duration-100",
          variantsAlert[variant][styleType],
          AlertSize[size],
          "ui-focus-ring",
          className,
        )}
        {...props}
      >
        {title && (
          <header className="flex items-center gap-2 mb-1">
            {Icon && <Icon size={18} />}
            <h3 className="font-semibold tracking-tight">{title}</h3>
          </header>
        )}
        <div>{children}</div>
      </article>
    );
  },
);

export default Alert;

Alert.displayName = "Alert";
