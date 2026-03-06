import React from "react";
import { Info, Circle, CheckCircle, AlertTriangle, HelpCircle, XCircle } from "lucide-react";
import { modernVariantStyles, type Variant } from "../theme";

type Size = "sm" | "md" | "lg";
const variants: Record<Variant, { filled: string; outlined: string; icon: React.ElementType }> = {
  primary: {
    ...modernVariantStyles.primary,
    icon: Info,
  },
  white: {
    ...modernVariantStyles.white,
    icon: Circle,
  },
  secondary: {
    ...modernVariantStyles.secondary,
    icon: Circle,
  },
  success: {
    ...modernVariantStyles.success,
    icon: CheckCircle,
  },
  info: {
    ...modernVariantStyles.info,
    icon: Info,
  },
  warning: {
    ...modernVariantStyles.warning,
    icon: AlertTriangle,
  },
  help: {
    ...modernVariantStyles.help,
    icon: HelpCircle,
  },
  danger: {
    ...modernVariantStyles.danger,
    icon: XCircle,
  },
  text: {
    ...modernVariantStyles.text,
    icon: Info,
  },
};

const sizeStyles: Record<Size, string> = {
  sm: "w-9 h-5",
  md: "w-11 h-6",
  lg: "w-14 h-7",
};

const knobSizeStyles: Record<Size, string> = {
  sm: "w-4 h-4",
  md: "w-5 h-5",
  lg: "w-6 h-6",
};

// Fixed translation classes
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
  const Icon = variants[variant].icon;

  return (
    <div className="flex items-center gap-3">
      {label && (
        <label htmlFor={id} className="text-sm font-medium text-slate-700 tracking-tight">
          {label}
        </label>
      )}
      <button
        type="button"
        className={`relative inline-flex items-center rounded-full transition-all duration-300 shadow-sm ui-focus-ring ui-interactive ui-hover-lift ui-press ${
          sizeStyles[size]
        } ${checked ? variants[variant].filled : "border border-slate-300 bg-white text-slate-500"} ${
          disabled ? "opacity-60 cursor-not-allowed" : "cursor-pointer"
        } ${disabled ? "transform-none shadow-sm" : ""} ${className}`}
        aria-pressed={checked}
        disabled={disabled}
        onClick={() => !disabled && onChange(!checked)}
      >
        <span
          className={`inline-block rounded-full bg-white shadow-sm transition-transform duration-300 ease-out transform ${
            knobSizeStyles[size]
          } ${checked ? translateChecked[size] : "translate-x-0.5"} flex items-center justify-center`}
        >
          <Icon className={`w-3 h-3 ${checked ? "text-slate-800" : "text-slate-400"}`} />
        </span>
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          disabled={disabled}
          id={id}
          className="sr-only"
          aria-hidden="true"
          tabIndex={-1}
        />
      </button>
    </div>
  );
};

export default Switch;
