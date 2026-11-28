import React, { useEffect, useRef, useCallback, createContext, useContext } from "react";
import clsx from "clsx";
import { createPortal } from "react-dom";
import { X } from "lucide-react";

export type ToastVariant = "success" | "error" | "warning" | "info" | "default";
export type ToastPosition =
  | "top-right" | "top-left" | "top-center"
  | "bottom-right" | "bottom-left" | "bottom-center";

export interface ToastItem {
  id: string;
  title?: string;
  description?: string;
  variant?: ToastVariant;
  duration?: number;
  action?: { label: string; onClick: () => void };
}

interface ToastContextValue {
  toasts: ToastItem[];
  toast: (item: Omit<ToastItem, "id">) => string;
  dismiss: (id: string) => void;
  dismissAll: () => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export const useToast = (): ToastContextValue => {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used inside <ToastProvider>");
  return ctx;
};

export interface ToastProviderProps {
  children: React.ReactNode;
  position?: ToastPosition;
  maxToasts?: number;
}

export const ToastProvider: React.FC<ToastProviderProps> = ({
  children,
  position = "bottom-right",
  maxToasts = 5,
}) => {
  const [toasts, setToasts] = React.useState<ToastItem[]>([]);
  const timers = useRef<Map<string, ReturnType<typeof setTimeout>>>(new Map());

  const dismiss = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
    const timer = timers.current.get(id);
    if (timer) {
      clearTimeout(timer);
      timers.current.delete(id);
    }
  }, []);

  const toast = useCallback(
    (item: Omit<ToastItem, "id">): string => {
      const id = Math.random().toString(36).slice(2);
      const duration = item.duration ?? 4000;

      setToasts((prev) => {
        const next = [{ ...item, id }, ...prev];
        return next.slice(0, maxToasts);
      });

      if (duration > 0) {
        const timer = setTimeout(() => dismiss(id), duration);
        timers.current.set(id, timer);
      }
      return id;
    },
    [dismiss, maxToasts],
  );

  const dismissAll = useCallback(() => {
    timers.current.forEach((t) => clearTimeout(t));
    timers.current.clear();
    setToasts([]);
  }, []);

  useEffect(() => {
    return () => {
      timers.current.forEach((t) => clearTimeout(t));
    };
  }, []);

  return (
    <ToastContext.Provider value={{ toasts, toast, dismiss, dismissAll }}>
      {children}
      <ToastContainer toasts={toasts} position={position} onDismiss={dismiss} />
    </ToastContext.Provider>
  );
};

const positionStyles: Record<ToastPosition, string> = {
  "top-right":     "top-4 right-4 items-end",
  "top-left":      "top-4 left-4 items-start",
  "top-center":    "top-4 left-1/2 -translate-x-1/2 items-center",
  "bottom-right":  "bottom-4 right-4 items-end",
  "bottom-left":   "bottom-4 left-4 items-start",
  "bottom-center": "bottom-4 left-1/2 -translate-x-1/2 items-center",
};

interface ToastContainerProps {
  toasts: ToastItem[];
  position: ToastPosition;
  onDismiss: (id: string) => void;
}

const ToastContainer: React.FC<ToastContainerProps> = ({ toasts, position, onDismiss }) => {
  if (typeof document === "undefined") return null;
  return createPortal(
    <div
      aria-live="polite"
      aria-atomic="false"
      className={clsx(
        "fixed z-[9999] flex flex-col gap-2 pointer-events-none",
        positionStyles[position],
      )}
    >
      {toasts.map((t) => (
        <ToastCard key={t.id} toast={t} onDismiss={onDismiss} />
      ))}
    </div>,
    document.body,
  );
};

const variantConfig: Record<ToastVariant, { accent: string }> = {
  success: { accent: "text-success" },
  error: { accent: "text-danger" },
  warning: { accent: "text-warning" },
  info: { accent: "text-info" },
  default: { accent: "text-fg-subtle" },
};

interface ToastCardProps {
  toast: ToastItem;
  onDismiss: (id: string) => void;
}

const ToastCard: React.FC<ToastCardProps> = ({ toast, onDismiss }) => {
  const cfg = variantConfig[toast.variant ?? "default"];

  return (
    <div
      role="status"
      aria-live="polite"
      className={clsx(
        "group pointer-events-auto relative flex w-[360px] max-w-[calc(100vw-2rem)] items-start gap-3",
        "ui-elevated rounded-xl px-4 py-3.5 backdrop-blur-xl",
        "animate-fade-up",
      )}
    >
      <span aria-hidden="true" className={clsx("flex h-5 shrink-0 items-center", cfg.accent)}>
        <span className="ui-dot" />
      </span>

      <div className="flex-1 min-w-0">
        {toast.title && (
          <p className="text-sm font-medium leading-5 text-fg">
            {toast.title}
          </p>
        )}
        {toast.description && (
          <p className="mt-1 text-[13px] leading-relaxed text-fg-muted">
            {toast.description}
          </p>
        )}
        {toast.action && (
          <button
            type="button"
            onClick={toast.action.onClick}
            className={clsx(
              "mt-2.5 inline-flex h-7 items-center rounded-lg border border-line-strong bg-overlay/[0.04] px-2.5 text-xs font-medium text-fg-soft hover:bg-overlay/[0.08] hover:text-fg",
            )}
          >
            {toast.action.label}
          </button>
        )}
      </div>

      <button
        type="button"
        onClick={() => onDismiss(toast.id)}
        aria-label="Dismiss"
        className="-mr-1 shrink-0 rounded-md p-1 text-fg-subtle opacity-60 transition hover:bg-overlay/[0.06] hover:text-fg group-hover:opacity-100"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
};

export default ToastProvider;
