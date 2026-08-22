import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { AccordionProps } from "./Accordion.types";
import { variants } from "./Accordion.variants";

const Accordion: React.FC<AccordionProps> = ({
  items,
  variant = "primary",
  allowMultiple = false,
  defaultOpenIds = [],
  className = "",
}) => {
  const [openIds, setOpenIds] = useState<string[]>(defaultOpenIds);
  const config = variants[variant];
  const Icon = config.icon;

  const toggleItem = (id: string) => {
    setOpenIds((prev) => {
      if (allowMultiple) {
        return prev.includes(id) ? prev.filter((itemId) => itemId !== id) : [...prev, id];
      }

      return prev.includes(id) ? [] : [id];
    });
  };

  return (
    <div
      className={`w-full divide-y divide-slate-100 rounded-2xl border border-slate-200/80 bg-white shadow-sm overflow-hidden ${className}`}
    >
      {items.map((item) => {
        const isOpen = openIds.includes(item.id);
        return (
          <div
            key={item.id}
            className="relative group/item transition-colors duration-200"
          >
            {/* Sliding Left Indicator Strip */}
            <div
              className={`absolute left-0 top-0 bottom-0 w-1 z-10 pointer-events-none transition-all duration-300 ${
                isOpen ? config.accentBg : "bg-transparent"
              }`}
            />

            <button
              className={`flex items-center justify-between w-full px-5 py-4 text-left transition-colors ui-focus-ring ${
                isOpen ? "bg-slate-50/40" : config.hoverBg
              }`}
              onClick={() => toggleItem(item.id)}
              aria-expanded={isOpen}
              aria-controls={`accordion-content-${item.id}`}
            >
              <div className="flex items-center gap-3.5 flex-1 min-w-0 pl-1">
                <Icon
                  className={`w-4 h-4 flex-shrink-0 transition-colors duration-200 ${
                    isOpen ? config.iconColor : "text-slate-400 group-hover/item:text-slate-600"
                  }`}
                />
                <span
                  className={`text-sm tracking-tight truncate transition-colors duration-200 ${
                    isOpen ? config.textColor : "text-slate-700 font-medium"
                  }`}
                >
                  {item.header}
                </span>
              </div>
              <ChevronDown
                className={`w-4 h-4 text-slate-400 transition-transform duration-300 ease-out ${
                  isOpen ? "rotate-180 text-slate-900" : "group-hover/item:text-slate-600"
                }`}
              />
            </button>

            <div
              id={`accordion-content-${item.id}`}
              className={`grid overflow-hidden ease-[cubic-bezier(0.22,1,0.36,1)] transition-all duration-300 ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <div className="px-5 pb-5 pl-12 bg-white text-slate-600 text-[13px] leading-relaxed tracking-tight">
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
