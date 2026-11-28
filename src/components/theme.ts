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
      "text-primary-fg border border-primary bg-primary bg-gradient-to-b from-primary-hi/70 to-primary shadow-[inset_0_1px_0_rgb(255_255_255/0.35),inset_0_-1px_0_rgb(0_0_0/calc(0.12*var(--nb-sk))),0_1px_2px_rgb(0_0_0/calc(0.4*var(--nb-sk)))] hover:from-primary-hi hover:to-primary-hi focus-visible:ring-primary/40",
    outlined:
      "text-fg border border-line-strong bg-transparent hover:bg-overlay/[0.05] focus-visible:ring-overlay/25",
    badge: "bg-primary text-primary-fg border border-primary",
  },
  white: {
    filled:
      "text-fg border border-[var(--nb-raise-border)] border-b-[var(--nb-raise-border-b)] bg-[rgb(var(--nb-raise)/var(--nb-raise-a))] bg-[linear-gradient(180deg,rgb(255_255_255/calc(0.05*var(--nb-hl))),transparent)] shadow-[inset_0_1px_0_rgb(255_255_255/calc(0.08*var(--nb-hl))),0_1px_2px_rgb(0_0_0/calc(0.35*var(--nb-sk)))] hover:bg-overlay/[0.11] focus-visible:ring-overlay/25",
    outlined:
      "text-fg-soft border border-line bg-transparent hover:bg-overlay/[0.05] hover:text-fg focus-visible:ring-overlay/25",
    badge: "bg-overlay/[0.06] text-fg-soft border border-overlay/[0.08]",
  },
  secondary: {
    filled:
      "text-fg-soft border border-line bg-surface bg-[linear-gradient(180deg,rgb(255_255_255/calc(0.05*var(--nb-hl))),transparent)] shadow-[inset_0_1px_0_rgb(255_255_255/calc(0.08*var(--nb-hl))),0_1px_2px_rgb(0_0_0/calc(0.35*var(--nb-sk)))] hover:bg-overlay/[0.06] hover:text-fg focus-visible:ring-overlay/25",
    outlined:
      "text-fg-muted border border-line bg-transparent hover:bg-overlay/[0.05] hover:text-fg focus-visible:ring-overlay/25",
    badge: "bg-surface text-fg-muted border border-line",
  },
  success: {
    filled:
      "text-success border border-success/25 bg-success/[0.1] bg-gradient-to-b from-success/[0.08] to-transparent shadow-[inset_0_1px_0_rgb(var(--nb-success)/0.18),0_1px_2px_rgb(0_0_0/calc(0.35*var(--nb-sk)))] hover:border-success/40 hover:bg-success/[0.16] focus-visible:ring-success/40",
    outlined:
      "text-success border border-success/30 bg-transparent hover:border-success/50 hover:bg-success/[0.08] focus-visible:ring-success/40",
    badge: "bg-success/[0.12] text-success border border-success/25",
  },
  info: {
    filled:
      "text-info border border-info/25 bg-info/[0.1] bg-gradient-to-b from-info/[0.08] to-transparent shadow-[inset_0_1px_0_rgb(var(--nb-info)/0.18),0_1px_2px_rgb(0_0_0/calc(0.35*var(--nb-sk)))] hover:border-info/40 hover:bg-info/[0.16] focus-visible:ring-info/40",
    outlined:
      "text-info border border-info/30 bg-transparent hover:border-info/50 hover:bg-info/[0.08] focus-visible:ring-info/40",
    badge: "bg-info/[0.12] text-info border border-info/25",
  },
  warning: {
    filled:
      "text-warning border border-warning/25 bg-warning/[0.1] bg-gradient-to-b from-warning/[0.08] to-transparent shadow-[inset_0_1px_0_rgb(var(--nb-warning)/0.18),0_1px_2px_rgb(0_0_0/calc(0.35*var(--nb-sk)))] hover:border-warning/40 hover:bg-warning/[0.16] focus-visible:ring-warning/40",
    outlined:
      "text-warning border border-warning/30 bg-transparent hover:border-warning/50 hover:bg-warning/[0.08] focus-visible:ring-warning/40",
    badge: "bg-warning/[0.12] text-warning border border-warning/25",
  },
  help: {
    filled:
      "text-help border border-help/25 bg-help/[0.1] bg-gradient-to-b from-help/[0.08] to-transparent shadow-[inset_0_1px_0_rgb(var(--nb-help)/0.18),0_1px_2px_rgb(0_0_0/calc(0.35*var(--nb-sk)))] hover:border-help/40 hover:bg-help/[0.16] focus-visible:ring-help/40",
    outlined:
      "text-help border border-help/30 bg-transparent hover:border-help/50 hover:bg-help/[0.08] focus-visible:ring-help/40",
    badge: "bg-help/[0.12] text-help border border-help/25",
  },
  danger: {
    filled:
      "text-danger border border-danger/25 bg-danger/[0.1] bg-gradient-to-b from-danger/[0.08] to-transparent shadow-[inset_0_1px_0_rgb(var(--nb-danger)/0.18),0_1px_2px_rgb(0_0_0/calc(0.35*var(--nb-sk)))] hover:border-danger/40 hover:bg-danger/[0.16] focus-visible:ring-danger/40",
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
