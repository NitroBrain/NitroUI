import React from "react";
import clsx from "clsx";

type SkeletonVariant = "line" | "circle" | "block";

export interface SkeletonProps {
  variant?: SkeletonVariant;
  width?: string | number;
  height?: string | number;
  className?: string;
}

export const Skeleton: React.FC<SkeletonProps> = ({
  variant = "line",
  width,
  height,
  className = "",
}) => {
  const defaultSize = {
    line: { width: "100%", height: "12px", shape: "rounded-full" },
    circle: { width: "40px", height: "40px", shape: "rounded-full" },
    block: { width: "100%", height: "120px", shape: "rounded-xl" },
  }[variant];

  return (
    <div
      className={clsx(
        "animate-shimmer bg-[linear-gradient(90deg,rgb(var(--nb-overlay)/0.05)_0%,rgb(var(--nb-overlay)/0.1)_50%,rgb(var(--nb-overlay)/0.05)_100%)] bg-[length:200%_100%]",
        defaultSize.shape,
        className,
      )}
      style={{ width: width ?? defaultSize.width, height: height ?? defaultSize.height }}
      aria-hidden="true"
    />
  );
};

export default Skeleton;
