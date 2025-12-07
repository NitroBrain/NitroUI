import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AlertTriangle, CheckCircle, Circle, HelpCircle, Info, XCircle } from "lucide-react";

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

type SelectOption = {
  id: string;
  label: string;
  icon?: React.ElementType;
};

const variants: Record<Variant, { filled: string; outlined: string; icon: React.ElementType }> = {
  primary: {
    filled: "bg-blue-800 text-white border border-blue-900 hover:bg-blue-900",
    outlined: "border border-blue-700 text-blue-700 bg-transparent hover:bg-blue-50",
    icon: Info,
  },
  white: {
    filled: "bg-gray-300 text-gray-800 border border-gray-300 hover:bg-gray-100",
    outlined: "border border-gray-500 text-gray-600 bg-transparent hover:bg-gray-50",
    icon: Circle,
  },
  secondary: {
    filled: "bg-slate-500 text-white border border-slate-600 hover:bg-slate-600",
    outlined: "border border-slate-600 text-slate-600 bg-transparent hover:bg-slate-50",
    icon: Circle,
  },
  success: {
    filled: "bg-green-500 text-white border border-green-600 hover:bg-green-600",
    outlined: "border border-green-700 text-green-700 bg-transparent hover:bg-blue-50",
    icon: CheckCircle,
  },
  info: {
    filled: "bg-blue-500 text-white border border-blue-600 hover:bg-blue-600",
    outlined: "border border-blue-600 text-blue-600 bg-transparent hover:bg-blue-50",
    icon: Info,
  },
  warning: {
    filled: "bg-yellow-500 text-white border border-yellow-600 hover:bg-yellow-600",
    outlined: "border border-yellow-700 text-yellow-700 bg-transparent hover:bg-blue-50",
    icon: AlertTriangle,
  },
  help: {
    filled: "bg-purple-500 text-white border border-purple-600 hover:bg-purple-600",
    outlined: "border border-purple-700 text-purple-700 bg-transparent hover:bg-blue-50",
    icon: HelpCircle,
  },
  danger: {
    filled: "bg-red-500 text-white border border-red-600 hover:bg-red-600",
    outlined: "border border-red-700 text-red-700 bg-transparent hover:bg-blue-50",
    icon: XCircle,
  },
  text: {
    filled: "bg-transparent text-gray-800 border border-gray-300 hover:bg-gray-100",
    outlined: "bg-transparent text-gray-800 hover:underline",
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
  const borderColor = variants[variant].outlined.match(/border-([\w-]+)-([\d]+)/)?.[0] || "border-gray-500";

  return (
    <div className={`w-full max-w-xs ${borderColor} rounded-xl ${className}`}>
      <button
        className={`w-full rounded-xl ${variants[variant].outlined} px-3 py-2 text-sm font-medium tracking-tighter flex items-center justify-between focus:outline-none`}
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

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scaleY: 0.9 }}
            animate={{ opacity: 1, scaleY: 1 }}
            exit={{ opacity: 0, scaleY: 0.9 }}
            transition={{ duration: 0.2 }}
            className={`origin-top border ${borderColor} mt-1 w-full bg-white rounded-xl shadow-lg overflow-hidden`}
          >
            {options.map((option) => {
              const Icon = option.icon || variants[variant].icon;
              return (
                <button
                  key={option.id}
                  className={`w-full text-left px-3 py-2 text-sm font-medium tracking-tighter transition-all duration-200 ease-in-out ${
                    selectedOptionId === option.id ? variants[variant].filled : ""
                  } hover:text-opacity-80`}
                  onClick={() => handleOptionClick(option.id)}
                >
                  <div className="flex items-center gap-2">
                    <Icon className="h-4 w-4 flex-shrink-0" />
                    {option.label}
                  </div>
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Select;
