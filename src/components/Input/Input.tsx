import React, { useState } from "react";
import { Eye, EyeOff, Search, X } from "lucide-react";

type Variant = "default" | "outlined" | "filled";
type Size = "sm" | "md" | "lg";

interface InputProps {
  type?: "text" | "password" | "search" | "email" | "number";
  variant?: Variant;
  size?: Size;
  label?: string;
  placeholder?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  disabled?: boolean;
  error?: boolean;
  errorMessage?: string;
  className?: string;
  id?: string;
  clearable?: boolean;
}

const variantStyles: Record<Variant, string> = {
  default: "ui-control ui-focus-ring ui-interactive focus:border-slate-300 focus:shadow-sm",
  outlined: "ui-control ui-focus-ring ui-interactive focus:border-slate-300 focus:shadow-sm",
  filled: "rounded-xl border border-slate-200 bg-slate-50 text-slate-900 ui-focus-ring ui-interactive focus:border-slate-300 focus:shadow-sm",
};

const sizeStyles: Record<Size, string> = {
  sm: "px-3 py-1.5 text-sm",
  md: "px-4 py-2 text-sm",
  lg: "px-5 py-2.5 text-base",
};

const Input: React.FC<InputProps> = ({
  type = "text",
  variant = "default",
  size = "md",
  label,
  placeholder,
  value = "",
  onChange,
  disabled = false,
  error = false,
  errorMessage,
  className = "",
  id,
  clearable = false,
}) => {
  const [showPassword, setShowPassword] = useState<boolean>(false);

  const isPassword = type === "password";
  const isSearch = type === "search";
  let resolvedInputType = type;
  if (isPassword) {
    resolvedInputType = showPassword ? "text" : "password";
  }

  const handleClear = () => {
    if (onChange) {
      onChange({ target: { value: "" } } as React.ChangeEvent<HTMLInputElement>);
    }
  };

  return (
    <div className="flex flex-col w-full">
      {label && (
        <label
          htmlFor={id}
          className="mb-1 text-sm font-medium text-slate-700"
        >
          {label}
        </label>
      )}
      <div className="relative flex items-center">
        {isSearch && (
          <Search className="absolute left-3 h-4 w-4 text-slate-400" />
        )}

        <input
          type={resolvedInputType}
          id={id}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          className={`w-full appearance-none ${variantStyles[variant]} ${sizeStyles[size]} ${error ? "border-rose-500 focus:ring-rose-200" : ""
            } ${disabled ? "opacity-50 cursor-not-allowed" : ""} ${isSearch ? "pl-10" : ""
            } placeholder-slate-400 ${className}`}
        />

        {isPassword && value && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 text-slate-500 hover:text-slate-700 ui-focus-ring ui-press"
          >
            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        )}

        {clearable && value && !isPassword && (
          <button
            type="button"
            onClick={handleClear}
            className="absolute right-3 text-slate-400 hover:text-slate-600 ui-focus-ring ui-press"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {error && errorMessage && (
        <p className="mt-1 text-sm text-rose-600">{errorMessage}</p>
      )}
    </div>
  );
};

export default Input;
