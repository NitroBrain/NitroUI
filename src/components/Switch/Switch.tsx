import React from "react";
import { Info, Circle, CheckCircle, AlertTriangle, HelpCircle, XCircle } from "lucide-react";

type Size = "sm" | "md" | "lg";
type Variant =
  | "primary"
  | "white"
  | "secondary"
  | "success"
  | "info"
  | "warning"
  | "help"
  | "danger"
  | "text";

const variants: Record<Variant, { filled: string; outlined: string; icon: React.ElementType }> = {
  primary: {
    filled: "bg-blue-800 text-white border border-blue-900 hover:bg-blue-900 focus:ring-blue-300",
    outlined:
      "border border-blue-700 text-blue-700 bg-transparent hover:bg-blue-50 focus:ring-blue-300",
    icon: Info,
  },
  white: {
    filled: "bg-white text-gray-800 border border-gray-300 hover:bg-gray-100 focus:ring-gray-300",
    outlined:
      "border border-gray-500 text-gray-600 bg-transparent hover:bg-gray-50 focus:ring-gray-300",
    icon: Circle,
  },
  secondary: {
    filled: "bg-slate-500 text-white border border-slate-600 hover:bg-slate-600 focus:ring-slate-300",
    outlined:
      "border border-slate-600 text-slate-600 bg-transparent hover:bg-slate-50 focus:ring-slate-300",
    icon: Circle,
  },
  success: {
    filled: "bg-green-500 text-white border border-green-600 hover:bg-green-600 focus:ring-green-300",
    outlined:
      "border border-green-700 text-green-700 bg-transparent hover:bg-blue-50 focus:ring-green-300",
    icon: CheckCircle,
  },
  info: {
    filled: "bg-blue-500 text-white border border-blue-600 hover:bg-blue-600 focus:ring-blue-300",
    outlined:
      "border border-blue-600 text-blue-600 bg-transparent hover:bg-blue-50 focus:ring-blue-300",
    icon: Info,
  },
  warning: {
    filled:
      "bg-yellow-500 text-white border border-yellow-600 hover:bg-yellow-600 focus:ring-yellow-300",
    outlined:
      "border border-yellow-700 text-yellow-700 bg-transparent hover:bg-blue-50 focus:ring-yellow-300",
    icon: AlertTriangle,
  },
  help: {
    filled:
      "bg-purple-500 text-white border border-purple-600 hover:bg-purple-600 focus:ring-purple-300",
    outlined:
      "border border-purple-700 text-purple-700 bg-transparent hover:bg-blue-50 focus:ring-purple-300",
    icon: HelpCircle,
  },
  danger: {
    filled: "bg-red-500 text-white border border-red-600 hover:bg-red-600 focus:ring-red-300",
    outlined:
      "border border-red-700 text-red-700 bg-transparent hover:bg-blue-50 focus:ring-red-300",
    icon: XCircle,
  },
  text: {
    filled:
      "bg-transparent text-gray-800 border border-gray-300 hover:bg-gray-100 focus:ring-gray-200",
    outlined: "bg-transparent text-gray-800 hover:underline focus:ring-gray-200",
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
        <label htmlFor={id} className="text-sm font-medium text-gray-900 tracking-tight">
          {label}
        </label>
      )}
      <div
        className={`relative inline-flex items-center rounded-full transition-all duration-300 shadow-sm hover:shadow-md ${
          sizeStyles[size]
        } ${checked ? variants[variant].filled : variants[variant].outlined} ${
          disabled ? "opacity-60 cursor-not-allowed" : "cursor-pointer"
        } ${className}`}
        onClick={() => !disabled && onChange(!checked)}
      >
        <span
          className={`inline-block rounded-full bg-white/90 shadow-sm transition-transform duration-300 ease-out transform ${
            knobSizeStyles[size]
          } ${checked ? translateChecked[size] : "translate-x-0.5"} flex items-center justify-center`}
        >
          <Icon className={`w-3 h-3 ${checked ? "text-gray-800" : "text-gray-500"}`} />
        </span>
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          disabled={disabled}
          id={id}
          className="sr-only"
        />
      </div>
    </div>
  );
};

export default Switch;
