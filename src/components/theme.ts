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
      "text-primary-fg border border-primary-hi/60 bg-primary bg-gradient-to-b from-primary-hi to-primary shadow-[inset_0_1px_0_rgb(255_255_255/0.3),inset_0_-1px_0_rgb(0_0_0/calc(0.15*var(--nb-sk))),0_1px_2px_rgb(0_0_0/calc(0.5*var(--nb-sk))),0_0_0_1px_rgb(0_0_0/calc(0.35*var(--nb-sk)))] hover:brightness-110 hover:shadow-[inset_0_1px_0_rgb(255_255_255/0.3),inset_0_-1px_0_rgb(0_0_0/calc(0.15*var(--nb-sk))),0_0_28px_-6px_rgb(var(--nb-primary)/calc(0.55*var(--nb-glow)))] focus-visible:ring-primary/40",
    outlined:
      "text-fg border border-line-strong bg-transparent shadow-[inset_0_1px_0_rgb(255_255_255/calc(0.04*var(--nb-hl)))] hover:border-fg-faint hover:bg-overlay/[0.04] focus-visible:ring-overlay/25",
    badge: "bg-primary text-primary-fg border border-primary-hi/60",
  },
  white: {
    filled:
      "text-fg border border-overlay/[0.08] bg-gradient-to-b from-elevated-2 to-elevated shadow-[inset_0_1px_0_rgb(255_255_255/calc(0.08*var(--nb-hl))),0_1px_2px_rgb(0_0_0/calc(0.45*var(--nb-sk)))] hover:border-overlay/[0.14] hover:from-[rgb(46_46_52)] hover:to-elevated-2 focus-visible:ring-overlay/25",
    outlined:
      "text-fg-soft border border-line bg-transparent hover:bg-overlay/[0.04] hover:text-fg focus-visible:ring-overlay/25",
    badge: "bg-elevated-2 text-fg-soft border border-line-strong",
  },
  secondary: {
    filled:
      "text-fg-soft border border-line bg-gradient-to-b from-elevated to-surface shadow-[inset_0_1px_0_rgb(255_255_255/calc(0.05*var(--nb-hl))),0_1px_2px_rgb(0_0_0/calc(0.4*var(--nb-sk)))] hover:border-line-strong hover:from-elevated-2 hover:to-elevated hover:text-fg focus-visible:ring-overlay/25",
    outlined:
      "text-fg-muted border border-line bg-transparent hover:bg-overlay/[0.04] hover:text-fg focus-visible:ring-overlay/25",
    badge: "bg-elevated text-fg-muted border border-line",
  },
  success: {
    filled:
      "text-success border border-success/25 bg-gradient-to-b from-success/[0.18] to-success/[0.06] shadow-[inset_0_1px_0_rgb(var(--nb-success)/0.22),0_1px_2px_rgb(0_0_0/calc(0.45*var(--nb-sk)))] hover:border-success/45 hover:from-success/[0.26] hover:to-success/[0.1] hover:shadow-[inset_0_1px_0_rgb(var(--nb-success)/0.3),0_0_24px_-6px_rgb(var(--nb-success)/0.65)] focus-visible:ring-success/40",
    outlined:
      "text-success border border-success/30 bg-transparent shadow-[inset_0_1px_0_rgb(255_255_255/calc(0.03*var(--nb-hl)))] hover:border-success/50 hover:bg-success/[0.07] focus-visible:ring-success/40",
    badge: "bg-success/[0.12] text-success border border-success/25",
  },
  info: {
    filled:
      "text-info border border-info/25 bg-gradient-to-b from-info/[0.18] to-info/[0.06] shadow-[inset_0_1px_0_rgb(var(--nb-info)/0.22),0_1px_2px_rgb(0_0_0/calc(0.45*var(--nb-sk)))] hover:border-info/45 hover:from-info/[0.26] hover:to-info/[0.1] hover:shadow-[inset_0_1px_0_rgb(var(--nb-info)/0.3),0_0_24px_-6px_rgb(var(--nb-info)/0.65)] focus-visible:ring-info/40",
    outlined:
      "text-info border border-info/30 bg-transparent shadow-[inset_0_1px_0_rgb(255_255_255/calc(0.03*var(--nb-hl)))] hover:border-info/50 hover:bg-info/[0.07] focus-visible:ring-info/40",
    badge: "bg-info/[0.12] text-info border border-info/25",
  },
  warning: {
    filled:
      "text-warning border border-warning/25 bg-gradient-to-b from-warning/[0.18] to-warning/[0.06] shadow-[inset_0_1px_0_rgb(var(--nb-warning)/0.22),0_1px_2px_rgb(0_0_0/calc(0.45*var(--nb-sk)))] hover:border-warning/45 hover:from-warning/[0.26] hover:to-warning/[0.1] hover:shadow-[inset_0_1px_0_rgb(var(--nb-warning)/0.3),0_0_24px_-6px_rgb(var(--nb-warning)/0.65)] focus-visible:ring-warning/40",
    outlined:
      "text-warning border border-warning/30 bg-transparent shadow-[inset_0_1px_0_rgb(255_255_255/calc(0.03*var(--nb-hl)))] hover:border-warning/50 hover:bg-warning/[0.07] focus-visible:ring-warning/40",
    badge: "bg-warning/[0.12] text-warning border border-warning/25",
  },
  help: {
    filled:
      "text-help border border-help/25 bg-gradient-to-b from-help/[0.18] to-help/[0.06] shadow-[inset_0_1px_0_rgb(var(--nb-help)/0.22),0_1px_2px_rgb(0_0_0/calc(0.45*var(--nb-sk)))] hover:border-help/45 hover:from-help/[0.26] hover:to-help/[0.1] hover:shadow-[inset_0_1px_0_rgb(var(--nb-help)/0.3),0_0_24px_-6px_rgb(var(--nb-help)/0.65)] focus-visible:ring-help/40",
    outlined:
      "text-help border border-help/30 bg-transparent shadow-[inset_0_1px_0_rgb(255_255_255/calc(0.03*var(--nb-hl)))] hover:border-help/50 hover:bg-help/[0.07] focus-visible:ring-help/40",
    badge: "bg-help/[0.12] text-help border border-help/25",
  },
  danger: {
    filled:
      "text-danger border border-danger/25 bg-gradient-to-b from-danger/[0.18] to-danger/[0.06] shadow-[inset_0_1px_0_rgb(var(--nb-danger)/0.22),0_1px_2px_rgb(0_0_0/calc(0.45*var(--nb-sk)))] hover:border-danger/45 hover:from-danger/[0.26] hover:to-danger/[0.1] hover:shadow-[inset_0_1px_0_rgb(var(--nb-danger)/0.3),0_0_24px_-6px_rgb(var(--nb-danger)/0.65)] focus-visible:ring-danger/40",
    outlined:
      "text-danger border border-danger/30 bg-transparent shadow-[inset_0_1px_0_rgb(255_255_255/calc(0.03*var(--nb-hl)))] hover:border-danger/50 hover:bg-danger/[0.07] focus-visible:ring-danger/40",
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
