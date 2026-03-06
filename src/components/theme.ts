export type Variant =
  | "primary"
  | "white"
  | "secondary"
  | "success"
  | "info"
  | "warning"
  | "help"
  | "danger"
  | "text";

export type VariantStyles = {
  filled: string;
  outlined: string;
  badge: string;
};

export const modernVariantStyles: Record<Variant, VariantStyles> = {
  primary: {
    filled:
      "bg-slate-900 text-white border border-slate-900 hover:bg-slate-800 focus:ring-slate-300",
    outlined:
      "border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 focus:ring-slate-200",
    badge: "bg-slate-900 text-white",
  },
  white: {
    filled:
      "bg-white text-slate-900 border border-slate-200 hover:bg-slate-50 focus:ring-slate-200",
    outlined:
      "border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 focus:ring-slate-200",
    badge: "bg-slate-200 text-slate-700",
  },
  secondary: {
    filled:
      "bg-slate-700 text-white border border-slate-700 hover:bg-slate-600 focus:ring-slate-300",
    outlined:
      "border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 focus:ring-slate-200",
    badge: "bg-slate-700 text-white",
  },
  success: {
    filled:
      "bg-emerald-600 text-white border border-emerald-700 hover:bg-emerald-500 focus:ring-emerald-200",
    outlined:
      "border border-emerald-300 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 focus:ring-emerald-200",
    badge: "bg-emerald-600 text-white",
  },
  info: {
    filled:
      "bg-sky-600 text-white border border-sky-700 hover:bg-sky-500 focus:ring-sky-200",
    outlined:
      "border border-sky-300 bg-sky-50 text-sky-700 hover:bg-sky-100 focus:ring-sky-200",
    badge: "bg-sky-600 text-white",
  },
  warning: {
    filled:
      "bg-amber-500 text-slate-900 border border-amber-600 hover:bg-amber-400 focus:ring-amber-200",
    outlined:
      "border border-amber-300 bg-amber-50 text-amber-800 hover:bg-amber-100 focus:ring-amber-200",
    badge: "bg-amber-500 text-slate-900",
  },
  help: {
    filled:
      "bg-violet-600 text-white border border-violet-700 hover:bg-violet-500 focus:ring-violet-200",
    outlined:
      "border border-violet-300 bg-violet-50 text-violet-700 hover:bg-violet-100 focus:ring-violet-200",
    badge: "bg-violet-600 text-white",
  },
  danger: {
    filled:
      "bg-rose-600 text-white border border-rose-700 hover:bg-rose-500 focus:ring-rose-200",
    outlined:
      "border border-rose-300 bg-rose-50 text-rose-700 hover:bg-rose-100 focus:ring-rose-200",
    badge: "bg-rose-600 text-white",
  },
  text: {
    filled:
      "bg-transparent text-slate-800 border border-transparent hover:bg-slate-100 focus:ring-slate-200",
    outlined:
      "bg-transparent text-slate-700 border border-transparent hover:bg-slate-100 focus:ring-slate-200",
    badge: "bg-slate-100 text-slate-700",
  },
};