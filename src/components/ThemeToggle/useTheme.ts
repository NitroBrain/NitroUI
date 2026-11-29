import { useCallback, useEffect, useState } from "react";

export type Theme = "dark" | "white" | "nitro";

export const THEMES: Theme[] = ["dark", "white", "nitro"];

const STORAGE_KEY = "nitro-ui-theme";
const EVENT = "nitro-ui-theme-change";

const isTheme = (value: unknown): value is Theme => THEMES.includes(value as Theme);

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

  const current = document.documentElement.dataset.theme;

  if (isTheme(current)) {
    return current;
  }

  try {
    const stored = localStorage.getItem(STORAGE_KEY);

    if (isTheme(stored)) {
      return stored;
    }
  } catch {
    return "dark";
  }

  return "dark";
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
