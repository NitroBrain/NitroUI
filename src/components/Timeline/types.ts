import type React from "react";

export type TimelineVariant = "cards" | "compact";

export type TimelineStatus = "default" | "primary" | "success" | "warning" | "danger" | "muted";

export interface TimelineItem {
  id: string;
  title: string;
  description?: string;
  timestamp?: string;
  /** Secondary line under the title, usually a company or role. */
  subtitle?: string;
  /** Muted detail next to the subtitle, usually a location or type. */
  meta?: string;
  /** Supporting detail list rendered under the description. */
  bullets?: React.ReactNode[];
  /** Small labels rendered under the content, such as technologies. */
  tags?: string[];
  /** Marks the entry as ongoing and renders a status badge. */
  current?: boolean;
  /** Overrides the default "Current" badge text. */
  currentLabel?: string;
  /** Controls the connector dot color. Defaults to success when current. */
  status?: TimelineStatus;
  /** Escape hatch for fully custom body content. */
  content?: React.ReactNode;
}

export interface TimelineProps {
  items: TimelineItem[];
  variant?: TimelineVariant;
  className?: string;
}
