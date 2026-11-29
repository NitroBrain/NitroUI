# ThemeToggle

ThemeToggle switches between the built-in `dark`, `white`, and `nitro` themes.

## Import

```tsx
import { ThemeToggle, useTheme, getTheme, setTheme, THEMES } from "@nitrobrain/ui";
```

## API overview

- `ThemeToggle`: segmented switcher for the three themes
- `useTheme()`: returns `{ theme, setTheme }` and stays in sync across components
- `getTheme()` and `setTheme(theme)`: read or change the theme outside React
- `THEMES`: the list of available theme names

## Behavior

- the active theme is stored on `<html data-theme="...">`
- the choice is saved to `localStorage` and restored on the next visit
- without a saved choice, the theme defaults to `dark`

## Example

```tsx
function DarkModeButton() {
  const { theme, setTheme } = useTheme();
  return <button onClick={() => setTheme(theme === "dark" ? "white" : "dark")}>{theme}</button>;
}
```
