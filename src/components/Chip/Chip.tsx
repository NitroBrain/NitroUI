import React from "react";
import clsx from "clsx";
import { X } from "lucide-react";

type ChipVariant = "filled" | "outlined";

export interface ChipProps {
  label: string;
  variant?: ChipVariant;
  onRemove?: () => void;
  className?: string;
}

const variantStyles: Record<ChipVariant, string> = {
  filled: "bg-slate-100 text-slate-800 border border-slate-200",
  outlined: "bg-white text-slate-700 border border-slate-300",
};

export const Chip: React.FC<ChipProps> = ({
  label,
  variant = "filled",
  onRemove,
  className = "",
}) => (
  <span
    className={clsx(
      "inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm tracking-tight",
      variantStyles[variant],
      className,
    )}
  >
    {label}
    {onRemove && (
      <button
        type="button"
        onClick={onRemove}
        aria-label={`Remove ${label}`}
        className="rounded-full p-0.5 hover:bg-slate-200 ui-focus-ring ui-interactive ui-press"
      >
        <X className="h-3 w-3" />
      </button>
    )}
  </span>
);

export default Chip;
