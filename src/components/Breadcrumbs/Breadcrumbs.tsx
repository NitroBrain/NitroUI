import React from "react";
import { ChevronRight } from "lucide-react";
import clsx from "clsx";

export interface BreadcrumbItem {
  label: string;
  href?: string;
  onClick?: () => void;
}

export interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  separator?: React.ReactNode;
  className?: string;
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ items, separator, className = "" }) => {
  const renderItemContent = (item: BreadcrumbItem, isLast: boolean) => {
    if (item.href && !isLast) {
      return (
        <a
          href={item.href}
          onClick={item.onClick}
          className="hover:text-slate-900 ui-focus-ring ui-interactive ui-press transition-colors"
        >
          {item.label}
        </a>
      );
    }

    if (item.onClick && !isLast) {
      return (
        <button
          type="button"
          onClick={item.onClick}
          className="hover:text-slate-900 ui-focus-ring ui-interactive ui-press transition-colors rounded-md"
        >
          {item.label}
        </button>
      );
    }

    return <span className={isLast ? "font-medium text-slate-900" : ""}>{item.label}</span>;
  };

  return (
    <nav aria-label="Breadcrumb" className={clsx("w-full", className)}>
      <ol className="flex flex-wrap items-center gap-2 text-sm text-slate-500">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={`${item.label}-${index}`} className="inline-flex items-center gap-2">
              {renderItemContent(item, isLast)}
              {!isLast && (separator ?? <ChevronRight className="h-4 w-4" />)}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default Breadcrumbs;
