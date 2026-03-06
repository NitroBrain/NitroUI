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
  default: "ui-surface",
  glass: "bg-white/80 backdrop-blur-xl border border-slate-200 shadow-sm",
  gradient: "bg-slate-900 text-white border border-slate-900 shadow-md",
  minimal: "bg-transparent dark:bg-transparent border-0 shadow-none",
  outlined: "bg-transparent dark:bg-transparent border border-slate-300 shadow-none",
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
      className={`rounded-xl transition-all duration-300 hover:shadow-md hover:-translate-y-0.5 ${variantStyles[variant]} ${sizeStyles[size]} ${orientationStyles[orientation]} ${className}`}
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
        <h3 className="text-lg font-semibold mb-2 text-slate-900 dark:text-white tracking-tight">
          {title}
        </h3>
        <p className="text-sm text-slate-600 dark:text-slate-300 mb-4 whitespace-pre-wrap break-words">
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
