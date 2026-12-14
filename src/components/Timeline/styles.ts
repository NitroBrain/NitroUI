import type { TimelineStatus, TimelineVariant } from "./types";

export const dotStyles: Record<TimelineStatus, string> = {
  default: "bg-fg-faint",
  primary: "bg-primary",
  success: "bg-success",
  warning: "bg-warning",
  danger: "bg-danger",
  muted: "bg-line-strong",
};

export const dotSizes: Record<TimelineVariant, string> = {
  cards: "h-2.5 w-2.5",
  compact: "h-2 w-2",
};

export const dotOffsets: Record<TimelineVariant, string> = {
  cards: "mt-[21px]",
  compact: "mt-1.5",
};

export const railBaseStyles = "absolute left-1/2 z-0 w-px -translate-x-1/2 bg-line";

export const railStyles: Record<TimelineVariant, Record<"first" | "middle" | "last", string>> = {
  cards: {
    first: "top-[26px] bottom-0",
    middle: "inset-y-0",
    last: "top-0 h-[26px]",
  },
  compact: {
    first: "top-2.5 bottom-0",
    middle: "inset-y-0",
    last: "top-0 h-2.5",
  },
};
