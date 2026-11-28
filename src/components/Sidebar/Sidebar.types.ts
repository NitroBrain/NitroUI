import type React from "react";
import type { Variant } from "../theme";

export type SidebarSurface = "glass" | "solid" | "muted" | "bordered";

export interface SidebarSocialLink {
  label: string;
  href: string;
  icon: React.ElementType | React.ReactNode;
  target?: string;
}

export interface NavItemBadgeObject {
  /** Show a small dot indicator instead of a count */
  dot?: boolean;
  /** Numeric count to display */
  count?: number;
  /** Color variant for the badge */
  variant?: Variant;
}

export type NavItemBadgeProp = string | number | NavItemBadgeObject | null | undefined;

export interface NavItem {
  /** Unique identifier for the item */
  id: string;
  /** Display label */
  label: string;
  /** Icon component (Lucide or any React element) */
  icon?: React.ElementType | React.ReactNode;
  /** URL to navigate to on click */
  href?: string;
  /** Link target, e.g. "_blank" */
  target?: React.HTMLAttributeAnchorTarget;
  /** Disable the item */
  disabled?: boolean;
  /** Badge displayed next to the label */
  badge?: NavItemBadgeProp;
  /** Nested child items (one level deep) */
  children?: NavItem[];
}

export interface NavSection {
  /** Optional section header label */
  title?: string;
  /** Items in this section */
  items: NavItem[];
}

export interface SidebarProps {
  /** Navigation sections to render */
  sections: NavSection[];
  /** Color variant for active item highlight */
  variant?: Variant;
  /** Background surface style */
  surface?: SidebarSurface;

  // ── Collapse ─────────────────────────────────────────────────────────
  /** Controlled collapsed state */
  collapsed?: boolean;
  /** Initial collapsed state (uncontrolled) */
  defaultCollapsed?: boolean;
  /** Called when collapsed state changes */
  onCollapseChange?: (collapsed: boolean) => void;
  /** Enable collapse/expand behavior */
  collapsible?: boolean;
  /** Show the collapse toggle button */
  showCollapseButton?: boolean;
  /** Where to render the collapse button */
  collapseButtonPosition?: "header" | "bottom";

  // ── Layout ───────────────────────────────────────────────────────────
  /** Stick the sidebar to the top of the viewport */
  sticky?: boolean;
  /** Width in px when expanded (default 272) */
  expandedWidthPx?: number;
  /** Width in px when collapsed (default 68) */
  collapsedWidthPx?: number;

  // ── Active state ─────────────────────────────────────────────────────
  /** ID of the currently active nav item */
  activeItemId?: string;
  /** Called when a nav item is selected */
  onItemSelect?: (id: string, item: NavItem) => void;

  // ── Slots ────────────────────────────────────────────────────────────
  /** Logo slot — receives `isCollapsed` when passed as a function */
  logo?: React.ReactNode | ((isCollapsed: boolean) => React.ReactNode);
  /** Extra content rendered in the header row */
  headerSlot?: React.ReactNode;
  /** Footer slot — receives `isCollapsed` when passed as a function */
  footer?: React.ReactNode | ((isCollapsed: boolean) => React.ReactNode);
  /** Extra content rendered below the footer */
  footerSlot?: React.ReactNode;
  /** Custom social links rendered in the default footer */
  socials?: SidebarSocialLink[];
  /** Called when the close (×) button is clicked (mobile drawer usage) */
  onClose?: () => void;

  // ── Tooltips ─────────────────────────────────────────────────────────
  /** Show label tooltips / flyout menus in collapsed mode */
  showTooltips?: boolean;

  // ── Class overrides ───────────────────────────────────────────────────
  className?: string;
  headerClassName?: string;
  navClassName?: string;
  sectionClassName?: string;
  sectionTitleClassName?: string;
  itemClassName?: string;
  activeItemClassName?: string;
  childItemClassName?: string;
  childActiveItemClassName?: string;
  footerClassName?: string;
}
