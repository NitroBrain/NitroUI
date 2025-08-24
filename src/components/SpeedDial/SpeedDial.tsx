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

type SpeedDialAction = {
  id: string;
  label: string;
  icon: React.ElementType;
  onClick: () => void;
};

type Direction = "up" | "down" | "left" | "right";

const variants: Record<Variant, { filled: string; outlined: string; icon: React.ElementType }> = {
  primary: {
    filled: "bg-blue-800 text-white hover:bg-blue-900",
    outlined: "text-blue-700 bg-white hover:bg-blue-50 shadow-md",
    icon: Info,
  },
  white: {
    filled: "bg-white text-gray-800 hover:bg-gray-100",
    outlined: "text-gray-600 bg-white hover:bg-gray-50 shadow-md",
    icon: Circle,
  },
  secondary: {
    filled: "bg-slate-500 text-white hover:bg-slate-600",
    outlined: "text-slate-600 bg-white hover:bg-slate-50 shadow-md",
    icon: Circle,
  },
  success: {
    filled: "bg-green-500 text-white hover:bg-green-600",
    outlined: "text-green-700 bg-white hover:bg-green-50 shadow-md",
    icon: CheckCircle,
  },
  info: {
    filled: "bg-blue-500 text-white hover:bg-blue-600",
    outlined: "text-blue-600 bg-white hover:bg-blue-50 shadow-md",
    icon: Info,
  },
  warning: {
    filled: "bg-yellow-500 text-white hover:bg-yellow-600",
    outlined: "text-yellow-700 bg-white hover:bg-yellow-50 shadow-md",
    icon: AlertTriangle,
  },
  help: {
    filled: "bg-purple-500 text-white hover:bg-purple-600",
    outlined: "text-purple-700 bg-white hover:bg-purple-50 shadow-md",
    icon: HelpCircle,
  },
  danger: {
    filled: "bg-red-500 text-white hover:bg-red-600",
    outlined: "text-red-700 bg-white hover:bg-red-50 shadow-md",
    icon: XCircle,
  },
  text: {
    filled: "bg-transparent text-gray-800 hover:bg-gray-100",
    outlined: "bg-transparent text-gray-800 hover:underline",
    icon: Info,
  },
};

interface SpeedDialProps {
  actions: SpeedDialAction[];
  variant?: Variant;
  direction?: Direction;
  className?: string;
}

const SpeedDial: React.FC<SpeedDialProps> = ({
  actions,
  variant = "primary",
  direction = "up",
  className = "",
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const getDirectionStyles = () => {
    switch (direction) {
      case "up":
        return "bottom-16 right-0 flex-col items-end space-y-2";
      case "down":
        return "top-16 right-0 flex-col items-end space-y-2";
      case "left":
        return "bottom-0 left-16 flex-col items-end space-y-2";
      case "right":
        return "bottom-0 right-16 flex-col items-end space-y-2";
      default:
        return "bottom-16 right-0 flex-col items-end space-y-2";
    }
  };

  return (
    <div className={`relative ${className}`}>
      <button
        className={`w-12 h-12 rounded-full ${variants[variant].filled} flex items-center justify-center focus:outline-none transition-transform duration-300 ${
          isOpen ? "rotate-45 scale-110" : ""
        }`}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <svg
          className="h-6 w-6 text-white"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d={isOpen ? "M6 18L18 6M6 6l12 12" : "M12 6v12m6-6H6"}
          />
        </svg>
      </button>

      <div
        className={`absolute ${getDirectionStyles()} transition-all duration-300 ${
          isOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2 pointer-events-none"
        }`}
      >
        {actions.map((action, index) => (
          <button
            key={action.id}
            className={`flex items-center gap-2 px-4 py-2 rounded-full ${variants[variant].outlined} transition-all duration-300 opacity-0 ${
              isOpen ? "opacity-100" : ""
            }`}
            style={{ transitionDelay: `${(index + 1) * 100}ms` }}
            onClick={() => {
              action.onClick();
              setIsOpen(false);
            }}
          >
            <action.icon className="h-5 w-5" />
            <span className="text-sm font-medium tracking-tighter">{action.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default SpeedDial;
