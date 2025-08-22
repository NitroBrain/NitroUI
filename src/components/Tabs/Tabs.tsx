import React, { useState } from "react";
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

type TabItem = {
  id: string;
  label: string;
  content: React.ReactNode;
  icon?: React.ElementType;
};

const variants: Record<
  Variant,
  { filled: string; outlined: string; icon: React.ElementType }
> = {
  primary: {
    filled:
      "bg-blue-800 text-white border border-blue-900 hover:bg-blue-900 focus:ring-blue-300",
    outlined:
      "border border-blue-700 text-blue-700 bg-transparent hover:bg-blue-50 focus:ring-blue-300",
    icon: Info,
  },
  white: {
    filled:
      "bg-white text-gray-800 border border-gray-300 hover:bg-gray-100 focus:ring-gray-300",
    outlined:
      "border border-gray-500 text-gray-600 bg-transparent hover:bg-gray-50 focus:ring-gray-300",
    icon: Circle,
  },
  secondary: {
    filled:
      "bg-slate-500 text-white border border-slate-600 hover:bg-slate-600 focus:ring-slate-300",
    outlined:
      "border border-slate-600 text-slate-600 bg-transparent hover:bg-slate-50 focus:ring-slate-300",
    icon: Circle,
  },
  success: {
    filled:
      "bg-green-500 text-white border border-green-600 hover:bg-green-600 focus:ring-green-300",
    outlined:
      "border border-green-700 text-green-700 bg-transparent hover:bg-blue-50 focus:ring-green-300",
    icon: CheckCircle,
  },
  info: {
    filled:
      "bg-blue-500 text-white border border-blue-600 hover:bg-blue-600 focus:ring-blue-300",
    outlined:
      "border border-blue-600 text-blue-600 bg-transparent hover:bg-blue-50 focus:ring-blue-300",
    icon: Info,
  },
  warning: {
    filled:
      "bg-yellow-500 text-white border border-yellow-600 hover:bg-yellow-600 focus:ring-yellow-300",
    outlined:
      "border border-yellow-700 text-yellow-700 bg-transparent hover:bg-blue-50 focus:ring-yellow-300",
    icon: AlertTriangle,
  },
  help: {
    filled:
      "bg-purple-500 text-white border border-purple-600 hover:bg-purple-600 focus:ring-purple-300",
    outlined:
      "border border-purple-700 text-purple-700 bg-transparent hover:bg-blue-50 focus:ring-purple-300",
    icon: HelpCircle,
  },
  danger: {
    filled:
      "bg-red-500 text-white border border-red-600 hover:bg-red-600 focus:ring-red-300",
    outlined:
      "border border-red-700 text-red-700 bg-transparent hover:bg-blue-50 focus:ring-red-300",
    icon: XCircle,
  },
  text: {
    filled:
      "bg-transparent text-gray-800 border border-gray-300 hover:bg-gray-100 focus:ring-gray-200",
    outlined:
      "bg-transparent text-gray-800 hover:underline focus:ring-gray-200",
    icon: Info,
  },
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
    <div className={`w-full max-w-2xl flex flex-col md:flex-row ${className}`}>
      <div className="flex md:flex-col w-full md:w-1/4 pr-0 md:pr-4 gap-2">
        {items.map((item) => {
          const Icon = item.icon || variants[variant].icon;
          return (
            <button
              key={item.id}
              className={`rounded-xl flex items-center gap-2 px-3 py-2 text-xs sm:text-sm md:text-base font-medium tracking-tighter transition-all duration-200 ease-in-out ${
                activeTabId === item.id
                  ? `${variants[variant].filled}`
                  : variants[variant].outlined
              } hover:text-opacity-80 focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-gray-200`}
              onClick={() => handleTabClick(item.id)}
              aria-selected={activeTabId === item.id}
              role="tab"
              id={`tab-${item.id}`}
              aria-controls={`panel-${item.id}`}
            >
              <Icon className="h-4 w-4 flex-shrink-0" />
              {item.label}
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
          className={`p-2 sm:p-3 md:p-4 bg-gray-50 text-gray-800 text-xs sm:text-sm md:text-base tracking-tighter transition-all duration-300 ease-in-out flex-1 ${
            activeTabId === item.id
              ? "opacity-100 scale-100"
              : "opacity-0 scale-95 hidden"
          }`}
        >
          {item.content}
        </div>
      ))}
    </div>
  );
};

export default Tabs;
