import React from "react";
import clsx from "../../utils/clsx";
import { Badge } from "../Badge";
import type { TimelineProps, TimelineVariant } from "./types";
import { dotOffsets, dotSizes, dotStyles, railBaseStyles, railStyles } from "./styles";

const currentBadge = (label: string) => (
  <Badge variant="success" size="sm">
    {label}
  </Badge>
);

const railClass = (variant: TimelineVariant, isFirst: boolean, isLast: boolean) =>
  isFirst
    ? railStyles[variant].first
    : isLast
      ? railStyles[variant].last
      : railStyles[variant].middle;

export const Timeline: React.FC<TimelineProps> = ({ items, variant = "cards", className = "" }) => {
  const isCards = variant === "cards";

  return (
    <ol
      className={clsx(
        isCards ? "ui-surface divide-y divide-line overflow-hidden" : "w-full",
        className,
      )}
    >
      {items.map((item, index) => {
        const isFirst = index === 0;
        const isLast = index === items.length - 1;
        const status = item.status ?? (item.current ? "success" : "default");
        const label = item.currentLabel ?? "Current";

        return (
          <li
            key={item.id}
            aria-current={item.current ? "true" : undefined}
            className={clsx(
              "relative grid",
              isCards
                ? "grid-cols-[1rem_minmax(0,1fr)] gap-x-3 px-4 sm:px-5"
                : "grid-cols-[0.75rem_minmax(0,1fr)] gap-x-3",
            )}
          >
            <div className="relative flex justify-center" aria-hidden="true">
              {items.length > 1 && (
                <span className={clsx(railBaseStyles, railClass(variant, isFirst, isLast))} />
              )}
              <span
                className={clsx(
                  "relative z-10 shrink-0 rounded-full",
                  dotSizes[variant],
                  dotOffsets[variant],
                  dotStyles[status],
                )}
              />
            </div>

            <div className={clsx("min-w-0", isCards ? "py-4" : !isLast && "pb-4")}>
              <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1.5">
                <div className="min-w-0">
                  <h4
                    className={clsx(
                      "font-medium leading-snug tracking-tight text-fg",
                      isCards ? "text-[15px]" : "text-sm",
                    )}
                  >
                    {item.title}
                  </h4>

                  {(item.subtitle || item.meta) && (
                    <p className="mt-0.5 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[13px]">
                      {item.subtitle && (
                        <span className="font-medium text-fg-soft">{item.subtitle}</span>
                      )}
                      {item.subtitle && item.meta && (
                        <span aria-hidden="true" className="text-fg-faint">
                          ·
                        </span>
                      )}
                      {item.meta && <span className="text-fg-muted">{item.meta}</span>}
                    </p>
                  )}
                </div>

                {(item.current || item.timestamp) && (
                  <div className="flex shrink-0 flex-wrap items-center gap-2 pt-0.5">
                    {item.current && currentBadge(label)}
                    {item.timestamp && (
                      <span className="ui-meta whitespace-nowrap">{item.timestamp}</span>
                    )}
                  </div>
                )}
              </div>

              {item.description && (
                <p className="mt-2 max-w-[72ch] text-[13px] leading-5 text-fg-muted">
                  {item.description}
                </p>
              )}

              {item.bullets && item.bullets.length > 0 && (
                <ul className="mt-2 max-w-[72ch] space-y-1">
                  {item.bullets.map((bullet, bulletIndex) => (
                    <li
                      key={bulletIndex}
                      className="flex gap-2.5 text-[13px] leading-5 text-fg-muted"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-fg-faint"
                      />
                      <span className="min-w-0">{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}

              {item.tags && item.tags.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <Badge key={tag} size="sm" variant="neutral">
                      {tag}
                    </Badge>
                  ))}
                </div>
              )}

              {item.content && <div className="mt-3 min-w-0">{item.content}</div>}
            </div>
          </li>
        );
      })}
    </ol>
  );
};

export default Timeline;
