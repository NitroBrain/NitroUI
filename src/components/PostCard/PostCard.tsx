import React from "react";
import { Button } from "../Button";
import { Eye, History } from "lucide-react";
import { Badge } from "../Badge";
import formatRelativeTime from "../../utils/date/formatRelativeTime";

type Variant = "default" | "glass" | "gradient" | "minimal" | "outlined";
type Size = "sm" | "md" | "lg";
type Orientation = "vertical" | "horizontal";
type TextSIze = "sm" | "md" | "lg";

interface CardProps {
  title?: string;
  description?: string;
  variant?: Variant;
  size?: Size;
  tags?: string[];
  views?: number;
  orientation?: Orientation;
  textSize?: TextSIze;
  imageUrl?: string;
  buttonLabel?: string;
  onButtonClick?: () => void;
  date?: string;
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
  sm: "w-64 p-2",
  md: "w-80 p-4",
  lg: "w-96 p-6",
};

const orientationStyles: Record<Orientation, string> = {
  vertical: "flex flex-col",
  horizontal: "flex flex-row items-center gap-6 w-full",
};

const textSizeVariant: Record<TextSIze, string> = {
  sm: "text-[13px]",
  md: "text-[16px]",
  lg: "text-[19px]",
};

const PostCard: React.FC<CardProps> = ({
  title,
  description,
  variant = "default",
  size = "md",
  textSize = "sm",
  tags,
  views = 0,
  orientation = "vertical",
  imageUrl,
  date = "",
  buttonLabel = "Learn More",
  onButtonClick,
  className = "",
  children,
}) => {
  function formatNumber(value: number) {
    return new Intl.NumberFormat("en", {
      notation: "compact",
      maximumFractionDigits: 1,
    }).format(value);
  }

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
        <h3 className="text-lg font-semibold mb-2 dark:text-black tracking-tight">{title}</h3>
        <div
          className={`flex items-center gap-2 text-slate-500 text-nowrap ${textSizeVariant[textSize]}`}
        >
          <p className="flex items-center gap-1">
            <Eye size={14} />
            <span className="pb-[3px]">{formatNumber(views)} Views</span>
          </p>
          <p className="flex items-center gap-1 text-[13px]">
            <History size={14} />
            <span className="pb-[3px]">Updates {formatRelativeTime(new Date(date))}</span>
          </p>
        </div>
        {description && (
          <p className="text-sm  my-4 whitespace-pre-wrap break-words">{description}</p>
        )}
        {tags && (
          <div className="flex flex-wrap gap-2 mb-2">
            {tags?.map((value) => (
              <Badge>
                {value}
              </Badge>
            ))}
          </div>
        )}
        {buttonLabel && <Button onClick={onButtonClick}>{buttonLabel}</Button>}
        {children}
      </div>
    </div>
  );
};

export default PostCard;
