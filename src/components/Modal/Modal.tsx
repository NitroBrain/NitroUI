import React, { useEffect } from "react";
import { createPortal } from "react-dom";
import type { Size } from "../../type/common";
import { X } from "lucide-react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  size?: Size;
  children?: React.ReactNode;
  className?: string;
  footer?: React.ReactNode;
}

const sizeStyles: Record<Size, string> = {
  sm: "w-full max-w-md",
  md: "w-full max-w-lg",
  lg: "w-full max-w-2xl",
};

const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  size = "md",
  children,
  className = "",
  footer,
}) => {
  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    if (typeof document === "undefined") {
      return;
    }
    if (isOpen) {
      document.addEventListener("keydown", handleEsc);
    }
    return () => {
      document.removeEventListener("keydown", handleEsc);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const modalContent = (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-auto bg-slate-900/40 backdrop-blur-[2px] transition-opacity duration-200"
      role="presentation"
    >
      <div
        className={`ui-surface rounded-2xl shadow-xl shadow-slate-900/10 ${sizeStyles[size]} ${className}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? "modal-title" : undefined}
      >
        {title && (
          <div className="flex justify-between items-center p-4 border-b border-slate-200">
            <h3 id="modal-title" className="text-lg font-semibold text-slate-900 tracking-tight">
              {title}
            </h3>
            <button
              onClick={onClose}
              className="text-slate-500 hover:text-slate-700 ui-focus-ring ui-interactive ui-press"
              aria-label="Close modal"
            >
              <X />
            </button>
          </div>
        )}

        <div className="p-6">{children}</div>

        {footer && <div className="p-4 border-t border-slate-200">{footer}</div>}
      </div>
    </div>
  );

  if (typeof document !== "undefined") {
    return createPortal(modalContent, document.body);
  }

  return modalContent;
};

export default Modal;
