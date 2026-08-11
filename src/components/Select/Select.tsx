import React, { useState } from "react";
import { AlertTriangle, CheckCircle, Circle, HelpCircle, Info, XCircle } from "lucide-react";
import { modernVariantStyles, type Variant } from "../theme";

type SelectOption = {
  id: string;
  label: string;
  icon?: React.ElementType;
};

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
  const SelectedIcon = selectedOption?.icon || variants[variant].icon;
  const borderColor =
    /border-[a-z]+-\d+/.exec(variants[variant].outlined)?.[0] || "border-slate-300";

  return (
    <div className={`w-full max-w-xs ${borderColor} rounded-xl ${className}`}>
      <button
        type="button"
        className={`w-full rounded-xl ${variants[variant].outlined} px-3 py-2 text-sm font-medium tracking-tight flex items-center justify-between ui-focus-ring ui-interactive ui-hover-lift ui-press`}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <span className="flex items-center gap-2">
          {selectedOption && SelectedIcon && <SelectedIcon className="h-4 w-4 flex-shrink-0" />}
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
          className={`origin-top border ${borderColor} mt-1 w-full bg-white rounded-xl shadow-lg shadow-slate-900/5 overflow-hidden`}
        >
          {options.map((option) => {
            const Icon = option.icon || variants[variant].icon;
            return (
              <button
                key={option.id}
                type="button"
                className={`w-full text-left px-3 py-2 text-sm font-medium tracking-tight transition-all duration-200 ease-in-out ${
                  selectedOptionId === option.id ? variants[variant].filled : ""
                } ${selectedOptionId === option.id ? "" : "text-slate-700 hover:bg-slate-50"} ui-focus-ring ui-press`}
                onClick={() => handleOptionClick(option.id)}
              >
                <div className="flex items-center gap-2">
                  <Icon className="h-4 w-4 flex-shrink-0" />
                  {option.label}
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Select;
