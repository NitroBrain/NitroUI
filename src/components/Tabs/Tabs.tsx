import React, { useState } from "react";
import { AlertTriangle, CheckCircle, Circle, HelpCircle, Info, XCircle } from "lucide-react";
import { type Variant } from "../theme";

type TabItem = {
  id: string;
  label: string;
  content: React.ReactNode;
  icon?: React.ElementType;
};

const variants: Record<Variant, { icon: React.ElementType }> = {
  primary: { icon: Info },
  white: { icon: Circle },
  secondary: { icon: Circle },
  success: { icon: CheckCircle },
  info: { icon: Info },
  warning: { icon: AlertTriangle },
  help: { icon: HelpCircle },
  danger: { icon: XCircle },
  text: { icon: Info },
};

const accentText: Record<Variant, string> = {
  primary: "text-primary",
  white: "text-fg",
  secondary: "text-fg-soft",
  success: "text-success",
  info: "text-info",
  warning: "text-warning",
  help: "text-help",
  danger: "text-danger",
  text: "text-fg-soft",
};

interface TabsProps {
  items: TabItem[];
  variant?: Variant;
  defaultTabId?: string;
  className?: string;
}

const Tabs: React.FC<TabsProps> = ({
  items,
  variant = "primary",
  defaultTabId = items[0]?.id,
  className = "",
}) => {
  const [activeTabId, setActiveTabId] = useState<string | number>(defaultTabId);

  const handleTabClick = (id: string) => {
    setActiveTabId(id);
  };

  return (
    <div className={`w-full max-w-3xl flex flex-col md:flex-row ${className}`}>
      <div
        className="no-scrollbar flex md:flex-col w-full md:w-auto md:min-w-48 md:max-w-xs shrink-0 overflow-x-auto md:overflow-visible pb-3 md:pb-0 md:pr-4 gap-1"
        role="tablist"
        aria-orientation="vertical"
      >
        {items.map((item) => {
          const Icon = item.icon || variants[variant].icon;
          return (
            <button
              type="button"
              key={item.id}
              className={`flex md:w-full items-center gap-2.5 whitespace-nowrap rounded-xl border px-3 py-2 text-left text-sm tracking-tight ui-interactive ui-focus ${
                activeTabId === item.id
                  ? "ui-active"
                  : "border-transparent text-fg-muted hover:bg-overlay/[0.03] hover:text-fg-soft"
              }`}
              onClick={() => handleTabClick(item.id)}
              aria-selected={activeTabId === item.id}
              role="tab"
              id={`tab-${item.id}`}
              aria-controls={`panel-${item.id}`}
            >
              <Icon
                className={`h-4 w-4 flex-shrink-0 ${activeTabId === item.id ? accentText[variant] : "text-fg-subtle"}`}
              />
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </div>
      {items.map((item) => (
        <div
          key={item.id}
          id={`panel-${item.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${item.id}`}
          className={`ui-surface p-5 text-sm leading-6 text-fg-muted flex-1 ${
            activeTabId === item.id ? "animate-fade-up" : "hidden"
          }`}
        >
          {item.content}
        </div>
      ))}
    </div>
  );
};

export default Tabs;
