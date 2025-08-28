import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Info, Circle, CheckCircle, AlertTriangle,
  HelpCircle, XCircle, ChevronDown
} from "lucide-react";

type Variant =
  | "primary" | "white" | "secondary" | "success"
  | "info" | "warning" | "help" | "danger" | "text";

type AccordionItem = { id: string; header: string; content: React.ReactNode };

const variants: Record<
  Variant,
  { filled: string; outlined: string; icon: React.ElementType; focusRing: string }
> = {
  primary: {
    filled: "bg-blue-800 text-white border border-blue-900 hover:bg-blue-900",
    outlined: "border border-blue-700 text-blue-700 bg-transparent hover:bg-blue-50",
    icon: Info,
    focusRing: "focus:ring-blue-300",
  },
  white: {
    filled: "bg-white text-gray-800 border border-gray-300 hover:bg-gray-100",
    outlined: "border border-gray-500 text-gray-600 bg-transparent hover:bg-gray-50",
    icon: Circle,
    focusRing: "focus:ring-gray-300",
  },
  secondary: {
    filled: "bg-slate-500 text-white border border-slate-600 hover:bg-slate-600",
    outlined: "border border-slate-600 text-slate-600 bg-transparent hover:bg-slate-50",
    icon: Circle,
    focusRing: "focus:ring-slate-300",
  },
  success: {
    filled: "bg-green-500 text-white border border-green-600 hover:bg-green-600",
    outlined: "border border-green-700 text-green-700 bg-transparent hover:bg-blue-50",
    icon: CheckCircle,
    focusRing: "focus:ring-green-300",
  },
  info: {
    filled: "bg-blue-500 text-white border border-blue-600 hover:bg-blue-600",
    outlined: "border border-blue-600 text-blue-600 bg-transparent hover:bg-blue-50",
    icon: Info,
    focusRing: "focus:ring-blue-300",
  },
  warning: {
    filled: "bg-yellow-500 text-white border border-yellow-600 hover:bg-yellow-600",
    outlined: "border border-yellow-700 text-yellow-700 bg-transparent hover:bg-blue-50",
    icon: AlertTriangle,
    focusRing: "focus:ring-yellow-300",
  },
  help: {
    filled: "bg-purple-500 text-white border border-purple-600 hover:bg-purple-600",
    outlined: "border border-purple-700 text-purple-700 bg-transparent hover:bg-blue-50",
    icon: HelpCircle,
    focusRing: "focus:ring-purple-300",
  },
  danger: {
    filled: "bg-red-500 text-white border border-red-600 hover:bg-red-600",
    outlined: "border border-red-700 text-red-700 bg-transparent hover:bg-blue-50",
    icon: XCircle,
    focusRing: "focus:ring-red-300",
  },
  text: {
    filled: "bg-transparent text-gray-800 border border-gray-300 hover:bg-gray-100",
    outlined: "bg-transparent text-gray-800 hover:underline",
    icon: Info,
    focusRing: "focus:ring-gray-200",
  },
};

interface AccordionProps {
  items: AccordionItem[];
  variant?: Variant;
  allowMultiple?: boolean;
  defaultOpenIds?: string[];
  className?: string;
}

const Accordion: React.FC<AccordionProps> = ({
  items,
  variant = "primary",
  allowMultiple = false,
  defaultOpenIds = [],
  className = "",
}) => {
  const [openIds, setOpenIds] = useState<string[]>(defaultOpenIds);
  const Icon = variants[variant].icon;

  const toggleItem = (id: string) => {
    if (allowMultiple) {
      setOpenIds((prev) =>
        prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
      );
    } else {
      setOpenIds((prev) => (prev.includes(id) ? [] : [id]));
    }
  };

  return (
    <div className={`w-full max-w-2xl ${className}`}>
      {items.map((item) => {
        const isOpen = openIds.includes(item.id);
        return (
          <div key={item.id} className="mb-2 last:mb-0">
            <button
              className={`flex items-center gap-3 w-full p-3 text-left transition-all duration-300 ease-out ${
                isOpen ? variants[variant].filled : variants[variant].outlined
              } rounded-xl focus:outline-none focus:ring-2 ${
                variants[variant].focusRing || "focus:ring-gray-200"
              }`}
              onClick={() => toggleItem(item.id)}
              aria-expanded={isOpen}
              aria-controls={`accordion-content-${item.id}`}
            >
              <Icon className="w-4 h-4 flex-shrink-0" />
              <span className="text-sm font-medium tracking-tighter flex-1">
                {item.header}
              </span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-300 ease-out ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  key="content"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  id={`accordion-content-${item.id}`}
                  className="overflow-hidden"
                >
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="p-3 pl-10 bg-white text-gray-800 text-sm tracking-tight"
                  >
                    {item.content}
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
};

export default Accordion;
