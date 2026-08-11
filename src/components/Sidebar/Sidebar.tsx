import React, { useMemo, useState } from "react";
import { ChevronDown, ChevronLeft } from "lucide-react";
import clsx from "clsx";
import { modernVariantStyles, type Variant } from "../theme";

type Variants = Record<
  Variant,
  {
    filled: string;
    outlined: string;
    badge: string;
  }
>;

const variants: Variants = {
  primary: modernVariantStyles.primary,
  white: modernVariantStyles.white,
  secondary: modernVariantStyles.secondary,
  success: modernVariantStyles.success,
  info: modernVariantStyles.info,
  warning: modernVariantStyles.warning,
  help: modernVariantStyles.help,
  danger: modernVariantStyles.danger,
  text: modernVariantStyles.text,
};

type NavItem = {
  id: string;
  label: string;
  icon?: React.ElementType;
  href?: string;
  badge?: number;
  children?: NavItem[];
};

interface SidebarProps {
  sections: { title: string; items: NavItem[] }[];
  variant?: Variant;
  surface?: "glass" | "solid" | "muted";
  defaultCollapsed?: boolean;
  sticky?: boolean;
  showCollapseButton?: boolean;
  activeItemId?: string;
  onItemSelect?: (id: string) => void;
  expandedWidthPx?: number;
  collapsedWidthPx?: number;
  headerClassName?: string;
  navClassName?: string;
  sectionClassName?: string;
  sectionTitleClassName?: string;
  itemClassName?: string;
  activeItemClassName?: string;
  childItemClassName?: string;
  childActiveItemClassName?: string;
  footerClassName?: string;
  className?: string;
  logo?: React.ReactNode;
  footer?: React.ReactNode | ((collapsed: boolean) => React.ReactNode);
}

