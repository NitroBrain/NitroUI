import React from "react";
import clsx from "clsx";
import { type Variant } from "../theme";
import type { Size } from "../../type/common";

// Class strings are written out literally so Tailwind's JIT can see them.
const trackOn: Record<Variant, string> = {
  primary:
    "border-white/30 bg-white/[0.18] shadow-[inset_0_1px_2px_rgb(0_0_0/0.35),0_0_18px_-6px_rgb(255_255_255/0.55)]",
  white:
    "border-white/30 bg-white/[0.18] shadow-[inset_0_1px_2px_rgb(0_0_0/0.35),0_0_18px_-6px_rgb(255_255_255/0.55)]",
  secondary: "border-white/20 bg-white/[0.1] shadow-[inset_0_1px_2px_rgb(0_0_0/0.35)]",
  success:
    "border-success/40 bg-success/25 shadow-[inset_0_1px_2px_rgb(0_0_0/0.3),0_0_18px_-6px_rgb(var(--nb-success)/0.7)]",
  info: "border-info/40 bg-info/25 shadow-[inset_0_1px_2px_rgb(0_0_0/0.3),0_0_18px_-6px_rgb(var(--nb-info)/0.7)]",
  warning:
    "border-warning/40 bg-warning/25 shadow-[inset_0_1px_2px_rgb(0_0_0/0.3),0_0_18px_-6px_rgb(var(--nb-warning)/0.7)]",
  help: "border-help/40 bg-help/25 shadow-[inset_0_1px_2px_rgb(0_0_0/0.3),0_0_18px_-6px_rgb(var(--nb-help)/0.7)]",
  danger:
    "border-danger/40 bg-danger/25 shadow-[inset_0_1px_2px_rgb(0_0_0/0.3),0_0_18px_-6px_rgb(var(--nb-danger)/0.7)]",
  text: "border-white/20 bg-white/[0.1] shadow-[inset_0_1px_2px_rgb(0_0_0/0.35)]",
};

const knobOn: Record<Variant, string> = {
  primary: "bg-white",
  white: "bg-white",
  secondary: "bg-fg-soft",
  success: "bg-success",
  info: "bg-info",
  warning: "bg-warning",
  help: "bg-help",
  danger: "bg-danger",
  text: "bg-fg-soft",
};

/**
 * Exact geometry in px. The track uses border-box sizing with a 1px border, so the
 * knob travels: (width - 2 border) - knob - 2 * inset.
 */
const geometry: Record<Size, { w: number; h: number; knob: number; inset: number }> = {
  sm: { w: 34, h: 20, knob: 14, inset: 2 },
  md: { w: 42, h: 24, knob: 18, inset: 2 },
  lg: { w: 52, h: 30, knob: 24, inset: 2 },
};

/** How much the knob stretches while pressed. */
const STRETCH = 4;

interface SwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  size?: Size;
  variant?: Variant;
  label?: string;
  disabled?: boolean;
  className?: string;
  id?: string;
}

const Switch: React.FC<SwitchProps> = ({
  checked,
  onChange,
  size = "md",
  variant = "primary",
  label,
  disabled = false,
  className = "",
  id,
}) => {
  const g = geometry[size];
  const travel = g.w - 2 - g.knob - g.inset * 2;

  return (
    <div className={clsx("inline-flex items-center gap-2.5", disabled && "opacity-50")}>
      {label && (
        <button
          type="button"
          disabled={disabled}
          onClick={() => onChange(!checked)}
          className={clsx(
            "text-[13px] font-medium tracking-tight transition-colors",
            disabled ? "cursor-not-allowed text-fg-subtle" : "text-fg-soft hover:text-fg",
          )}
        >
          {label}
        </button>
      )}
      <button
        type="button"
        id={id}
        role="switch"
        aria-checked={checked}
        aria-label={label ?? "Switch"}
        disabled={disabled}
        onClick={() => !disabled && onChange(!checked)}
        style={
          {
            width: g.w,
            height: g.h,
            "--knob": `${g.knob}px`,
            "--knob-pressed": `${g.knob + STRETCH}px`,
            "--travel": `${travel}px`,
            "--travel-pressed": `${travel - STRETCH}px`,
          } as React.CSSProperties
        }
        className={clsx(
          "group relative inline-flex shrink-0 items-center rounded-full border",
          "transition-[background-color,border-color,box-shadow] duration-300 ease-out ui-focus",
          checked
            ? trackOn[variant]
            : "border-line bg-inset shadow-[inset_0_1px_2px_rgb(0_0_0/0.5)] hover:border-line-strong",
          disabled ? "cursor-not-allowed" : "cursor-pointer",
          className,
        )}
      >
        <span
          aria-hidden="true"
          style={{ left: g.inset, height: g.knob }}
          className={clsx(
            "absolute top-1/2 -mt-[calc(var(--knob)/2)] rounded-full",
            "w-[var(--knob)]",
            checked ? "translate-x-[var(--travel)]" : "translate-x-0",
            !disabled &&
              (checked
                ? "group-active:w-[var(--knob-pressed)] group-active:translate-x-[var(--travel-pressed)]"
                : "group-active:w-[var(--knob-pressed)]"),
            "transition-[transform,width,background-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
            checked
              ? clsx(
                  knobOn[variant],
                  "shadow-[0_1px_3px_rgb(0_0_0/0.45),inset_0_1px_0_rgb(255_255_255/0.6),inset_0_-1px_0_rgb(0_0_0/0.12)]",
                )
              : "bg-fg-subtle shadow-[0_1px_2px_rgb(0_0_0/0.5),inset_0_1px_0_rgb(255_255_255/0.25)] group-hover:bg-fg-muted",
          )}
        />
      </button>
    </div>
  );
};

export default Switch;
