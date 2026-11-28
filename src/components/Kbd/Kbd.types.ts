import type React from "react";
import type { Size } from "../../type/common";

export type KbdSize = Size | "xs";

export type KbdVariant = "outline" | "subtle" | "solid" | "ghost";

export type KnownKbdKey =
  | "command"
  | "cmd"
  | "control"
  | "ctrl"
  | "alt"
  | "option"
  | "shift"
  | "enter"
  | "return"
  | "delete"
  | "backspace"
  | "escape"
  | "esc"
  | "tab"
  | "capslock"
  | "caps"
  | "up"
  | "arrowup"
  | "down"
  | "arrowdown"
  | "left"
  | "arrowleft"
  | "right"
  | "arrowright"
  | "pageup"
  | "pagedown"
  | "home"
  | "end"
  | "space";

export type KbdKey = KnownKbdKey | (string & {});

export interface KbdProps extends React.HTMLAttributes<HTMLElement> {
  /** The content to display inside the keycap */
  children?: React.ReactNode;
  /**
   * One or more key identifiers to display (e.g. 'cmd', 'ctrl', 'shift', 'enter', 'k').
   * Known keys are automatically mapped to standard symbols (⌘, ⌃, ⌥, ⇧, etc.).
   */
  keys?: KbdKey | KbdKey[];
  /** Visual style variant of the keycap */
  variant?: KbdVariant;
  /** Size of the keycap */
  size?: KbdSize;
  /** Separator between multiple keys when `keys` array is provided (e.g. '+') */
  separator?: React.ReactNode;
  /** Additional CSS class names */
  className?: string;
}

export interface KbdGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Child elements, typically multiple `<Kbd>` components */
  children: React.ReactNode;
  /** Size applied to child `<Kbd>` components if they do not specify one */
  size?: KbdSize;
  /** Variant applied to child `<Kbd>` components if they do not specify one */
  variant?: KbdVariant;
  /** Separator placed between keys (e.g. '+') */
  separator?: React.ReactNode;
  /** Additional CSS class names */
  className?: string;
}
