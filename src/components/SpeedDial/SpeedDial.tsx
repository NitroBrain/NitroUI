import React, { useState } from "react";
import { AlertTriangle, CheckCircle, Circle, HelpCircle, Info, XCircle } from "lucide-react";
import { modernVariantStyles, type Variant } from "../theme";

type SpeedDialAction = {
  id: string;
  label: string;
  icon: React.ElementType;
  onClick: () => void;
};

type Direction = "up" | "down" | "left" | "right";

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
        return "bottom-14 right-0 flex flex-col-reverse items-end gap-2";
      case "down":
        return "top-14 right-0 flex flex-col items-end gap-2";
      case "left":
        return "bottom-0 right-14 flex flex-row-reverse items-center gap-2";
      case "right":
        return "bottom-0 left-14 flex flex-row items-center gap-2";
      default:
        return "bottom-14 right-0 flex flex-col-reverse items-end gap-2";
    }
  };

  const getClosedTransform = () => {
    switch (direction) {
      case "down":
        return "-translate-y-2";
      case "left":
        return "translate-x-2";
      case "right":
        return "-translate-x-2";
      case "up":
      default:
        return "translate-y-2";
    }
  };

  return (
    <div className={`relative ${className}`}>
      <button
        className={`w-12 h-12 rounded-full ${variants[variant].filled} flex items-center justify-center ui-focus-ring ui-interactive ui-hover-lift ui-press transition-transform duration-300 ${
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
          isOpen
            ? "opacity-100 translate-x-0 translate-y-0"
            : `opacity-0 ${getClosedTransform()} pointer-events-none`
        }`}
      >
        {actions.map((action, index) => (
          <button
            key={action.id}
            className={`flex items-center gap-2 px-4 py-2 rounded-full ${variants[variant].outlined} shadow-sm ui-focus-ring ui-interactive ui-hover-lift ui-press transition-all duration-300 opacity-0 ${
              isOpen ? "opacity-100" : ""
            }`}
            style={{ transitionDelay: `${(index + 1) * 100}ms` }}
            onClick={() => {
              action.onClick();
              setIsOpen(false);
            }}
          >
            <action.icon className="h-5 w-5" />
            <span className="text-sm font-medium tracking-tight">{action.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default SpeedDial;
