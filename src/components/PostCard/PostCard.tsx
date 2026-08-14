import React from "react";
import { Button } from "../Button";
import { Eye, History } from "lucide-react";
import { Badge } from "../Badge";
import formatRelativeTime from "../../utils/date/formatRelativeTime";
import type { CardProps } from "./Post.types";
import { orientationStyles, sizeStyles, textSizeVariant, variantStyles } from "./Post.variants";
import { formatNumber } from "../../utils/numberFormatter/formatter";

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
              <Badge key={value}>{value}</Badge>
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
