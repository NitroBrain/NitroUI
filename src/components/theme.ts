export type Variant =
  "primary" | "white" | "secondary" | "success" | "info" | "warning" | "help" | "danger" | "text";

export type VariantStyles = {
  filled: string;
  outlined: string;
  badge: string;
};

export const variantStyles: Record<Variant, VariantStyles> = {
  primary: {
    filled:
      "text-primary-fg border border-primary bg-primary hover:bg-primary-hi hover:border-primary-hi focus-visible:ring-primary/40",
    outlined:
      "text-fg border border-line-strong bg-transparent hover:bg-overlay/[0.05] focus-visible:ring-overlay/25",
    badge: "bg-primary text-primary-fg border border-primary",
  },
  white: {
    filled:
      "text-fg border border-[var(--nb-raise-border)] border-b-[var(--nb-raise-border-b)] bg-[rgb(from_var(--nb-raise)_r_g_b_/_var(--nb-raise-a))] hover:bg-overlay/[0.11] focus-visible:ring-overlay/25",
    outlined:
      "text-fg-soft border border-line bg-transparent hover:bg-overlay/[0.05] hover:text-fg focus-visible:ring-overlay/25",
    badge: "bg-overlay/[0.06] text-fg-soft border border-overlay/[0.08]",
  },
  secondary: {
    filled:
      "text-fg-soft border border-line bg-surface hover:bg-overlay/[0.06] hover:text-fg focus-visible:ring-overlay/25",
    outlined:
      "text-fg-muted border border-line bg-transparent hover:bg-overlay/[0.05] hover:text-fg focus-visible:ring-overlay/25",
    badge: "bg-surface text-fg-muted border border-line",
  },
  success: {
    filled:
      "text-success border border-success/25 bg-success/[0.1] hover:border-success/40 hover:bg-success/[0.16] focus-visible:ring-success/40",
    outlined:
      "text-success border border-success/30 bg-transparent hover:border-success/50 hover:bg-success/[0.08] focus-visible:ring-success/40",
    badge: "bg-success/[0.12] text-success border border-success/25",
  },
  info: {
    filled:
      "text-info border border-info/25 bg-info/[0.1] hover:border-info/40 hover:bg-info/[0.16] focus-visible:ring-info/40",
    outlined:
      "text-info border border-info/30 bg-transparent hover:border-info/50 hover:bg-info/[0.08] focus-visible:ring-info/40",
    badge: "bg-info/[0.12] text-info border border-info/25",
  },
  warning: {
    filled:
      "text-warning border border-warning/25 bg-warning/[0.1] hover:border-warning/40 hover:bg-warning/[0.16] focus-visible:ring-warning/40",
    outlined:
      "text-warning border border-warning/30 bg-transparent hover:border-warning/50 hover:bg-warning/[0.08] focus-visible:ring-warning/40",
    badge: "bg-warning/[0.12] text-warning border border-warning/25",
  },
  help: {
    filled:
      "text-help border border-help/25 bg-help/[0.1] hover:border-help/40 hover:bg-help/[0.16] focus-visible:ring-help/40",
    outlined:
      "text-help border border-help/30 bg-transparent hover:border-help/50 hover:bg-help/[0.08] focus-visible:ring-help/40",
    badge: "bg-help/[0.12] text-help border border-help/25",
  },
  danger: {
    filled:
      "text-danger border border-danger/25 bg-danger/[0.1] hover:border-danger/40 hover:bg-danger/[0.16] focus-visible:ring-danger/40",
    outlined:
      "text-danger border border-danger/30 bg-transparent hover:border-danger/50 hover:bg-danger/[0.08] focus-visible:ring-danger/40",
    badge: "bg-danger/[0.12] text-danger border border-danger/25",
  },
  text: {
    filled:
      "text-fg-muted border border-transparent bg-transparent hover:bg-overlay/[0.05] hover:text-fg focus-visible:ring-overlay/25",
    outlined:
      "text-fg-muted border border-transparent bg-transparent hover:bg-overlay/[0.05] hover:text-fg focus-visible:ring-overlay/25",
    badge: "bg-overlay/[0.05] text-fg-muted",
  },
};
