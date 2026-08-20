import React from "react";
import clsx from "clsx";
import type { AvatarProps } from "./Avatar.types";
import { shapeStyles, sizeStyles } from "./Avatar.variants";
import { getInitials } from "../../utils/AvatarName/AvatarSplit";

export const Avatar: React.FC<AvatarProps> = ({
  src,
  alt = "Avatar",
  name,
  size = "md",
  shape = "rounded",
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
