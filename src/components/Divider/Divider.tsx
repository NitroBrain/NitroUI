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
        className={clsx(
          "inline-block h-full w-px bg-gradient-to-b from-transparent via-line-strong to-transparent",
          className,
        )}
        aria-hidden="true"
      />
    );
  }

  if (!label) {
    return (
      <hr
        className={clsx(
          "h-px w-full border-0 bg-gradient-to-r from-transparent via-line-strong to-transparent",
          className,
        )}
      />
    );
  }

  return (
    <div
      className={clsx(
        "flex w-full items-center gap-3 font-mono text-[11px] tracking-wide text-fg-subtle",
        className,
      )}
    >
      <span className="h-px flex-1 bg-gradient-to-r from-transparent to-line-strong" />
      <span>{label}</span>
      <span className="h-px flex-1 bg-gradient-to-l from-transparent to-line-strong" />
    </div>
  );
};

export default Divider;
