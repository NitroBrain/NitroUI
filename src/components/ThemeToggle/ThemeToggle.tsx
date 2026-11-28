import React, { useState } from "react";
import { Sun, Moon } from "lucide-react";
import { IconButton } from "../IconButton";
import type { Size } from "../../type/common";

export interface ThemeToggleProps {
  className?: string;
  size?: Size
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ className = "", size = "sm" }) => {
  const [isDark, setIsDark] = useState(() => {
    if (typeof document !== "undefined") {
      return document.documentElement.classList.contains("dark");
    }
    return false;
  });

  const toggleTheme = () => {
    setIsDark((prev) => {
      const next = !prev;
      if (typeof document !== "undefined") {
        if (next) {
          document.documentElement.classList.add("dark");
        } else {
          document.documentElement.classList.remove("dark");
        }
      }
      return next;
    });
  };

  const icon = isDark ? <Sun className="h-4 w-4 text-warning" /> : <Moon className="h-4 w-4 text-fg-soft" />

  return (
    <IconButton
      icon={icon}
      variant="default"
      size={size}
      label="Toggle dark mode"
      onClick={toggleTheme}
      className={className}
    />
  );
};

export default ThemeToggle;
