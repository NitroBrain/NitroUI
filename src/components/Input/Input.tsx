import React from "react";

type Variant = "default" | "outlined" | "filled";
type Size = "sm" | "md" | "lg";

interface InputProps {
  type?: string;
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
}

const variantStyles: Record<Variant, string> = {
  default: "bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500",
  outlined: "bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500",
  filled: "bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500",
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
  value,
  onChange,
  disabled = false,
  error = false,
  errorMessage,
  className = "",
  id,
}) => {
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
      <input
        type={type}
        id={id}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        className={`w-full transition-all duration-200 outline-none ${
          variantStyles[variant]
        } ${sizeStyles[size]} ${
          error ? "border-red-500 focus:ring-red-500" : ""
        } ${
          disabled ? "opacity-50 cursor-not-allowed" : ""
        } text-gray-900 placeholder-gray-400 ${className}`}
      />
      {error && errorMessage && (
        <p className="mt-1 text-sm text-red-500">{errorMessage}</p>
      )}
    </div>
  );
};

export default Input;
