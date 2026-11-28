import React, { forwardRef } from "react";
import clsx from "clsx";
import { Spinner } from "./Icon";
import { variantStyles, type Variant } from "../theme";
import type { Size } from "../../type/common";

export type Appearance = "filled" | "outlined";

type Variants = {
  [key in Variant]: {
    [key in Appearance]: string;
  };
};

type Sizes = {
  [key in Size]: string;
};

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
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
      type,
      ...props
    },
    ref,
  ) => {
    const baseStyles =
      [
        "group/btn isolate inline-flex select-none items-center justify-center gap-2 overflow-hidden whitespace-nowrap font-medium tracking-tight",
        "ui-interactive ui-press ui-focus [&_svg]:h-4 [&_svg]:w-4 [&_svg]:shrink-0",
        "before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:-translate-x-full before:bg-gradient-to-r before:from-transparent before:via-white/[0.12] before:to-transparent",
        "before:transition-transform before:duration-700 before:ease-out hover:before:translate-x-full",
        "disabled:pointer-events-none disabled:opacity-40 disabled:shadow-none",
      ].join(" ");

    const variants: Variants = variantStyles;

    const sizes: Sizes = {
      sm: "h-8 rounded-lg px-3 text-[13px]",
      md: "h-10 rounded-xl px-4 text-sm",
      lg: "h-12 rounded-xl px-5 text-[15px]",
    };

    return (
      <button
        ref={ref}
        className={clsx(
          baseStyles,
          // The hover sheen needs a positioned parent; keep caller-supplied positioning.
          !/(^|\s)(absolute|fixed|sticky)(\s|$)/.test(className ?? "") && "relative",
          variants[variant][appearance],
          sizes[size],
          {
            "w-full": fullWidth,
          },
          className,
        )}
        type={type ?? "button"}
        disabled={disabled || loading}
        {...props}
      >
        {loading && <Spinner className="h-4 w-4 opacity-80" />}
        {children}
      </button>
    );
  },
);

Button.displayName = "Button";
