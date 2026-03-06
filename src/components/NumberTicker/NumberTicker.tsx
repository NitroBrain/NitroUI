import React from "react";
import clsx from "clsx";

export interface NumberTickerProps {
  value: number;
  label?: string;
  prefix?: string;
  suffix?: string;
  className?: string;
}

export const NumberTicker: React.FC<NumberTickerProps> = ({
  value,
  label,
  prefix = "",
  suffix = "",
  className = "",
}) => (
  <div className={clsx("rounded-xl border border-slate-200 bg-white p-4", className)}>
    {label && <p className="text-xs text-slate-500">{label}</p>}
    <p className="text-2xl font-bold text-slate-900">
      {prefix}
      {new Intl.NumberFormat().format(value)}
      {suffix}
    </p>
  </div>
);

export default NumberTicker;
