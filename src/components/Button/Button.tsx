import React, { forwardRef } from "react";
import clsx from "clsx";
import { Spinner } from "./Icon";

export type Variant =
  | "primary"
  | "white"
  | "secondary"
  | "success"
  | "info"
  | "warning"
  | "help"
  | "danger"
  | "text";

export type Appearance = "filled" | "outlined";

export type Size = "sm" | "md" | "lg";

type Variants = {
  [key in Variant]: {
    [key in Appearance]: string;
  };
};

type Sizes = {
  [key in Size]: string;
};

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  appearance?: Appearance;
  loading?: boolean;
  fullWidth?: boolean;
  className?: string;
  children: React.ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      variant = "primary",
      size = "md",
      appearance = "filled",
      loading = false,
      fullWidth = false,
      className,
      disabled,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      "inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";

    const variants: Variants = {
      primary: {
        filled: "bg-blue-800 text-white hover:bg-blue-900 focus:ring-blue-300",
        outlined:
          "border border-blue-600 text-blue-600 bg-transparent hover:bg-blue-50 focus:ring-blue-300",
      },
      white: {
        filled: "bg-white text-gray-800 hover:bg-gray-100 focus:ring-gray-300",
        outlined:
          "border border-gray-600 text-gray-600 bg-transparent hover:bg-gray-50 focus:ring-gray-300",
      },
      secondary: {
        filled:
          "bg-slate-500 text-white hover:bg-slate-600 focus:ring-slate-300",
        outlined:
          "border border-slate-500 text-slate-500 bg-transparent hover:bg-slate-50 focus:ring-slate-300",
      },
      success: {
        filled:
          "bg-green-500 text-white hover:bg-green-600 focus:ring-green-300",
        outlined:
          "border border-green-600 text-green-600 bg-transparent hover:bg-green-50 focus:ring-green-300",
      },
      info: {
        filled: "bg-blue-500 text-white hover:bg-blue-600 focus:ring-blue-300",
        outlined:
          "border border-blue-500 text-blue-500 bg-transparent hover:bg-blue-50 focus:ring-blue-300",
      },
      warning: {
        filled:
          "bg-yellow-500 text-white hover:bg-yellow-600 focus:ring-yellow-300",
        outlined:
          "border border-yellow-600 text-yellow-600 bg-transparent hover:bg-yellow-50 focus:ring-yellow-300",
      },
      help: {
        filled:
          "bg-purple-500 text-white hover:bg-purple-600 focus:ring-purple-300",
        outlined:
          "border border-purple-600 text-purple-600 bg-transparent hover:bg-purple-50 focus:ring-purple-300",
      },
      danger: {
        filled: "bg-red-500 text-white hover:bg-red-600 focus:ring-red-300",
        outlined:
          "border border-red-600 text-red-600 bg-transparent hover:bg-red-50 focus:ring-red-300",
      },
      text: {
        filled:
          "bg-transparent text-gray-800 hover:bg-gray-100 focus:ring-gray-200",
        outlined:
          "bg-transparent text-gray-800 hover:underline focus:ring-gray-200",
      },
    };

    const sizes: Sizes = {
      sm: "px-3 py-1 text-sm",
      md: "px-4 py-2 text-base",
      lg: "px-5 py-3 text-lg",
    };

    return (
      <button
        ref={ref}
        className={clsx(
          baseStyles,
          variants[variant][appearance],
          sizes[size],
          {
            "w-full": fullWidth,
          },
          className
        )}
        disabled={disabled || loading}
        {...props}
      >
        {loading && <Spinner />}
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
