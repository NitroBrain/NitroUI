import React from "react";
import { ArrowUpRight } from "lucide-react";
import { Button } from "../Button";
import type { Orientation, Size } from "../../type/common";

type Variant = "default" | "glass" | "gradient" | "minimal" | "outlined";

interface CardProps {
  title: string;
  description: string;
  variant?: Variant;
  size?: Size;
  orientation?: Orientation;
  imageUrl?: string;
  buttonLabel?: string;
  onButtonClick?: () => void;
  className?: string;
  children?: React.ReactNode;
}

const variantStyles: Record<Variant, string> = {
  default: "ui-surface",
  glass: "border-overlay/[0.08] bg-overlay/[0.03] shadow-highlight-strong backdrop-blur-xl",
  gradient:
    "border-line bg-surface bg-[radial-gradient(90%_120%_at_100%_0%,rgb(var(--nb-help)/0.16),transparent_55%),radial-gradient(80%_100%_at_0%_100%,rgb(var(--nb-info)/0.12),transparent_60%)] shadow-highlight",
  minimal: "border-transparent bg-transparent",
  outlined: "border-line-strong border-dashed bg-transparent",
};

const sizeStyles: Record<Size, string> = {
  sm: "p-4",
  md: "p-5",
  lg: "p-6",
};

const orientationStyles: Record<Orientation, string> = {
  vertical: "flex flex-col",
  horizontal: "grid grid-cols-[auto_1fr] gap-5",
};

const Card: React.FC<CardProps> = ({
  title,
  description,
  variant = "default",
  size = "md",
  orientation = "vertical",
  imageUrl,
  buttonLabel = "Learn More",
  onButtonClick,
  className = "",
  children,
}) => {
  const hasImage = Boolean(imageUrl);

  return (
    <article
      className={`
        group relative w-full overflow-hidden
        rounded-2xl border text-fg
        transition-[border-color,background-color,transform]
        duration-300 hover:border-line-strong
        ${variantStyles[variant]}
        ${sizeStyles[size]}
        ${orientationStyles[orientation]}
        ${className}
      `}
    >
      <span
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-x-8 top-0 h-px
          bg-gradient-to-r from-transparent via-overlay/40 to-transparent
          opacity-0 transition-opacity duration-300
          group-hover:opacity-100
        "
      />

      {hasImage && (
        <div
          className={
            orientation === "horizontal"
              ? "row-span-2 w-28 shrink-0"
              : "relative mb-5 aspect-[16/9] w-full"
          }
        >
          <img
            src={imageUrl}
            alt=""
            className="h-full w-full rounded-xl object-cover ring-1 ring-overlay/[0.06]"
          />
        </div>
      )}

      <div
        className={`
          flex min-w-0 flex-col
          ${orientation === "horizontal" ? "min-h-28" : ""}
        `}
      >
        <div className="flex items-start gap-4">
          <div className="min-w-0 flex-1">
            <h3 className="text-base font-medium tracking-tight text-fg">
              {title}
            </h3>

            <p className="mt-1.5 max-w-2xl text-sm leading-6 text-fg-muted">
              {description}
            </p>
          </div>

          {!buttonLabel && (
            <ArrowUpRight
              aria-hidden="true"
              className="
                h-4 w-4 shrink-0
                text-fg-subtle
                transition-transform duration-200
                group-hover:-translate-y-0.5
                group-hover:translate-x-0.5
              "
            />
          )}
        </div>

        {children}

        {buttonLabel && (
          <div className="mt-5">
            <Button
              type="button"
              size="sm"
              variant="white"
              onClick={onButtonClick}
            >
              {buttonLabel}
            </Button>
          </div>
        )}
      </div>
    </article>
  );
};

export default Card;
