import React, { useState } from "react";
import clsx from "clsx";
import { type Variant } from "../theme";
import { useSlidingIndicator } from "../../utils/useSlidingIndicator";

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
  /** Render as a floating dock (default) instead of a full-width bar */
  floating?: boolean;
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

/** Active icon colour and glow indicator colour. */
const accentStyles: Record<Variant, string> = {
  primary: "text-fg",
  white: "text-fg",
  secondary: "text-fg-soft",
  success: "text-success",
  info: "text-info",
  warning: "text-warning",
  help: "text-help",
  danger: "text-danger",
  text: "text-fg",
};

const surfaceStyles: Record<NonNullable<BottomNavbarProps["surface"]>, string> = {
  glass:
    "border-white/[0.08] bg-elevated/70 backdrop-blur-xl backdrop-saturate-150 shadow-float",
  solid: "ui-elevated",
  muted: "border-line bg-inset shadow-highlight",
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
  floating = true,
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
  const indicator = useSlidingIndicator<HTMLButtonElement>(activeItemId);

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
        "z-40",
        floating
          ? clsx(
              fixed ? "fixed inset-x-0 bottom-0 flex justify-center px-4" : "flex w-full justify-center",
              fixed && (safeAreaInset ? "pb-[max(env(safe-area-inset-bottom),1rem)]" : "pb-4"),
            )
          : clsx(
              "w-full border-t",
              surfaceStyles[surface],
              "rounded-none",
              fixed && "fixed bottom-0 left-0 right-0",
              safeAreaInset && "pb-[max(env(safe-area-inset-bottom),0px)]",
            ),
        className,
      )}
    >
      <div
        ref={indicator.containerRef}
        className={clsx(
          "relative flex items-stretch gap-1 p-1.5",
          floating
            ? clsx("w-full max-w-md rounded-2xl border", surfaceStyles[surface])
            : "mx-auto w-full max-w-3xl",
          containerClassName,
        )}
      >
        <span
          aria-hidden="true"
          className={clsx(
            "pointer-events-none absolute left-0 top-0 rounded-xl ui-active",
            indicator.animate &&
              "transition-[transform,width,height,opacity] duration-500 ease-glide",
            indicator.rect ? "opacity-100" : "opacity-0",
            activeItemClassName,
          )}
          style={
            indicator.rect
              ? {
                  transform: `translate(${indicator.rect.left}px, ${indicator.rect.top}px)`,
                  width: indicator.rect.width,
                  height: indicator.rect.height,
                }
              : undefined
          }
        >
          <span
            className={clsx(
              "absolute -bottom-[7px] left-1/2 h-[2px] w-5 -translate-x-1/2 rounded-full bg-current shadow-[0_0_10px_1px_currentColor]",
              accentStyles[variant],
            )}
          />
        </span>

        {items.map((item) => {
          const active = item.id === activeItemId;

          return (
            <button
              key={item.id}
              ref={indicator.register(item.id)}
              type="button"
              disabled={item.disabled}
              onClick={() => handleItemClick(item)}
              aria-current={active ? "page" : undefined}
              aria-label={item.label}
              className={clsx(
                "group relative flex min-w-0 flex-1 flex-col items-center justify-center gap-1 rounded-xl border border-transparent px-2 transition-colors duration-300 ui-press ui-focus disabled:cursor-not-allowed disabled:opacity-40",
                showLabels ? "h-14" : "h-11",
                active ? "text-fg" : "text-fg-subtle hover:bg-white/[0.04] hover:text-fg-soft",
                itemClassName,
              )}
            >
              <span
                className={clsx(
                  "relative inline-flex items-center justify-center [&_svg]:h-[18px] [&_svg]:w-[18px] transition-[color,transform] duration-300",
                  active && "-translate-y-px",
                  active && accentStyles[variant],
                  iconClassName,
                )}
              >
                {item.icon}
                {typeof item.badge === "number" && item.badge > 0 && (
                  <span className="absolute -right-2.5 -top-1.5 flex h-3.5 min-w-3.5 items-center justify-center rounded-full bg-fg px-1 font-mono text-[8px] font-medium leading-none text-canvas ring-2 ring-elevated">
                    {item.badge > 99 ? "99+" : item.badge}
                  </span>
                )}
              </span>

              {showLabels && (
                <span
                  className={clsx(
                    "max-w-full truncate text-[11px] tracking-tight",
                    active ? "text-fg" : "",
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
