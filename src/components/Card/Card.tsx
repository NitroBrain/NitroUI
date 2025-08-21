import React from "react";
import { Button } from "../Button";

type Variant = "default" | "glass" | "gradient" | "minimal" | "outlined";
type Size = "sm" | "md" | "lg";
type Orientation = "vertical" | "horizontal";

interface CardProps {
  title: string;
  description: string;
  variant?: Variant;
  size?: Size;
  orientation?: Orientation;
  imageUrl?: string;
  buttonLabel?: string;
  onButtonClick?: () => void;
  className?: string;
  children?: React.ReactNode;
}

const variantStyles: Record<Variant, string> = {
  default: "bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm",
  glass: "bg-white/10 dark:bg-gray-900/10 backdrop-blur-xl border border-white/20 dark:border-gray-700/20 shadow-lg",
  gradient: "bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 text-white shadow-md",
  minimal: "bg-transparent dark:bg-transparent border-0 shadow-none",
  outlined: "bg-transparent dark:bg-transparent border border-gray-300 dark:border-gray-600 shadow-none",
};

const sizeStyles: Record<Size, string> = {
  sm: "w-64 p-4",
  md: "w-80 p-6",
  lg: "w-96 p-8",
};

const orientationStyles: Record<Orientation, string> = {
  vertical: "flex flex-col",
  horizontal: "flex flex-row items-center gap-6 w-[700px]",
};

const Card: React.FC<CardProps> = ({
  title,
  description,
  variant = "default",
  size = "md",
  orientation = "vertical",
  imageUrl,
  buttonLabel = "Learn More",
  onButtonClick,
  className = "",
  children,
}) => {
  return (
    <div
      className={`rounded-xl transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${variantStyles[variant]} ${sizeStyles[size]} ${orientationStyles[orientation]} ${className}`}
    >
      {imageUrl && (
        <img
          src={imageUrl}
          alt={title}
          className={`rounded-lg mb-4 object-cover ${
            orientation === "horizontal" ? "w-20 h-full" : "w-full h-48"
          }`}
        />
      )}
      <div className="flex flex-col flex-1">
        <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-white">
          {title}
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-300 mb-4 whitespace-pre-wrap break-words">
          {description}
        </p>
        {buttonLabel && (
          <Button
            onClick={onButtonClick}
          >
            {buttonLabel}
          </Button>
        )}
        {children}
      </div>
    </div>
  );
};

export default Card;
