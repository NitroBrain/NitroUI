import React from "react";
import clsx from "clsx";

type AvatarSize = "sm" | "md" | "lg";

type AvatarShape = "circle" | "rounded" | "square";

export interface AvatarProps {
  src?: string;
  alt?: string;
  name?: string;
  size?: AvatarSize;
  shape?: AvatarShape;
  className?: string;
}

const sizeStyles: Record<AvatarSize, string> = {
  sm: "h-8 w-8 text-xs",
  md: "h-10 w-10 text-sm",
  lg: "h-14 w-14 text-lg",
};

const shapeStyles: Record<AvatarShape, string> = {
  circle: "rounded-full",
  rounded: "rounded-xl",
  square: "rounded-none",
};

const getInitials = (name?: string) => {
  if (!name) return "U";
  const parts = name.trim().split(/\s+/);
  const first = parts[0]?.[0] ?? "";
  const second = parts[1]?.[0] ?? "";
  return `${first}${second}`.toUpperCase();
};

export const Avatar: React.FC<AvatarProps> = ({
  src,
  alt = "Avatar",
  name,
  size = "md",
  shape = "circle",
  className = "",
}) => {
  const initials = getInitials(name);

  return (
    <div
      className={clsx(
        "inline-flex items-center justify-center overflow-hidden bg-slate-200 font-semibold text-slate-700",
        sizeStyles[size],
        shapeStyles[shape],
        className,
      )}
      aria-label={name ?? alt}
    >
      {src ? (
        <img src={src} alt={alt} className="h-full w-full object-cover" />
      ) : (
        <span>{initials}</span>
      )}
    </div>
  );
};

export default Avatar;
