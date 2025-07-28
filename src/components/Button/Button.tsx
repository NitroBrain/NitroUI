import React from "react";
import clsx from "clsx";

export type Variant =
  | "primary"
  | "white"
  | "secondary"
  | "success"
  | "info"
  | "warning"
  | "help"
  | "danger";

export type Size = "sm" | "md" | "lg";

interface Variants {
  [key: string]: string;
}

type Sizes = Variants;

export type ButtonProps = {
  children: React.ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = "primary",
  size = "md",
  className,
  ...props
}) => {
  const baseStyles: string = "rounded-lg font-medium transition-all";

  const variants: Variants = {
    primary: "bg-blue-800 text-white hover:bg-blue-900",
    white: "bg-white text-gray-800 hover:bg-gray-100",
    secondary: "bg-slate-500 text-white hover:bg-slate-600",
    success: "bg-green-500 text-white hover:bg-green-600",
    info: "bg-blue-500 text-white hover:bg-blue-600",
    warning: "bg-yellow-500 text-white hover:bg-yellow-600",
    help: "bg-purple-500 text-white hover:bg-purple-600",
    danger: "bg-red-500 text-white hover:bg-red-600",
  };

  const sizes: Sizes = {
    sm: "px-3 py-1 text-sm",
    md: "px-4 py-2 text-base",
    lg: "px-5 py-3 text-lg",
  };

  return (
    <button
      className={clsx(baseStyles, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </button>
  );
};
