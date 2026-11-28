import React from "react";
import clsx from "clsx";
import { ArrowUpRight, Eye } from "lucide-react";
import formatRelativeTime from "../../utils/date/formatRelativeTime";
import type { CardProps } from "./Post.types";
import {
  imageStyles,
  orientationStyles,
  sizeStyles,
  textSizeVariant,
  variantStyles,
} from "./Post.variants";
import { formatNumber } from "../../utils/numberFormatter/formatter";

const PostCard: React.FC<CardProps> = ({
  title,
  description,
  variant = "default",
  size = "md",
  textSize = "sm",
  tags,
  views = 0,
  orientation = "horizontal",
  imageUrl,
  date = "",
  className = "",
  children,
}) => {
  const parsedDate = date ? new Date(date) : null;
  const hasDate = parsedDate !== null && !Number.isNaN(parsedDate.getTime());
  const meta = textSizeVariant[textSize];

  return (
    <article
      className={clsx(
        "group relative overflow-hidden rounded-2xl text-fg transition-[transform,border-color,background-color] duration-300 hover:-translate-y-0.5",
        variantStyles[variant],
        sizeStyles[size],
        orientationStyles[orientation],
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-overlay/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      {imageUrl && (
        <div
          className={clsx(
            "relative overflow-hidden rounded-xl bg-inset ring-1 ring-inset ring-overlay/[0.06]",
            imageStyles[orientation],
          )}
        >
          <img
            src={imageUrl}
            alt={title}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-xl bg-gradient-to-t from-black/40 via-transparent to-transparent shadow-[inset_0_0_0_1px_rgb(255_255_255/calc(0.06*var(--nb-hl)))]"
          />
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col px-3 pb-2.5 pt-3">
        {hasDate && (
          <p className={clsx("ui-meta flex items-center gap-2", meta)}>
            <span className="ui-dot !h-1.5 !w-1.5 text-success" aria-hidden="true" />
            <span>Updated {formatRelativeTime(parsedDate)}</span>
          </p>
        )}

        <div className="mt-2 flex items-start justify-between gap-3">
          <h3 className="text-[15px] font-medium leading-snug tracking-tight text-fg">{title}</h3>
          <ArrowUpRight
            aria-hidden="true"
            className="mt-0.5 h-4 w-4 shrink-0 text-fg-faint transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg"
          />
        </div>

        {description && (
          <p className="mt-1.5 line-clamp-3 whitespace-pre-wrap break-words text-[13px] leading-5 text-fg-muted">
            {description}
          </p>
        )}

        {children && <div className="mt-3">{children}</div>}

        <div className="min-h-3.5 flex-1" aria-hidden="true" />

        <div className="flex items-center justify-between gap-3 border-t border-line pt-2.5">
          <div className="flex min-w-0 flex-wrap gap-1">
            {tags?.map((value) => (
              <span
                key={value}
                className={clsx(
                  "inline-flex h-5 items-center rounded-md border border-line bg-overlay/[0.03] px-1.5 font-mono text-fg-muted",
                  meta,
                )}
              >
                <span className="text-fg-faint" aria-hidden="true">
                  #
                </span>
                <span>{value}</span>
              </span>
            ))}
          </div>
          <p className={clsx("ui-meta flex shrink-0 items-center gap-1.5", meta)}>
            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{formatNumber(views)} Views</span>
          </p>
        </div>
      </div>
    </article>
  );
};

export default PostCard;
