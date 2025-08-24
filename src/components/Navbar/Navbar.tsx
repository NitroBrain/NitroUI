import React, { useState } from "react";
import { Menu, X, Search } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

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

interface NavItem {
  id: string;
  label: string;
  href: string;
}

interface NavbarProps {
  variant?: Variant;
  items: NavItem[];
  logo?: React.ReactNode;
  search?: boolean;
  userMenu?: React.ReactNode;
  className?: string;
}

const variants: Record<Variant, string> = {
  primary: "bg-white text-gray-800",
  white: "bg-white text-gray-800",
  secondary: "bg-slate-500 text-white",
  success: "bg-green-500 text-white",
  info: "bg-blue-500 text-white",
  warning: "bg-yellow-500 text-white",
  help: "bg-purple-500 text-white",
  danger: "bg-red-500 text-white",
  text: "bg-transparent text-gray-800",
};

const Navbar: React.FC<NavbarProps> = ({
  variant = "primary",
  items,
  logo,
  search = false,
  userMenu,
  className = "",
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <nav className={`w-full rounded-xl shadow-sm ${variants[variant]} ${className}`}>
      <div className="flex items-center justify-between px-4 py-3">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          {logo || <span className="text-lg font-bold">Logo</span>}
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex md:space-x-6">
          {items.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className="hover:text-blue-500 transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Search Bar */}
        {search && (
          <div className="hidden md:block relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search..."
              className="px-3 py-1 rounded-full border border-gray-300 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
            <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          </div>
        )}

        {/* User Menu */}
        {userMenu && <div className="hidden md:block">{userMenu}</div>}

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 rounded-full hover:bg-gray-100"
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden px-4 pb-4 space-y-3"
          >
            {search && (
              <div className="relative mb-2">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search..."
                  className="w-full px-3 py-1 rounded-full border border-gray-300 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
                <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              </div>
            )}
            {items.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="block text-sm hover:text-blue-500 transition-colors"
              >
                {item.label}
              </a>
            ))}
            {userMenu && <div className="pt-2">{userMenu}</div>}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
