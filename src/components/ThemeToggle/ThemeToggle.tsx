import React from "react";
import clsx from "clsx";
import { Moon, Sun, Zap } from "lucide-react";
import type { Size } from "../../type/common";
import { useSlidingIndicator } from "../../utils/useSlidingIndicator";
import { useTheme, type Theme } from "./useTheme";

export interface ThemeToggleProps {
  className?: string;
  size?: Size;
  showLabels?: boolean;
}

const options: { id: Theme; label: string; icon: React.ElementType }[] = [
  { id: "dark", label: "Dark", icon: Moon },
  { id: "white", label: "White", icon: Sun },
  { id: "nitro", label: "Nitro", icon: Zap },
];

const sizeStyles: Record<Size, { item: string; icon: string }> = {
  sm: { item: "h-7 px-2 text-xs", icon: "h-3.5 w-3.5" },
  md: { item: "h-8 px-2.5 text-[13px]", icon: "h-4 w-4" },
  lg: { item: "h-10 px-3 text-sm", icon: "h-[18px] w-[18px]" },
};

export const ThemeToggle: React.FC<ThemeToggleProps> = ({
  className = "",
  size = "sm",
  showLabels = false,
}) => {
  const { theme, setTheme } = useTheme();
  const indicator = useSlidingIndicator<HTMLButtonElement>(theme);

  return (
    <div
      ref={indicator.containerRef}
      role="radiogroup"
      aria-label="Theme"
      className={clsx(
        "relative inline-flex items-center gap-0.5 rounded-xl border border-line bg-inset p-[3px] shadow-[inset_0_1px_2px_rgb(0_0_0/calc(0.25*var(--nb-sk)))]",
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
      {options.map(({ id, label, icon: Icon }) => {
        const active = theme === id;
        return (
          <button
            key={id}
            ref={indicator.register(id)}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={label}
            title={label}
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
            {showLabels && <span>{label}</span>}
          </button>
        );
      })}
    </div>
  );
};

export default ThemeToggle;
