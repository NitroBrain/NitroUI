import React, { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { Check, ChevronDown, Moon, Palette, Sun, Zap } from "lucide-react";
import type { Size } from "../../type/common";
import { useSlidingIndicator } from "../../utils/useSlidingIndicator";
import { THEME_META, THEMES, useTheme, type Theme } from "./useTheme";

export interface ThemeToggleProps {
  className?: string;
  size?: Size;
  showLabels?: boolean;
  mode?: "segmented" | "dropdown";
  themes?: Theme[];
}

const DEFAULT_SEGMENTED: Theme[] = ["dark", "white", "nitro"];

const themeIcons: Partial<Record<Theme, React.ElementType>> = {
  dark: Moon,
  white: Sun,
  nitro: Zap,
};

const sizeStyles: Record<Size, { item: string; icon: string }> = {
  sm: { item: "h-7 px-2 text-xs", icon: "h-3.5 w-3.5" },
  md: { item: "h-8 px-2.5 text-[13px]", icon: "h-4 w-4" },
  lg: { item: "h-10 px-3 text-sm", icon: "h-[18px] w-[18px]" },
};

export const ThemeToggle: React.FC<ThemeToggleProps> = ({
  className = "",
  size = "sm",
  showLabels = false,
  mode = "segmented",
  themes,
}) => {
  const { theme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const list = themes ?? (mode === "dropdown" ? THEMES : DEFAULT_SEGMENTED);
  const indicator = useSlidingIndicator<HTMLButtonElement>(theme);

  useEffect(() => {
    if (mode !== "dropdown" || !open) {
      return;
    }

    const onMouseDown = (e: MouseEvent) => {
      if (!dropdownRef.current?.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", onMouseDown);
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("mousedown", onMouseDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [mode, open]);

  if (mode === "dropdown") {
    const current = THEME_META[theme];
    return (
      <div ref={dropdownRef} className={clsx("relative inline-block", className)}>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-haspopup="listbox"
          aria-expanded={open}
          className={clsx(
            "inline-flex items-center gap-2 rounded-xl border border-line bg-inset text-fg-soft transition-colors duration-150 hover:border-line-strong hover:text-fg ui-focus",
            size === "sm" && "h-8 px-2.5 text-xs",
            size === "md" && "h-9 px-3 text-[13px]",
            size === "lg" && "h-10 px-3.5 text-sm",
          )}
        >
          <span>{current.label}</span>
          <ChevronDown
            className={clsx(
              "h-3.5 w-3.5 text-fg-subtle transition-transform duration-150",
              open && "rotate-180",
            )}
          />
        </button>

        {open && (
          <div
            role="listbox"
            aria-label="Select theme"
            className="ui-elevated animate-fade-up absolute right-0 z-50 mt-1.5 max-h-72 w-48 overflow-auto p-1"
          >
            {list.map((id) => {
              const meta = THEME_META[id];
              const active = theme === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="option"
                  aria-selected={active}
                  onClick={() => {
                    setTheme(id);
                    setOpen(false);
                  }}
                  className={clsx(
                    "flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-left text-[13px] transition-colors duration-150",
                    active ? "ui-active" : "text-fg-muted hover:bg-overlay/[0.04] hover:text-fg",
                  )}
                >
                  <span className="flex items-center gap-2 truncate">
                    <span className="truncate">{meta.label}</span>
                  </span>
                  {active && <Check className="h-3.5 w-3.5 shrink-0 text-primary" />}
                </button>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      ref={indicator.containerRef}
      role="radiogroup"
      aria-label="Theme"
      className={clsx(
        "relative inline-flex items-center gap-0.5 rounded-xl border border-line bg-inset p-1",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={clsx(
          "pointer-events-none absolute left-0 top-0 rounded-lg ui-active",
          indicator.animate && "transition-[transform,width,height] duration-500 ease-glide",
          !indicator.rect && "opacity-0",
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
      />
      {list.map((id) => {
        const active = theme === id;
        const meta = THEME_META[id];
        const Icon = themeIcons[id] ?? Palette;
        return (
          <button
            key={id}
            ref={indicator.register(id)}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={meta.label}
            title={meta.label}
            onClick={() => setTheme(id)}
            className={clsx(
              "relative inline-flex items-center justify-center gap-1.5 rounded-lg border border-transparent transition-colors duration-300 ui-focus",
              sizeStyles[size].item,
              active ? "text-fg" : "text-fg-subtle hover:text-fg-soft",
            )}
          >
            <Icon
              className={clsx(sizeStyles[size].icon, active && id === "nitro" && "text-primary")}
            />
            {showLabels && <span>{meta.label}</span>}
          </button>
        );
      })}
    </div>
  );
};

export default ThemeToggle;
