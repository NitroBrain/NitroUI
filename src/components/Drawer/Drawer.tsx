import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft } from "lucide-react";
import { variantStyles, type Variant } from "../theme";

type Direction = "left" | "right" | "top" | "bottom";

const variants: Record<Variant, { filled: string; outlined: string; icon: React.ElementType }> = {
  primary: {
    ...variantStyles.primary,
    icon: ChevronLeft,
  },
  white: {
    ...variantStyles.white,
    icon: ChevronLeft,
  },
  secondary: {
    ...variantStyles.secondary,
    icon: ChevronLeft,
  },
  success: {
    ...variantStyles.success,
    icon: ChevronLeft,
  },
  info: {
    ...variantStyles.info,
    icon: ChevronLeft,
  },
  warning: {
    ...variantStyles.warning,
    icon: ChevronLeft,
  },
  help: {
    ...variantStyles.help,
    icon: ChevronLeft,
  },
  danger: {
    ...variantStyles.danger,
    icon: ChevronLeft,
  },
  text: {
    ...variantStyles.text,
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
    }
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (drawerRef.current && !drawerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    if (typeof document === "undefined") {
      return;
    }
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  const drawerContent = (
    <>
      <div
        className={`fixed inset-0 bg-slate-900/40 dark:bg-black/60 backdrop-blur-[1px] transition-opacity duration-300 z-30 ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      />
      <div
        ref={drawerRef}
        id="drawer-panel"
        role="dialog"
        aria-label={ariaLabel}
        className={`fixed bg-white border border-slate-200/80 dark:bg-slate-900 dark:border-slate-800/80 dark:text-slate-100 shadow-2xl shadow-slate-900/15 p-5 overflow-y-auto transition-all duration-300 z-40 ${
          direction === "left"
            ? "rounded-r-3xl"
            : direction === "right"
            ? "rounded-l-3xl"
            : direction === "top"
            ? "rounded-b-3xl"
            : "rounded-t-3xl"
        }`}
        style={getDirectionStyles()}
      >
        {children}
      </div>
    </>
  );

  return (
    <div className={`relative ${className}`}>
      <button
        className={`w-12 h-12 rounded-full ${variants[variant].filled} flex items-center justify-center ui-interactive ui-hover-lift ui-press z-50`}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={ariaLabel}
        aria-expanded={isOpen}
        aria-controls="drawer-panel"
      >
        <ChevronLeft className="h-6 w-6 text-white" />
      </button>
      {typeof document !== "undefined"
        ? createPortal(drawerContent, document.body)
        : drawerContent}
    </div>
  );
};

export default Drawer;
