import React, { useState } from "react";
import {
  Info,
  Circle,
  CheckCircle,
  AlertTriangle,
  HelpCircle,
  XCircle,
  ChevronDown,
} from "lucide-react";
import { modernVariantStyles, type Variant } from "../theme";

// TODO: Enhance accordion ui and functionalities
// TODO: Clean up code if needed
// TODO: Update variable, func, interface namings if its wrong
// TODO: Improve modularity and code structure

type AccordionItem = { id: string; header: string; content: React.ReactNode };

const variants: Record<
  Variant,
  { filled: string; outlined: string; icon: React.ElementType; focusRing: string }
> = {
  primary: {
    ...modernVariantStyles.primary,
    icon: Info,
    focusRing: "focus:ring-slate-200",
  },
  white: {
    ...modernVariantStyles.white,
    icon: Circle,
    focusRing: "focus:ring-slate-200",
  },
  secondary: {
    ...modernVariantStyles.secondary,
    icon: Circle,
    focusRing: "focus:ring-slate-200",
  },
  success: {
    ...modernVariantStyles.success,
    icon: CheckCircle,
    focusRing: "focus:ring-emerald-200",
  },
  info: {
    ...modernVariantStyles.info,
    icon: Info,
    focusRing: "focus:ring-sky-200",
  },
  warning: {
    ...modernVariantStyles.warning,
    icon: AlertTriangle,
    focusRing: "focus:ring-amber-200",
  },
  help: {
    ...modernVariantStyles.help,
    icon: HelpCircle,
    focusRing: "focus:ring-violet-200",
  },
  danger: {
    ...modernVariantStyles.danger,
    icon: XCircle,
    focusRing: "focus:ring-rose-200",
  },
  text: {
    ...modernVariantStyles.text,
    icon: Info,
    focusRing: "focus:ring-slate-200",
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

  const toggleMultiple = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((itemId) => itemId !== id) : [...prev, id],
    );
  };

  const toggleSingle = (id: string) => {
    setOpenIds((prev) => (prev.includes(id) ? [] : [id]));
  };

  const toggleItem = allowMultiple ? toggleMultiple : toggleSingle;

  return (
    <div className={`w-full max-w-2xl ${className}`}>
      {items.map((item) => {
        const isOpen = openIds.includes(item.id);
        return (
          <div key={item.id} className="mb-2 last:mb-0">
            <button
              className={`flex items-center gap-3 w-full p-3 text-left transition-all duration-300 ease-out ${
                isOpen ? variants[variant].filled : variants[variant].outlined
              } rounded-xl ui-focus-ring ui-hover-lift ui-press ${
                variants[variant].focusRing || "focus:ring-slate-200"
              }`}
              onClick={() => toggleItem(item.id)}
              aria-expanded={isOpen}
              aria-controls={`accordion-content-${item.id}`}
            >
              <Icon className="w-4 h-4 flex-shrink-0" />
              <span className="text-sm font-medium tracking-tight flex-1">{item.header}</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-300 ease-out ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <div
              id={`accordion-content-${item.id}`}
              className={`grid overflow-hidden transition-all duration-300 ease-in-out ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <div className="p-3 pl-10 bg-white text-slate-700 text-sm tracking-tight rounded-b-xl border border-t-0 border-slate-200">
                  {item.content}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Accordion;
