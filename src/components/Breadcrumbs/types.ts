import type React from "react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
  onClick?: () => void;
  icon?: React.ElementType | React.ReactNode;
}

export interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  separator?: React.ReactNode;
  variant?: "plain" | "contained";
  ariaLabel?: string;
  className?: string;
}
