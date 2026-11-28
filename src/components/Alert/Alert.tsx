import React from "react";
import clsx from "clsx";
import { AlertSize, type AlertProps } from "./Alert.types";
import { alertAccent, alertSurface } from "./Alert.variants";

export const Alert = React.forwardRef<HTMLDivElement, AlertProps>(
  (
    {
      variant = "primary",
      styleType = "filled",
      size = "md",
      title,
      icon: Icon,
      children,
      className,
      ...props
    },
    ref,
  ) => (
    <article
      ref={ref}
      role="alert"
      className={clsx(
        "flex w-full items-start gap-3 rounded-xl",
        variant === "text" ? "bg-transparent" : alertSurface[styleType],
        AlertSize[size],
        className,
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        className={clsx("flex h-5 shrink-0 items-center", alertAccent[variant])}
      >
        {Icon ? <Icon size={15} strokeWidth={2} /> : <span className="ui-dot" />}
      </span>

      <div className="min-w-0 flex-1">
        {title && <h3 className="text-sm font-medium leading-5 text-fg">{title}</h3>}
        {children && (
          <div className={clsx("text-[13px] leading-5 text-fg-muted", title && "mt-0.5")}>
            {children}
          </div>
        )}
      </div>
    </article>
  ),
);

export default Alert;

Alert.displayName = "Alert";
