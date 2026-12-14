import React from "react";
import { ChevronRight } from "lucide-react";
import { safeHref } from "../../utils/safeHref";
import { renderIcon } from "../../utils/renderIcon";
import clsx from "../../utils/clsx";
import type { BreadcrumbItem, BreadcrumbsProps } from "./types";

export type { BreadcrumbItem, BreadcrumbsProps } from "./types";

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({
  items,
  separator,
  variant = "plain",
  ariaLabel = "Breadcrumb",
  className = "",
}) => {
  const itemClasses =
    "inline-flex h-7 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-2 text-[13px] tracking-tight ui-interactive ui-focus";
  const linkClasses = clsx(
    itemClasses,
    "text-fg-subtle hover:bg-overlay/[0.04] hover:text-fg ui-press",
  );
  const staticClasses = (isLast: boolean) =>
    clsx(
      itemClasses,
      isLast
        ? clsx("font-medium text-fg", variant === "contained" && "ui-active")
        : "text-fg-subtle",
    );

  const renderItemContent = (item: BreadcrumbItem, isLast: boolean) => {
    const icon = renderIcon(
      item.icon,
      clsx("h-3.5 w-3.5", isLast ? "text-fg-muted" : "text-fg-subtle"),
      "shrink-0",
    );

    const content = (
      <>
        {icon}
        <span className="truncate">{item.label}</span>
      </>
    );

    if (item.href && !isLast) {
      return (
        <a href={safeHref(item.href)} onClick={item.onClick} className={linkClasses}>
          {content}
        </a>
      );
    }

    if (item.onClick && !isLast) {
      return (
        <button type="button" onClick={item.onClick} className={linkClasses}>
          {content}
        </button>
      );
    }

    return (
      <span className={staticClasses(isLast)} aria-current={isLast ? "page" : undefined}>
        {content}
      </span>
    );
  };

  return (
    <nav
      aria-label={ariaLabel}
      className={clsx(
        "min-w-0",
        variant === "contained"
          ? "inline-flex max-w-full items-center rounded-xl border border-line bg-inset p-1"
          : "w-full",
        className,
      )}
    >
      <ol className="no-scrollbar flex min-w-0 items-center gap-0.5 overflow-x-auto">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li
              key={`${item.label}-${index}`}
              className="inline-flex shrink-0 items-center gap-0.5"
            >
              {renderItemContent(item, isLast)}
              {!isLast && (
                <span aria-hidden="true" className="inline-flex shrink-0 text-fg-faint">
                  {separator ?? <ChevronRight className="h-3.5 w-3.5" />}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default Breadcrumbs;
