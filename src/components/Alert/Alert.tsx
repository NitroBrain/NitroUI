import React from "react";
import clsx from "clsx";
import { modernVariantStyles, type Variant } from "../theme";
import {
  Info,
  CheckCircle,
  AlertTriangle,
  XCircle,
  HelpCircle,
  Circle,
} from "lucide-react";

export type AlertVariant = Variant;

export type AlertStyle = "filled" | "outlined";

export interface AlertProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: AlertVariant;
  styleType?: AlertStyle;
  title?: string;
  size?: "sm" | "md" | "lg";
  icon?: React.ElementType;
}

const variants: Record<
  AlertVariant,
  { filled: string; outlined: string; icon: React.ElementType }
> = {
  primary: {
    ...modernVariantStyles.primary,
    icon: Info,
  },
  white: {
    ...modernVariantStyles.white,
    icon: Circle,
  },
  secondary: {
    ...modernVariantStyles.secondary,
    icon: Circle,
  },
  success: {
    ...modernVariantStyles.success,
    icon: CheckCircle,
  },
  info: {
    ...modernVariantStyles.info,
    icon: Info,
  },
  warning: {
    ...modernVariantStyles.warning,
    icon: AlertTriangle,
  },
  help: {
    ...modernVariantStyles.help,
    icon: HelpCircle,
  },
  danger: {
    ...modernVariantStyles.danger,
    icon: XCircle,
  },
  text: {
    ...modernVariantStyles.text,
    icon: Info,
  },
};

const sizes: Record<"sm" | "md" | "lg", string> = {
  sm: "px-3 py-3 text-sm",
  md: "px-4 py-4 text-base",
  lg: "px-5 py-5 text-lg",
};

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
    ref
  ) => {
    const Icon = icon || variants[variant].icon;

    return (
      <article
        ref={ref}
        role="alert"
        className={clsx(
          "w-full rounded-lg p-4 duration-100",
          variants[variant][styleType],
          sizes[size],
          "ui-focus-ring",
          className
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
  }
);

Alert.displayName = "Alert";
