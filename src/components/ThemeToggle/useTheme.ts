import { useCallback, useEffect, useState } from "react";

export type Theme =
  | "dark"
  | "white"
  | "nitro"
  | "brain"
  | "cyberpunk"
  | "alien"
  | "sky"
  | "dust"
  | "farcry"
  | "aurora"
  | "volcano"
  | "abyss"
  | "synthwave"
  | "arctic"
  | "cosmos";

export const THEMES: Theme[] = [
  "dark",
  "white",
  "nitro",
  "brain",
  "cyberpunk",
  "alien",
  "sky",
  "dust",
  "farcry",
  "aurora",
  "volcano",
  "abyss",
  "synthwave",
  "arctic",
  "cosmos",
];

export const THEME_META: Record<
  Theme,
  { label: string; scheme: "dark" | "light"; swatch: string }
> = {
  dark: { label: "Zinc", scheme: "dark", swatch: "#18181b" },
  white: { label: "Warm Sand", scheme: "light", swatch: "#f4f1ea" },
  nitro: { label: "Nitro", scheme: "dark", swatch: "#28a745" },
  brain: { label: "Brain", scheme: "dark", swatch: "#8b5cf6" },
  cyberpunk: { label: "Cyberpunk", scheme: "dark", swatch: "#fcee0a" },
  alien: { label: "Alien", scheme: "dark", swatch: "#a3e635" },
  sky: { label: "Sky", scheme: "light", swatch: "#0284c7" },
  dust: { label: "Dust", scheme: "light", swatch: "#b4711f" },
  farcry: { label: "Far Cry", scheme: "dark", swatch: "#e64227" },
  aurora: { label: "Aurora", scheme: "dark", swatch: "#2dd4bf" },
  volcano: { label: "Volcano", scheme: "dark", swatch: "#f97316" },
  abyss: { label: "Abyss", scheme: "dark", swatch: "#06b6d4" },
  synthwave: { label: "Synthwave", scheme: "dark", swatch: "#f43f8e" },
  arctic: { label: "Arctic", scheme: "light", swatch: "#0f6f6b" },
  cosmos: { label: "Cosmos", scheme: "dark", swatch: "#6366f1" },
};

const STORAGE_KEY = "nitro-ui-theme";
const EVENT = "nitro-ui-theme-change";

const isTheme = (value: unknown): value is Theme => THEMES.includes(value as Theme);

const normalizeTheme = (value: unknown): Theme | undefined => (isTheme(value) ? value : undefined);

const persist = (theme: Theme) => {
  try {
    localStorage.setItem(STORAGE_KEY, theme);
    return true;
  } catch {
    return false;
  }
};

export function getTheme(): Theme {
  if (typeof document === "undefined") {
    return "dark";
  }

  const current = normalizeTheme(document.documentElement.dataset.theme);

  if (current) {
    return current;
  }

  try {
    const stored = normalizeTheme(localStorage.getItem(STORAGE_KEY));

    if (stored) {
      return stored;
    }
  } catch {
    return "dark";
  }

  return "dark";
}

if (typeof document !== "undefined" && !document.documentElement.dataset.theme) {
  document.documentElement.dataset.theme = getTheme();
}

export function setTheme(theme: Theme) {
  if (typeof document === "undefined") {
    return;
  }

  document.documentElement.dataset.theme = theme;
  persist(theme);
  window.dispatchEvent(new CustomEvent<Theme>(EVENT, { detail: theme }));
}

export function useTheme() {
  const [theme, setThemeState] = useState<Theme>(getTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = getTheme();
    const onChange = (e: Event) => setThemeState((e as CustomEvent<Theme>).detail);
    window.addEventListener(EVENT, onChange);
    return () => window.removeEventListener(EVENT, onChange);
  }, []);

  const update = useCallback((next: Theme) => {
    setTheme(next);
    setThemeState(next);
  }, []);

  return { theme, setTheme: update };
}
