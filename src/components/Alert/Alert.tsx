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
    const recipe = variantsAlert[variant];
    const Icon = icon || recipe.icon;

    return (
      <article
        ref={ref}
        role="alert"
        className={clsx(
          "relative flex w-full items-start gap-3 overflow-hidden rounded-2xl border shadow-highlight",
          recipe[styleType],
          AlertSize[size],
          className,
        )}
        {...props}
      >
        {variant !== "text" && (
          <span
            aria-hidden="true"
            className={clsx(
              "pointer-events-none absolute inset-y-4 left-0 w-[2px] rounded-r-full bg-current shadow-[0_0_12px_currentColor]",
              recipe.accent,
            )}
          />
        )}

        {Icon && (
          <span
            className={clsx(
              "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border shadow-highlight",
              recipe.chip,
            )}
          >
            <Icon size={15} strokeWidth={2} aria-hidden="true" />
          </span>
        )}

        <div className={clsx("min-w-0 flex-1", !title && "self-center")}>
          {title && (
            <h3 className="text-sm font-medium leading-5 tracking-tight text-fg">{title}</h3>
          )}
          <div className={clsx("text-[13px] leading-5 text-fg-muted", title && "mt-0.5")}>
            {children}
          </div>
        </div>
      </article>
    );
  },
);

export default Alert;

Alert.displayName = "Alert";
