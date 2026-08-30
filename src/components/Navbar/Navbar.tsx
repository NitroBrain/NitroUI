import React, { useState } from "react";
import { Menu, X, Search } from "lucide-react";
import Input from "../Input/Input";
import clsx from "clsx";
import { type Variant } from "../theme";
import type { BorderRadius } from "../../type/common";

interface NavItem {
  id: string;
  label: string;
  href: string;
}

interface NavbarProps {
  variant?: Variant;
  surface?: "glass" | "solid" | "muted";
  rounded?: BorderRadius,
  sticky?: boolean;
  centerItems?: boolean;
  items?: NavItem[];
  activeItemId?: string;
  onItemClick?: (item: NavItem) => void;
  logo?: React.ReactNode;
  startSlot?: React.ReactNode;
  endSlot?: React.ReactNode;
  search?: boolean;
  searchValue?: string;
  onSearchChange?: (value: string) => void;
  searchPlaceholder?: string;
  showMobileToggle?: boolean;
  containerClassName?: string;
  itemClassName?: string;
  activeItemClassName?: string;
  mobileMenuClassName?: string;
  mobileItemClassName?: string;
  searchClassName?: string;
  userMenu?: React.ReactNode;
  className?: string;
}

const activeItemStyles: Record<Variant, string> = {
  primary: "text-slate-900 border-slate-900",
  white: "text-slate-900 border-slate-900",
  secondary: "text-slate-900 border-slate-700",
  success: "text-emerald-800 border-emerald-600",
  info: "text-sky-800 border-sky-600",
  warning: "text-amber-900 border-amber-500",
  help: "text-violet-800 border-violet-600",
  danger: "text-rose-800 border-rose-600",
  text: "text-slate-900 border-slate-700",
};

const Navbar: React.FC<NavbarProps> = ({
  variant = "primary",
  surface = "glass",
  rounded = "none",
  sticky = false,
  centerItems = false,
  items,
  activeItemId,
  onItemClick,
  logo,
  startSlot,
  endSlot,
  search = false,
  searchValue,
  onSearchChange,
  searchPlaceholder = "Search...",
  showMobileToggle = true,
  containerClassName = "",
  itemClassName = "",
  activeItemClassName = "",
  mobileMenuClassName = "",
  mobileItemClassName = "",
  searchClassName = "",
  userMenu,
  className = "",
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [internalSearchQuery, setInternalSearchQuery] = useState("");
  const resolvedSearchQuery = searchValue ?? internalSearchQuery;

  const handleSearchChange = (value: string) => {
    onSearchChange?.(value);
    if (searchValue === undefined) {
      setInternalSearchQuery(value);
    }
  };

  const surfaceStyles: Record<NonNullable<NavbarProps["surface"]>, string> = {
    glass:
      "border-b border-slate-200/70 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/65",
    solid: "border-b border-slate-200/70 bg-white",
    muted: "border-b border-slate-200/60 bg-slate-50/90",
  };

  const roundedStyles: Record<NonNullable<NavbarProps["rounded"]>, string> = {
    none: "rounded-none",
    lg: "rounded-lg",
    xl: "rounded-xl",
    "2xl": "rounded-2xl",
    "3xl": "rounded-3xl",
    full: "rounded-full",
  };

  return (
    <nav
      className={clsx(
        "w-full",
        roundedStyles[rounded],
        surfaceStyles[surface],
        sticky && "sticky top-0 z-40",
        className,
      )}
    >
      <div
        className={clsx("flex items-center justify-between gap-3 px-4 py-3", containerClassName)}
      >
        {logo && (
          <div className="flex min-w-0 items-center">
            <span className="truncate text-base font-semibold tracking-tight text-slate-900">
              {logo}
            </span>
          </div>
        )}

        {startSlot}

        {items && (
          <div
            className={clsx("hidden md:flex md:items-center md:gap-2", centerItems && "md:mx-auto")}
          >
            {items.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => onItemClick?.(item)}
                className={clsx(
                  "border-b-2 border-transparent px-2 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors ui-interactive ui-press",
                  itemClassName,
                  activeItemId === item.id && clsx(activeItemStyles[variant], activeItemClassName),
                )}
              >
                {item.label}
              </a>
            ))}
          </div>
        )}

        {search && (
          <div
            className={clsx(
              "hidden md:block relative min-w-[220px] lg:min-w-[280px]",
              searchClassName,
            )}
          >
            <Input
              type="text"
              value={resolvedSearchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder={searchPlaceholder}
              className="w-full px-3.5 py-2 rounded-2xl text-sm pr-9"
            />
            <Search className="pointer-events-none absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
          </div>
        )}

        {userMenu && <div className="hidden md:block">{userMenu}</div>}
        {endSlot}

        {showMobileToggle && (
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 ui-interactive ui-press"
            aria-label={isOpen ? "Close navigation" : "Open navigation"}
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        )}
      </div>

      {isOpen && showMobileToggle && (
        <div
          className={clsx(
            "md:hidden border-t border-slate-200/80 px-4 pb-4 pt-3 space-y-3 bg-white/70",
            mobileMenuClassName,
          )}
        >
          {search && (
            <div className="relative mb-2">
              <Input
                type="text"
                value={resolvedSearchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder={searchPlaceholder}
                className="w-full px-3.5 py-2 rounded-2xl text-sm pr-9"
              />
              <Search className="pointer-events-none absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
            </div>
          )}
          {items?.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={() => onItemClick?.(item)}
              className={clsx(
                "block border-b border-slate-100 px-0 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors ui-interactive ui-press last:border-b-0",
                mobileItemClassName,
                activeItemId === item.id &&
                clsx("border-slate-300", activeItemStyles[variant], activeItemClassName),
              )}
            >
              {item.label}
            </a>
          ))}
          {userMenu && <div className="pt-2">{userMenu}</div>}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
