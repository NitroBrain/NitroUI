import React, { useEffect, useRef, useState } from "react";
import { ChevronLeft } from "lucide-react";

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

type Direction = "left" | "right" | "top" | "bottom";

const variants: Record<Variant, { filled: string; outlined: string; icon: React.ElementType }> = {
  primary: {
    filled: "bg-blue-800 text-white hover:bg-blue-900",
    outlined: "text-blue-700 bg-white hover:bg-blue-50 shadow-md",
    icon: ChevronLeft,
  },
  white: {
    filled: "bg-white text-gray-800 hover:bg-gray-100",
    outlined: "text-gray-600 bg-white hover:bg-gray-50 shadow-md",
    icon: ChevronLeft,
  },
  secondary: {
    filled: "bg-slate-500 text-white hover:bg-slate-600",
    outlined: "text-slate-600 bg-white hover:bg-slate-50 shadow-md",
    icon: ChevronLeft,
  },
  success: {
    filled: "bg-green-500 text-white hover:bg-green-600",
    outlined: "text-green-700 bg-white hover:bg-green-50 shadow-md",
    icon: ChevronLeft,
  },
  info: {
    filled: "bg-blue-500 text-white hover:bg-blue-600",
    outlined: "text-blue-600 bg-white hover:bg-blue-50 shadow-md",
    icon: ChevronLeft,
  },
  warning: {
    filled: "bg-yellow-500 text-white hover:bg-yellow-600",
    outlined: "text-yellow-700 bg-white hover:bg-yellow-50 shadow-md",
    icon: ChevronLeft,
  },
  help: {
    filled: "bg-purple-500 text-white hover:bg-purple-600",
    outlined: "text-purple-700 bg-white hover:bg-purple-50 shadow-md",
    icon: ChevronLeft,
  },
  danger: {
    filled: "bg-red-500 text-white hover:bg-red-600",
    outlined: "text-red-700 bg-white hover:bg-red-50 shadow-md",
    icon: ChevronLeft,
  },
  text: {
    filled: "bg-transparent text-gray-800 hover:bg-gray-100",
    outlined: "bg-transparent text-gray-800 hover:underline",
    icon: ChevronLeft,
  },
};

interface DrawerProps {
  children: React.ReactNode;
  variant?: Variant;
  direction?: Direction;
  className?: string;
  ariaLabel?: string;
}

const Drawer: React.FC<DrawerProps> = ({
  children,
  variant = "primary",
  direction = "left",
  className = "",
  ariaLabel = "Drawer",
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);

  const getDirectionStyles = () => {
    switch (direction) {
      case "left":
        return {
          transform: isOpen ? "translateX(0)" : "translateX(-100%)",
          width: "300px",
          height: "100vh",
          top: 0,
          left: 0,
        };
      case "right":
        return {
          transform: isOpen ? "translateX(0)" : "translateX(100%)",
          width: "300px",
          height: "100vh",
          top: 0,
          right: 0,
        };
      case "top":
        return {
          transform: isOpen ? "translateY(0)" : "translateY(-100%)",
          width: "100vw",
          height: "200px",
          top: 0,
          left: 0,
        };
      case "bottom":
        return {
          transform: isOpen ? "translateY(0)" : "translateY(100%)",
          width: "100vw",
          height: "200px",
          bottom: 0,
          left: 0,
        };
      default:
        return {
          transform: isOpen ? "translateX(0)" : "translateX(-100%)",
          width: "300px",
          height: "100vh",
          top: 0,
          left: 0,
        };
    }
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (drawerRef.current && !drawerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  return (
    <div className={`relative ${className}`}>
      <div
        className={`fixed inset-0 bg-gray-900/50 transition-opacity duration-300 z-30 ${isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
          }`}
      />
      <button
        className={`w-12 h-12 rounded-full ${variants[variant].filled} flex items-center justify-center focus:outline-none transition-all duration-300 z-50`}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={ariaLabel}
        aria-expanded={isOpen}
        aria-controls="drawer-panel"
      >
        <ChevronLeft className="h-6 w-6 text-white" />
      </button>
      <div
        ref={drawerRef}
        id="drawer-panel"
        className="fixed bg-white shadow-lg p-4 overflow-y-auto transition-all duration-300 z-40"
        style={getDirectionStyles()}
      >
        {children}
      </div>
    </div>
  );
};

export default Drawer;
