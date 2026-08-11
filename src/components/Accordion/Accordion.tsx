import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { AccordionProps } from "./Accordion.types";
import { variants } from "./Accordion.variants";

// TODO: Update variable, func, interface namings if its wrong
// TODO: Improve modularity and code structure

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
    setOpenIds((prev) => {
      if (allowMultiple) {
        return prev.includes(id) ? prev.filter((itemId) => itemId !== id) : [...prev, id];
      }

      return prev.includes(id) ? [] : [id];
    });
  };

  return (
    <div className={`w-full max-w-2xl ${className}`}>
      {items.map((item) => {
        const isOpen = openIds.includes(item.id);
        return (
          <div key={item.id} className="mb-2 last:mb-0">
            <button
              className={`flex items-center gap-3 w-full p-3 text-left transition-all duration-100 ease-out ${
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
              className={`grid overflow-hidden ease-[cubic-bezier(0.22,1,0.36,1)] transition-all duration-300 ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <div className="p-3 pl-10 bg-white text-slate-700 text-sm tracking-tight rounded-b-xl border border-t-0 border-slate-200">
                  {item.content}
                </div>
              </div>
            </div>
            {/* <div
              className={`
    grid overflow-hidden
    transition-[grid-template-rows,opacity]
    duration-300
    rounded-b-xl border border-t-0 border-slate-200
    ease-[cubic-bezier(0.22,1,0.36,1)]
    ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}
  `}
            >
              <div className="min-h-0 overflow-hidden">
                <div
                  className={`
        p-3 pl-10
        transition-transform duration-300
        ease-[cubic-bezier(0.22,1,0.36,1)]
        ${isOpen ? "translate-y-0" : "-translate-y-1"}
      `}
                >
                  {item.content}
                </div>
              </div>
            </div> */}
          </div>
        );
      })}
    </div>
  );
};

export default Accordion;