const Sidebar: React.FC<SidebarProps> = ({
  sections,
  variant = "primary",
  surface = "glass",
  defaultCollapsed = false,
  sticky = false,
  showCollapseButton = true,
  activeItemId,
  onItemSelect,
  expandedWidthPx = 272,
  collapsedWidthPx = 64,
  headerClassName = "",
  navClassName = "",
  sectionClassName = "",
  sectionTitleClassName = "",
  itemClassName = "",
  activeItemClassName = "",
  childItemClassName = "",
  childActiveItemClassName = "",
  footerClassName = "",
  className = "",
  logo,
  footer,
}) => {
  const [collapsed, setCollapsed] = useState(defaultCollapsed);
  const [open, setOpen] = useState<Set<string>>(new Set());
  const theme = useMemo(() => variants[variant], [variant]);

  const toggleSub = (id: string) => {
    setOpen((prev) => {
      const s = new Set(prev);
      if (s.has(id)) s.delete(id);
      else s.add(id);
      return s;
    });
  };

  const isActive = (id?: string) => !!id && id === activeItemId;

  const surfaceStyles: Record<NonNullable<SidebarProps["surface"]>, string> = {
    glass:
      "bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/65 border-r border-slate-200/70",
    solid: "bg-white border-r border-slate-200/70",
    muted: "bg-slate-50/90 border-r border-slate-200/60",
  };

  const navActiveStyles: Record<Variant, string> = {
    primary: "bg-slate-900 text-white",
    white: "bg-white text-slate-900 border border-slate-200",
    secondary: "bg-slate-800 text-white",
    success: "bg-emerald-50 text-emerald-800 border border-emerald-200",
    info: "bg-sky-50 text-sky-800 border border-sky-200",
    warning: "bg-amber-50 text-amber-900 border border-amber-200",
    help: "bg-violet-50 text-violet-800 border border-violet-200",
    danger: "bg-rose-50 text-rose-800 border border-rose-200",
    text: "bg-slate-100 text-slate-900",
  };

  const baseItem: string =
    "group relative w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm leading-6 transition-colors duration-200 ui-focus-ring ui-interactive ui-press";
  const idleItem: string =
    "border border-transparent bg-transparent text-slate-600 hover:text-slate-900 hover:bg-slate-100/80";
  const activeItem: string = navActiveStyles[variant];
  const iconCls: string = "h-5 w-5 shrink-0";
  const sectionTitleCls: string = clsx(
    "text-[11px] font-medium text-slate-500 px-2 mb-2 tracking-wide uppercase",
    sectionTitleClassName,
  );
  const resolvedFooter = typeof footer === "function" ? footer(collapsed) : footer;

  const handleDirectItemSelect = (item: NavItem) => {
    onItemSelect?.(item.id);
    if (item.href && typeof window !== "undefined") globalThis.location.assign(item.href);
  };

  const handleItemClick = (item: NavItem, hasChildren: boolean) => {
    if (hasChildren) {
      toggleSub(item.id);
      return;
    }

    handleDirectItemSelect(item);
  };

  const handleChildItemClick = (child: NavItem) => {
    onItemSelect?.(child.id);
    if (child.href && typeof window !== "undefined") globalThis.location.assign(child.href);
  };

  const renderChildItem = (child: NavItem) => {
    const childActive = isActive(child.id);

    return (
      <button
        key={child.id}
        onClick={() => handleChildItemClick(child)}
        className={clsx(
          "w-full text-left rounded-lg px-3 py-1.5 text-sm transition-colors ui-focus-ring ui-interactive ui-press",
          childItemClassName,
          childActive
            ? clsx(activeItem, childActiveItemClassName || activeItemClassName)
            : idleItem,
        )}
      >
        <span className={clsx(childActive ? "font-medium" : "text-slate-600")}>{child.label}</span>
      </button>
    );
  };

  return (
    <aside
      className={clsx(
        "h-screen flex flex-col transition-[width] duration-300 ease-in-out",
        surfaceStyles[surface],
        sticky && "sticky top-0",
        className,
      )}
      style={{ width: collapsed ? collapsedWidthPx : expandedWidthPx }}
    >
      <div
        className={clsx(
          "flex items-center px-3 py-3 border-b border-slate-200/70 bg-transparent",
          collapsed ? "justify-center" : "justify-between",
          headerClassName,
        )}
      >
        {!collapsed && (
          <div className="transition-opacity duration-200 min-w-0">
            {logo ?? (
              <span className="font-semibold text-base tracking-tight text-slate-900">NitroUI</span>
            )}
          </div>
        )}
        {showCollapseButton && (
          <button
            type="button"
            onClick={() => setCollapsed((v) => !v)}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="p-1.5 rounded-full text-slate-500 hover:text-slate-900 hover:bg-slate-100 ui-focus-ring ui-interactive ui-press"
          >
            <ChevronLeft className={clsx("h-4 w-4", collapsed && "rotate-180")} />
          </button>
        )}
      </div>

      <nav className={clsx("flex-1 overflow-y-auto px-2 py-3 no-scrollbar", navClassName)}>
        {sections.map((section) => (
          <div key={section.title} className={clsx("mb-5", sectionClassName)}>
            {!collapsed && <h3 className={sectionTitleCls}>{section.title}</h3>}
            {section.items.map((item) => {
              const hasChildren = !!item.children?.length;
              const openSub = open.has(item.id);
              const active = isActive(item.id);
              return (
                <div key={item.id} className="mb-1">
                  <button
                    type="button"
                    title={collapsed ? item.label : undefined}
                    onClick={() => handleItemClick(item, hasChildren)}
                    className={clsx(
                      baseItem,
                      itemClassName,
                      active ? clsx(activeItem, activeItemClassName) : idleItem,
                      collapsed && "justify-center px-2",
                    )}
                  >
                    {item.icon && (
                      <item.icon className={clsx(iconCls, active ? "opacity-100" : "opacity-80")} />
                    )}
                    {!collapsed && (
                      <span className={clsx("truncate", active ? "font-medium" : "text-slate-700")}>
                        {item.label}
                      </span>
                    )}
                    {!!item.badge && !collapsed && !hasChildren && (
                      <span
                        className={clsx(
                          "ml-auto text-[11px] px-2 py-0.5 rounded-full font-medium",
                          theme.badge,
                        )}
                      >
                        {item.badge}
                      </span>
                    )}
                    {hasChildren && !collapsed && (
                      <ChevronDown
                        className={clsx(
                          "ml-auto h-4 w-4 transition-transform",
                          openSub && "rotate-180",
                        )}
                      />
                    )}
                  </button>

                  {hasChildren && !collapsed && (
                    <div
                      className={clsx(
                        "pl-9 mt-1 space-y-1 overflow-hidden transition-all duration-200",
                        openSub ? "max-h-96 opacity-100" : "max-h-0 opacity-0",
                      )}
                    >
                      {item.children!.map(renderChildItem)}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </nav>

      <div className={clsx("border-t border-slate-200/70 p-3", footerClassName)}>
        {resolvedFooter ?? (
          <div className="flex items-center gap-3">
            <img src="/user.jpg" alt="User" className="h-8 w-8 rounded-full" />
            {!collapsed && (
              <div>
                <p className="text-sm font-medium text-slate-800 tracking-tight">Webbro Software</p>
                <p className="text-xs text-slate-500">webbro.software@gamil.com</p>
              </div>
            )}
          </div>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;
