import type { KbdSize, KbdVariant } from "./Kbd.types";

export interface KeyDefinition {
  symbol: string;
  title: string;
}

export const KBD_KEY_MAP: Record<string, KeyDefinition> = {
  command: { symbol: "⌘", title: "Command" },
  cmd: { symbol: "⌘", title: "Command" },
  control: { symbol: "⌃", title: "Control" },
  ctrl: { symbol: "⌃", title: "Control" },
  alt: { symbol: "⌥", title: "Option / Alt" },
  option: { symbol: "⌥", title: "Option / Alt" },
  shift: { symbol: "⇧", title: "Shift" },
  enter: { symbol: "↵", title: "Enter" },
  return: { symbol: "↵", title: "Return" },
  delete: { symbol: "⌫", title: "Delete" },
  backspace: { symbol: "⌫", title: "Backspace" },
  escape: { symbol: "esc", title: "Escape" },
  esc: { symbol: "esc", title: "Escape" },
  tab: { symbol: "⇥", title: "Tab" },
  capslock: { symbol: "⇪", title: "Caps Lock" },
  caps: { symbol: "⇪", title: "Caps Lock" },
  up: { symbol: "↑", title: "Arrow Up" },
  arrowup: { symbol: "↑", title: "Arrow Up" },
  down: { symbol: "↓", title: "Arrow Down" },
  arrowdown: { symbol: "↓", title: "Arrow Down" },
  left: { symbol: "←", title: "Arrow Left" },
  arrowleft: { symbol: "←", title: "Arrow Left" },
  right: { symbol: "→", title: "Arrow Right" },
  arrowright: { symbol: "→", title: "Arrow Right" },
  pageup: { symbol: "⇞", title: "Page Up" },
  pagedown: { symbol: "⇟", title: "Page Down" },
  home: { symbol: "↖", title: "Home" },
  end: { symbol: "↘", title: "End" },
  space: { symbol: "␣", title: "Space" },
};

export const baseKbdStyles =
  "inline-flex items-center justify-center gap-0.5 whitespace-nowrap font-mono font-medium leading-none tabular-nums tracking-tight align-middle select-none transition-[color,background-color,box-shadow,transform] duration-150";

export const variantStyles: Record<KbdVariant, string> = {
  outline:
    "text-fg-soft border border-overlay/[0.08] bg-gradient-to-b from-elevated-2 to-elevated shadow-[inset_0_1px_0_rgb(255_255_255/calc(0.08*var(--nb-hl))),inset_0_-1.5px_0_rgb(0_0_0/calc(0.35*var(--nb-sk))),0_1px_0_rgb(0_0_0/calc(0.55*var(--nb-sk))),0_2px_4px_-1px_rgb(0_0_0/calc(0.45*var(--nb-sk)))]",
  subtle:
    "text-fg-muted border border-overlay/[0.06] bg-overlay/[0.06] shadow-[inset_0_1px_0_rgb(255_255_255/calc(0.04*var(--nb-hl)))]",
  solid:
    "text-primary-fg border border-primary-hi/60 bg-primary bg-gradient-to-b from-primary-hi to-primary shadow-[inset_0_1px_0_rgb(255_255_255/0.3),inset_0_-1.5px_0_rgb(0_0_0/calc(0.18*var(--nb-sk))),0_1px_0_rgb(0_0_0/calc(0.6*var(--nb-sk))),0_0_14px_-4px_rgb(var(--nb-primary)/calc(0.45*var(--nb-glow)))]",
  ghost: "text-fg-muted border border-transparent bg-transparent hover:bg-overlay/[0.06] hover:text-fg-soft",
};

export const sizeStyles: Record<KbdSize, string> = {
  xs: "text-[10px] h-[18px] min-w-[18px] px-1 rounded-[5px]",
  sm: "text-xs h-[22px] min-w-[22px] px-1.5 rounded-md",
  md: "text-sm h-7 min-w-7 px-2 rounded-lg",
  lg: "text-base h-9 min-w-9 px-2.5 rounded-[10px]",
};
