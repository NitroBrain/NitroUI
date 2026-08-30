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
  default: "bg-card text-card-foreground border-border",
  glass: "bg-card/70 text-card-foreground border-border/70 backdrop-blur-xl",
  gradient: "bg-card text-card-foreground border-border",
  minimal: "bg-transparent text-foreground border-transparent",
  outlined: "bg-transparent text-foreground border-border",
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
        rounded-3xl border
        transition-[border-color,background-color]
        duration-200
        ${variantStyles[variant]}
        ${sizeStyles[size]}
        ${orientationStyles[orientation]}
        ${className}
      `}
    >
      <span
        aria-hidden="true"
        className="
          absolute left-0 top-5 bottom-5
          w-0.5 rounded-full
          bg-primary
          opacity-40
          transition-opacity duration-200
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
            className="h-full w-full rounded-2xl object-cover"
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
            <h3 className="text-base font-semibold tracking-tight text-foreground">
              {title}
            </h3>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
              {description}
            </p>
          </div>

          {!buttonLabel && (
            <ArrowUpRight
              aria-hidden="true"
              className="
                h-4 w-4 shrink-0
                text-muted-foreground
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
