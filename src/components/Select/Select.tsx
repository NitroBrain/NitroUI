import React, { useState } from "react";
import { variantStyles, type Variant } from "../theme";

type SelectOption = {
  id: string;
  label: string;
  icon?: React.ElementType;
};

const variants: Record<Variant, { filled: string; outlined: string }> = {
  primary:   { ...variantStyles.primary },
  white:     { ...variantStyles.white },
  secondary: { ...variantStyles.secondary },
  success:   { ...variantStyles.success },
  info:      { ...variantStyles.info },
  warning:   { ...variantStyles.warning },
  help:      { ...variantStyles.help },
  danger:    { ...variantStyles.danger },
  text:      { ...variantStyles.text },
};

interface SelectProps {
  options: SelectOption[];
  variant?: Variant;
  defaultOptionId?: string;
  className?: string;
  onOptionSelect?: (id: string) => void;
}

const Select: React.FC<SelectProps> = ({
  options,
  variant = "primary",
  defaultOptionId = options[0]?.id,
  className = "",
  onOptionSelect,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedOptionId, setSelectedOptionId] = useState(defaultOptionId);

  const handleOptionClick = (id: string) => {
    setSelectedOptionId(id);
    setIsOpen(false);
    onOptionSelect?.(id);
  };

  const selectedOption = options.find((option) => option.id === selectedOptionId);
  const borderColor =
    /border-[a-z]+-\d+/.exec(variants[variant].outlined)?.[0] || "border-slate-300";

  return (
    <div className={`w-full max-w-xs ${borderColor} rounded-2xl ${className}`}>
      <button
        type="button"
        className={`w-full rounded-2xl ${variants[variant].outlined} px-3.5 py-2.5 text-sm font-medium tracking-tight flex items-center justify-between ui-interactive ui-hover-lift ui-press`}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <span className="flex items-center gap-2">
          {selectedOption ? selectedOption.label : "Select an option"}
        </span>
        <svg
          className={`h-4 w-4 transform transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div
          className={`origin-top border ${borderColor} mt-1 w-full bg-white dark:bg-slate-900 dark:border-slate-800 rounded-2xl shadow-xl shadow-slate-900/5 dark:shadow-slate-950/40 overflow-hidden p-1`}
        >
          {options.map((option) => (
            <button
              key={option.id}
              type="button"
              className={`w-full rounded-xl text-left px-3 py-2 text-sm font-medium tracking-tight transition-all duration-200 ease-in-out ${
                selectedOptionId === option.id ? variants[variant].filled : ""
              } ${selectedOptionId === option.id ? "" : "text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-800"} ui-press`}
              onClick={() => handleOptionClick(option.id)}
            >
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default Select;
