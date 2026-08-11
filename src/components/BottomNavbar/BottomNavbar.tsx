import React, { useState } from "react";
import clsx from "clsx";
import { type Variant } from "../theme";

export interface BottomNavbarItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  href?: string;
  disabled?: boolean;
  badge?: number;
}

export interface BottomNavbarProps {
  items: BottomNavbarItem[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  onItemClick?: (item: BottomNavbarItem) => void;
  variant?: Variant;
  surface?: "glass" | "solid" | "muted";
  fixed?: boolean;
  safeAreaInset?: boolean;
  showLabels?: boolean;
  className?: string;
  containerClassName?: string;
  itemClassName?: string;
  activeItemClassName?: string;
  iconClassName?: string;
  labelClassName?: string;
  ariaLabel?: string;
}

const activeStyles: Record<Variant, string> = {
  primary: "text-slate-900",
  white: "text-slate-900",
  secondary: "text-slate-800",
  success: "text-emerald-700",
  info: "text-sky-700",
  warning: "text-amber-700",
  help: "text-violet-700",
  danger: "text-rose-700",
  text: "text-slate-900",
};

const indicatorStyles: Record<Variant, string> = {
  primary: "bg-slate-900",
  white: "bg-slate-700",
  secondary: "bg-slate-700",
  success: "bg-emerald-600",
  info: "bg-sky-600",
  warning: "bg-amber-500",
  help: "bg-violet-600",
  danger: "bg-rose-600",
  text: "bg-slate-700",
};

const surfaceStyles: Record<NonNullable<BottomNavbarProps["surface"]>, string> = {
  glass:
    "border-t border-slate-200/70 bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/75",
  solid: "border-t border-slate-200/70 bg-white",
  muted: "border-t border-slate-200/60 bg-slate-50/95",
};

export const BottomNavbar: React.FC<BottomNavbarProps> = ({
  items,
  value,
  defaultValue,
  onValueChange,
  onItemClick,
  variant = "primary",
  surface = "glass",
  fixed = true,
  safeAreaInset = true,
  showLabels = true,
  className = "",
  containerClassName = "",
  itemClassName = "",
  activeItemClassName = "",
  iconClassName = "",
  labelClassName = "",
  ariaLabel = "Bottom navigation",
}) => {
  const [internalValue, setInternalValue] = useState<string>(defaultValue ?? items[0]?.id ?? "");

  const activeItemId = value ?? internalValue;

  const handleItemClick = (item: BottomNavbarItem) => {
    if (item.disabled) return;

    onItemClick?.(item);
    onValueChange?.(item.id);

    if (value === undefined) {
      setInternalValue(item.id);
    }

    if (item.href && typeof window !== "undefined") {
      globalThis.location.assign(item.href);
    }
  };

  if (items.length === 0) return null;

  return (
    <nav
      aria-label={ariaLabel}
      className={clsx(
        "w-full z-40",
        fixed && "fixed bottom-0 left-0 right-0",
        safeAreaInset && "pb-[max(env(safe-area-inset-bottom),0px)]",
        surfaceStyles[surface],
        className,
      )}
    >
      <div
        className={clsx(
          "mx-auto flex w-full max-w-3xl items-stretch px-2 py-1.5",
          containerClassName,
        )}
      >
        {items.map((item) => {
          const active = item.id === activeItemId;

          return (
            <button
              key={item.id}
              type="button"
              disabled={item.disabled}
              onClick={() => handleItemClick(item)}
              aria-current={active ? "page" : undefined}
              aria-label={item.label}
              className={clsx(
                "relative flex min-w-0 flex-1 flex-col items-center justify-center gap-1 rounded-lg px-2 py-2 text-slate-500 transition-colors ui-focus-ring ui-interactive ui-press disabled:cursor-not-allowed disabled:opacity-40",
                "hover:text-slate-900",
                itemClassName,
                active && clsx(activeStyles[variant], activeItemClassName),
              )}
            >
              <span
                className={clsx(
                  "absolute left-1/2 top-0 h-0.5 w-8 -translate-x-1/2 rounded-full opacity-0 transition-opacity",
                  active && clsx("opacity-100", indicatorStyles[variant]),
                )}
                aria-hidden="true"
              />

              <span
                className={clsx("relative inline-flex items-center justify-center", iconClassName)}
              >
                {item.icon}
                {typeof item.badge === "number" && item.badge > 0 && (
                  <span className="absolute -right-2 -top-1 min-w-4 rounded-full bg-slate-900 px-1.5 py-0.5 text-[10px] font-medium leading-none text-white">
                    {item.badge}
                  </span>
                )}
              </span>

              {showLabels && (
                <span
                  className={clsx(
                    "max-w-full truncate text-[11px] font-medium tracking-tight",
                    labelClassName,
                  )}
                >
                  {item.label}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNavbar;
