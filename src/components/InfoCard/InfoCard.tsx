import React from "react";
import { Layers } from "lucide-react";
import { Badge } from "../Badge";
import type { InfoCardProps } from "./InfoCard.types";
import clsx from "clsx";

export const InfoCard: React.FC<InfoCardProps> = ({
  title,
  description,
  className = "",
  badgeLabel = "Component documentation",
  badgeIcon = <Layers className="h-3.5 w-3.5" />,
}) => {
  const baseStyles: string = "rounded-[2rem] border border-white/70 bg-white/75 p-6 shadow-[0_20px_80px_rgba(15,23,42,0.08)] backdrop-blur xl:p-8";

  return (
    <div className={clsx(baseStyles, className)}>
      <div className="space-y-3">
        <div>
          <Badge variant="info" className="gap-1.5 py-1 px-3">
            {badgeIcon}
            <span>{badgeLabel}</span>
          </Badge>
        </div>
        {title && (
          <h1 className="text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
            {title}
          </h1>
        )}
        {description && (
          <p className="max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
            {description}
          </p>
        )}
      </div>
    </div>
  );
};

export default InfoCard;
