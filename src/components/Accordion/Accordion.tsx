import React, { useState } from "react";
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

  const toggleItem = (id: string) => {
    setOpenIds((prev) => {
      if (allowMultiple) {
        return prev.includes(id) ? prev.filter((itemId) => itemId !== id) : [...prev, id];
      }

      return prev.includes(id) ? [] : [id];
    });
  };

  return (
    <div className={`ui-surface w-full divide-y divide-line overflow-hidden ${className}`}>
      {items.map((item) => {
        const isOpen = openIds.includes(item.id);
        return (
          <div key={item.id} className="relative group/item transition-colors duration-200">
            <div
              className={`absolute left-0 top-4 h-5 w-[2px] rounded-r-full z-10 pointer-events-none transition-colors duration-200 ${
                isOpen ? `${config.accentBg} ${config.iconColor}` : "bg-transparent"
              }`}
            />

            <button
              className={`flex items-center justify-between w-full px-5 py-4 text-left transition-colors ${
                isOpen ? "" : config.hoverBg
              }`}
              onClick={() => toggleItem(item.id)}
              aria-expanded={isOpen}
              aria-controls={`accordion-content-${item.id}`}
            >
              <div className="flex items-center flex-1 min-w-0 pl-1">
                <span
                  className={`text-sm truncate transition-colors duration-200 ${
                    isOpen ? config.textColor : "text-fg-soft"
                  }`}
                >
                  {item.header}
                </span>
              </div>
              <svg
                className={`w-4 h-4 text-fg-subtle transition-transform duration-300 ease-out flex-shrink-0 ${
                  isOpen ? "rotate-180 text-fg-soft" : "group-hover/item:text-fg-muted"
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>

            <div
              id={`accordion-content-${item.id}`}
              className={`grid overflow-hidden ease-[cubic-bezier(0.22,1,0.36,1)] transition-[grid-template-rows,opacity] duration-200 ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <div className="px-6 pb-5 text-fg-muted text-[13px] leading-relaxed">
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
