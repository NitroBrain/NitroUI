import React from "react";
import clsx from "clsx";
import { Check } from "lucide-react";

export interface StepperItem {
  id: string;
  label: string;
}

export interface StepperProps {
  items: StepperItem[];
  activeStep: number;
  className?: string;
}

export const Stepper: React.FC<StepperProps> = ({ items, activeStep, className = "" }) => (
  <ol className={clsx("flex w-full items-center", className)}>
    {items.map((item, index) => {
      const isComplete = index < activeStep;
      const isActive = index === activeStep;
      return (
        <li
          key={item.id}
          className={clsx("flex items-center", index < items.length - 1 && "flex-1")}
        >
          <div
            className={clsx(
              "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border font-mono text-xs tabular-nums ui-interactive",
              isComplete && "border-success/30 bg-success/[0.12] text-success",
              isActive && "ui-active text-primary shadow-[0_0_20px_-6px_rgb(var(--nb-primary)/calc(0.45*var(--nb-glow)))]",
              !isComplete && !isActive && "border-line bg-inset text-fg-subtle",
            )}
          >
            {isComplete ? <Check className="h-4 w-4" /> : index + 1}
          </div>
          <span className={clsx("ms-2.5 whitespace-nowrap text-sm", isActive ? "text-fg" : "text-fg-subtle")}>
            {item.label}
          </span>
          {index < items.length - 1 && <span className={clsx("mx-3 h-px flex-1", isComplete ? "bg-gradient-to-r from-success/50 to-success/10" : "bg-line")} />}
        </li>
      );
    })}
  </ol>
);

export default Stepper;
