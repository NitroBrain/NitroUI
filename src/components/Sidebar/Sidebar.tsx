import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronLeft } from "lucide-react";
import clsx from "clsx";

type Variant =
  | "primary"
  | "white"
  | "secondary"
  | "success"
  | "info"
  | "warning"
  | "help"
  | "danger"
  | "text";

type Variants = Record<
  Variant,
  {
    filled: string;
    outlined: string;
    badge: string;
  }
>;

const variants: Variants = {
  primary: { filled: "bg-blue-500 text-white", outlined: "text-gray-700 hover:bg-gray-100", badge: "bg-blue-500 text-white" },
  white: { filled: "bg-gray-200 text-gray-800", outlined: "text-gray-700 hover:bg-gray-50", badge: "bg-gray-500 text-white" },
  secondary: { filled: "bg-slate-500 text-white", outlined: "text-slate-700 hover:bg-slate-50", badge: "bg-slate-500 text-white" },
  success: { filled: "bg-green-500 text-white", outlined: "text-green-700 hover:bg-green-50", badge: "bg-green-500 text-white" },
  info: { filled: "bg-blue-500 text-white", outlined: "text-blue-700 hover:bg-blue-50", badge: "bg-blue-500 text-white" },
  warning: { filled: "bg-yellow-500 text-white", outlined: "text-yellow-700 hover:bg-yellow-50", badge: "bg-yellow-500 text-white" },
  help: { filled: "bg-purple-500 text-white", outlined: "text-purple-700 hover:bg-purple-50", badge: "bg-purple-500 text-white" },
  danger: { filled: "bg-red-500 text-white", outlined: "text-red-700 hover:bg-red-50", badge: "bg-red-500 text-white" },
  text: { filled: "bg-gray-100 text-gray-900", outlined: "text-gray-800 hover:bg-gray-50", badge: "bg-gray-300 text-gray-900" },
};

type NavItem = { id: string; label: string; icon?: React.ElementType; href?: string; badge?: number; children?: NavItem[] };

interface SidebarProps {
  sections: { title: string; items: NavItem[] }[];
  variant?: Variant;
  defaultCollapsed?: boolean;
  activeItemId?: string;
  onItemSelect?: (id: string) => void;
  expandedWidthPx?: number;
  collapsedWidthPx?: number;
  className?: string;
  logo?: React.ReactNode;
  footer?: React.ReactNode;
}

const Sidebar: React.FC<SidebarProps> = ({
  sections,
  variant = "primary",
  defaultCollapsed = false,
  activeItemId,
  onItemSelect,
  expandedWidthPx = 272,
  collapsedWidthPx = 64,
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

  const baseItem: string = "group w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm leading-6 focus:outline-none transition-colors";
  const idleItem: string = theme.outlined;
  const activeItem: string = theme.filled;
  const iconCls: string = "h-5 w-5 shrink-0";
  const sectionTitleCls: string = "text-[11px] font-semibold text-gray-500 px-2 mb-2";

  return (
    <motion.aside
      initial={{ width: defaultCollapsed ? collapsedWidthPx : expandedWidthPx }}
      animate={{ width: collapsed ? collapsedWidthPx : expandedWidthPx }}
      transition={{ type: "spring", stiffness: 200, damping: 25 }}
      className={clsx("h-screen bg-white border rounded-xl flex flex-col", className)}
    >
      <div className={clsx("flex items-center px-3 py-3 border-b", collapsed ? "justify-center" : "justify-between")}>
        <AnimatePresence initial={false}>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              {logo ?? <span className="font-bold text-xl text-cyan-600">Your Logo</span>}
            </motion.div>
          )}
        </AnimatePresence>
        <button
          type="button"
          onClick={() => setCollapsed((v) => !v)}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="p-1.5 rounded-full focus:outline-none hover:bg-gray-50 transition-all"
        >
          <ChevronLeft className={clsx("h-4 w-4", collapsed && "rotate-180")} />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-2 py-3 no-scrollbar">
        {sections.map((section) => (
          <div key={section.title} className="mb-4">
            {!collapsed && <h3 className={sectionTitleCls}>{section.title}</h3>}
            {section.items.map((item) => {
              const hasChildren = !!item.children?.length;
              const openSub = open.has(item.id);
              const active = isActive(item.id);
              return (
                <div key={item.id} className="mb-1">
                  <motion.button
                    type="button"
                    title={collapsed ? item.label : undefined}
                    onClick={() => {
                      if (hasChildren) toggleSub(item.id);
                      else {
                        onItemSelect?.(item.id);
                        if (item.href) window.location.assign(item.href);
                      }
                    }}
                    className={clsx(baseItem, active ? activeItem : idleItem, collapsed && "justify-center px-2")}
                    whileHover={{ scale: 1.02 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  >
                    {item.icon && <item.icon className={clsx(iconCls, active ? "opacity-100" : "opacity-80")} />}
                    <AnimatePresence initial={false}>
                      {!collapsed && (
                        <motion.span
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -10 }}
                          className={clsx("truncate", active ? "font-medium" : "text-gray-700")}
                        >
                          {item.label}
                        </motion.span>
                      )}
                    </AnimatePresence>
                    {!!item.badge && !collapsed && !hasChildren && (
                      <span className={clsx("ml-auto text-xs px-2 py-0.5 rounded-full", theme.badge)}>
                        {item.badge}
                      </span>
                    )}
                    {hasChildren && !collapsed && (
                      <ChevronDown className={clsx("ml-auto h-4 w-4 transition-transform", openSub && "rotate-180")} />
                    )}
                  </motion.button>

                  <AnimatePresence initial={false}>
                    {hasChildren && openSub && !collapsed && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2, staggerChildren: 0.05 }}
                        className="pl-9 mt-1 space-y-1"
                      >
                        {item.children!.map((child) => {
                          const childActive = isActive(child.id);
                          return (
                            <motion.button
                              key={child.id}
                              onClick={() => {
                                onItemSelect?.(child.id);
                                if (child.href) window.location.assign(child.href);
                              }}
                              initial={{ opacity: 0, y: -5 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -5 }}
                              className={clsx("w-full text-left rounded-lg px-3 py-1.5 text-sm transition-colors", childActive ? activeItem : idleItem)}
                            >
                              <span className={clsx(childActive ? "font-medium" : "text-gray-600")}>{child.label}</span>
                            </motion.button>
                          );
                        })}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        ))}
      </nav>

      <div className="border-t p-3">
        {footer ?? (
          <div className="flex items-center gap-3">
            <img src="/user.jpg" alt="User" className="h-8 w-8 rounded-full" />
            {!collapsed && (
              <div>
                <p className="text-sm font-medium text-gray-800">Webbro Software</p>
                <p className="text-xs text-gray-500">webbro.software@gamil.com</p>
              </div>
            )}
          </div>
        )}
      </div>
    </motion.aside>
  );
};

export default Sidebar;
