import React from "react";
import { type Variant } from "../theme";
import type { Size } from "../../type/common";

const variants: Record<Variant, string> = {
  primary: "border-slate-900 bg-slate-900",
  white: "border-slate-300 bg-white",
  secondary: "border-slate-700 bg-slate-700",
  success: "border-emerald-600 bg-emerald-600",
  info: "border-sky-600 bg-sky-600",
  warning: "border-amber-500 bg-amber-500",
  help: "border-violet-600 bg-violet-600",
  danger: "border-rose-600 bg-rose-600",
  text: "border-slate-700 bg-slate-700",
};

const sizeStyles: Record<Size, string> = {
  sm: "h-5 w-9",
  md: "h-6 w-11",
  lg: "h-7 w-14",
};

const knobSizeStyles: Record<Size, string> = {
  sm: "w-4 h-4",
  md: "w-5 h-5",
  lg: "w-6 h-6",
};

const translateChecked: Record<Size, string> = {
  sm: "translate-x-4",
  md: "translate-x-5",
  lg: "translate-x-7",
};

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
  return (
    <div className="flex items-center gap-2.5">
      {label && (
        <button
          type="button"
          disabled={disabled}
          onClick={() => onChange(!checked)}
          className={`text-sm font-medium tracking-tight ${disabled ? "text-slate-400" : "text-slate-700 hover:text-slate-900"}`}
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
        className={`relative inline-flex shrink-0 items-center rounded-full border p-0.5 transition-colors duration-200 ui-focus-ring ui-interactive ui-press ${
          sizeStyles[size]
        } ${checked ? variants[variant] : "border-slate-300 bg-white"} ${
          disabled ? "opacity-60 cursor-not-allowed" : "cursor-pointer"
        } ${disabled ? "transform-none" : ""} ${className}`}
        disabled={disabled}
        onClick={() => !disabled && onChange(!checked)}
      >
        <span
          className={`absolute left-0.5 top-1/2 inline-flex -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white shadow-sm transition-transform duration-200 ease-out transform ${
            knobSizeStyles[size]
          } ${checked ? translateChecked[size] : "translate-x-0"}`}
        />
      </button>
    </div>
  );
};

export default Switch;
