import React from "react";
import clsx from "clsx";
import {
  Info,
  CheckCircle,
  AlertTriangle,
  XCircle,
  HelpCircle,
  Circle,
} from "lucide-react";

export type AlertVariant =
  | "primary"
  | "white"
  | "secondary"
  | "success"
  | "info"
  | "warning"
  | "help"
  | "danger"
  | "text";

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
    filled:
      "bg-blue-800 text-white border border-blue-900 hover:bg-blue-900 focus:ring-blue-300",
    outlined:
      "border border-blue-700 text-blue-700 bg-transparent hover:bg-blue-50 focus:ring-blue-300",
    icon: Info,
  },
  white: {
    filled:
      "bg-white text-gray-800 border border-gray-300 hover:bg-gray-100 focus:ring-gray-300",
    outlined:
      "border border-gray-500 text-gray-600 bg-transparent hover:bg-gray-50 focus:ring-gray-300",
    icon: Circle,
  },
  secondary: {
    filled:
      "bg-slate-500 text-white border border-slate-600 hover:bg-slate-600 focus:ring-slate-300",
    outlined:
      "border border-slate-600 text-slate-600 bg-transparent hover:bg-slate-50 focus:ring-slate-300",
    icon: Circle,
  },
  success: {
    filled:
      "bg-green-500 text-white border border-green-600 hover:bg-green-600 focus:ring-green-300",
    outlined:
      "border border-green-700 text-green-700 bg-transparent hover:bg-green-50 focus:ring-green-300",
    icon: CheckCircle,
  },
  info: {
    filled:
      "bg-blue-500 text-white border border-blue-600 hover:bg-blue-600 focus:ring-blue-300",
    outlined:
      "border border-blue-600 text-blue-600 bg-transparent hover:bg-blue-50 focus:ring-blue-300",
    icon: Info,
  },
  warning: {
    filled:
      "bg-yellow-500 text-white border border-yellow-600 hover:bg-yellow-600 focus:ring-yellow-300",
    outlined:
      "border border-yellow-700 text-yellow-700 bg-transparent hover:bg-yellow-50 focus:ring-yellow-300",
    icon: AlertTriangle,
  },
  help: {
    filled:
      "bg-purple-500 text-white border border-purple-600 hover:bg-purple-600 focus:ring-purple-300",
    outlined:
      "border border-purple-700 text-purple-700 bg-transparent hover:bg-purple-50 focus:ring-purple-300",
    icon: HelpCircle,
  },
  danger: {
    filled:
      "bg-red-500 text-white border border-red-600 hover:bg-red-600 focus:ring-red-300",
    outlined:
      "border border-red-700 text-red-700 bg-transparent hover:bg-red-50 focus:ring-red-300",
    icon: XCircle,
  },
  text: {
    filled:
      "bg-transparent text-gray-800 border border-gray-300 hover:bg-gray-100 focus:ring-gray-200",
    outlined:
      "bg-transparent text-gray-800 hover:underline focus:ring-gray-200",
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
          className
        )}
        {...props}
      >
        {title && (
          <header className="flex items-center gap-2 mb-1">
            {Icon && <Icon size={18} />}
            <h3 className="font-bold">{title}</h3>
          </header>
        )}
        <div>{children}</div>
      </article>
    );
  }
);

Alert.displayName = "Alert";
