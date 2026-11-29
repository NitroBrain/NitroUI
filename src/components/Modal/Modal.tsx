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

  if (!isOpen) {
    return null;
  }

  const modalContent = (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-auto bg-black/60 p-4 backdrop-blur-sm transition-opacity duration-200"
      role="presentation"
    >
      <div
        className={`ui-elevated animate-fade-up overflow-hidden ${sizeStyles[size]} ${className}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? "modal-title" : undefined}
      >
        {title && (
          <div className="flex justify-between items-center gap-4 px-5 py-4 border-b border-line">
            <h3 id="modal-title" className="text-base font-medium text-fg tracking-tight">
              {title}
            </h3>
            <button
              onClick={onClose}
              className="flex h-7 w-7 items-center justify-center rounded-lg text-fg-subtle hover:bg-overlay/[0.06] hover:text-fg ui-interactive ui-press ui-focus"
              aria-label="Close modal"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        <div className="px-5 py-5 text-sm leading-6 text-fg-muted">{children}</div>

        {footer && (
          <div className="flex items-center justify-end gap-2 border-t border-line bg-black/20 px-5 py-3">
            {footer}
          </div>
        )}
      </div>
    </div>
  );

  if (typeof document !== "undefined") {
    return createPortal(modalContent, document.body);
  }

  return modalContent;
};

export default Modal;
