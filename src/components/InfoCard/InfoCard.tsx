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
  const baseStyles: string =
    "relative overflow-hidden rounded-3xl border border-line bg-surface p-6 shadow-highlight xl:p-10 bg-[radial-gradient(60%_80%_at_100%_0%,rgb(var(--nb-info)/0.10),transparent_60%),radial-gradient(50%_70%_at_0%_100%,rgb(var(--nb-help)/0.08),transparent_60%)]";

  return (
    <div className={clsx(baseStyles, className)}>
      <div
        aria-hidden="true"
        className="ui-grid-bg pointer-events-none absolute inset-0 opacity-60"
      />
      <div className="relative space-y-4">
        <div>
          <Badge variant="neutral" size="md" className="gap-1.5">
            {badgeIcon}
            <span>{badgeLabel}</span>
          </Badge>
        </div>
        {title && (
          <h1 className="text-gradient text-4xl font-medium tracking-tighter sm:text-6xl">
            {title}
          </h1>
        )}
        {description && (
          <p className="max-w-2xl text-base leading-7 text-fg-muted">{description}</p>
        )}
      </div>
    </div>
  );
};

export default InfoCard;
