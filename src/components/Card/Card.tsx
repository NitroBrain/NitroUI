import React from "react";
import clsx from "clsx";
import { ArrowUpRight } from "lucide-react";
import { Button } from "../Button";
import type { Orientation, Size } from "../../type/common";

type Variant = "default" | "glass" | "gradient" | "minimal" | "outlined";

export interface CardProps {
  title: string;
  description: string;
  eyebrow?: string;
  icon?: React.ReactNode;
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
  minimal: "border-transparent bg-transparent hover:bg-overlay/[0.02]",
  outlined: "border-line-strong border-dashed bg-transparent",
};

const bodyPadding: Record<Size, string> = {
  sm: "p-2.5",
  md: "p-3.5",
  lg: "p-5",
};

const Card: React.FC<CardProps> = ({
  title,
  description,
  eyebrow,
  icon,
  variant = "default",
  size = "md",
  orientation = "vertical",
  imageUrl,
  buttonLabel = "Learn More",
  onButtonClick,
  className = "",
  children,
}) => {
  const horizontal = orientation === "horizontal";
  const hasHeader = Boolean(eyebrow || icon);

  return (
    <article
      className={clsx(
        "group relative w-full overflow-hidden rounded-2xl border p-1.5 text-fg",
        "transition-[border-color,background-color,transform] duration-300 hover:border-line-strong",
        horizontal ? "flex flex-row items-stretch gap-1" : "flex flex-col gap-1",
        variantStyles[variant],
        className,
      )}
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

      {imageUrl && (
        <div
          className={clsx(
            "relative shrink-0 overflow-hidden rounded-xl border border-line bg-inset shadow-highlight",
            horizontal ? "w-32 self-stretch min-h-32" : "aspect-[16/9] w-full",
          )}
        >
          <img src={imageUrl} alt="" className="absolute inset-0 h-full w-full object-cover" />
        </div>
      )}

      <div className={clsx("flex min-w-0 flex-1 flex-col", bodyPadding[size])}>
        {hasHeader && (
          <div className="mb-4 flex items-start justify-between gap-3">
            {eyebrow ? <span className="ui-caption pt-0.5">{eyebrow}</span> : <span />}
            {icon && (
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-line bg-inset text-fg-soft shadow-highlight [&_svg]:h-4 [&_svg]:w-4">
                {icon}
              </span>
            )}
          </div>
        )}

        <h3 className="text-[15px] font-medium leading-snug tracking-tight text-fg">{title}</h3>
        <p className="mt-1 max-w-2xl text-[13px] leading-5 text-fg-muted">{description}</p>

        {children && <div className="mt-3">{children}</div>}

        <div className="min-h-4 flex-1" aria-hidden="true" />

        <div className="flex items-center justify-between gap-3 border-t border-line pt-3">
          {buttonLabel ? (
            <Button type="button" size="sm" variant="white" onClick={onButtonClick}>
              {buttonLabel}
            </Button>
          ) : (
            <span />
          )}
          <span
            aria-hidden="true"
            className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-line bg-inset text-fg-subtle shadow-highlight transition-[color,background-color,border-color,box-shadow] duration-300 group-hover:ui-active"
          >
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-px group-hover:translate-x-px" />
          </span>
        </div>
      </div>
    </article>
  );
};

export default Card;
