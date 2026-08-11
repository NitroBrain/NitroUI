import React from "react";
import clsx from "clsx";

type DividerOrientation = "horizontal" | "vertical";

export interface DividerProps {
  orientation?: DividerOrientation;
  label?: string;
  className?: string;
}

export const Divider: React.FC<DividerProps> = ({
  orientation = "horizontal",
  label,
  className = "",
}) => {
  if (orientation === "vertical") {
    return (
      <div
        className={clsx("inline-block h-full w-px bg-slate-200", className)}
        aria-hidden="true"
      />
    );
  }

  if (!label) {
    return <hr className={clsx("w-full border-0 border-t border-slate-200", className)} />;
  }

  return (
    <div className={clsx("flex w-full items-center gap-3 text-xs text-slate-500", className)}>
      <span className="h-px flex-1 bg-slate-200" />
      <span>{label}</span>
      <span className="h-px flex-1 bg-slate-200" />
    </div>
  );
};

export default Divider;
