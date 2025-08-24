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
  default: "bg-white border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500",
  outlined: "bg-white border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500",
  filled: "bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500",
};

const sizeStyles: Record<Size, string> = {
  sm: "px-3 py-1.5 text-sm",
  md: "px-4 py-2 text-base",
  lg: "px-5 py-3 text-lg",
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
          className="mb-1 text-sm font-medium text-gray-900"
        >
          {label}
        </label>
      )}
      <div className="relative flex items-center">
        {isSearch && (
          <Search className="absolute left-3 h-4 w-4 text-gray-400" />
        )}

        <input
          type={isPassword && !showPassword ? "password" : isPassword && showPassword ? "text" : type}
          id={id}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          className={`w-full appearance-none transition-all duration-200 outline-none rounded-lg ${variantStyles[variant]} ${sizeStyles[size]} ${error ? "border-red-500 focus:ring-red-500" : ""
            } ${disabled ? "opacity-50 cursor-not-allowed" : ""} ${isSearch ? "pl-10" : ""
            } text-gray-900 placeholder-gray-400 ${className}`}
        />

        {isPassword && value && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 text-gray-500 hover:text-gray-700"
          >
            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        )}

        {clearable && value && !isPassword && (
          <button
            type="button"
            onClick={handleClear}
            className="absolute right-3 text-gray-400 hover:text-gray-600"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {error && errorMessage && (
        <p className="mt-1 text-sm text-red-500">{errorMessage}</p>
      )}
    </div>
  );
};

export default Input;
