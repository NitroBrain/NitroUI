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
              "flex h-8 w-8 items-center justify-center rounded-full border text-xs font-semibold",
              isComplete && "border-slate-900 bg-slate-900 text-white",
              isActive && "border-slate-900 text-slate-900",
              !isComplete && !isActive && "border-slate-300 text-slate-500",
            )}
          >
            {isComplete ? <Check className="h-4 w-4" /> : index + 1}
          </div>
          <span className={clsx("ms-2 text-sm", isActive ? "text-slate-900" : "text-slate-600")}>
            {item.label}
          </span>
          {index < items.length - 1 && <span className="mx-3 h-px flex-1 bg-slate-200" />}
        </li>
      );
    })}
  </ol>
);

export default Stepper;
