# ThemeToggle

ThemeToggle switches between NitroUI's 15 built-in themes using either a compact segmented control or a searchable-style swatch dropdown.

## Import

```tsx
import { ThemeToggle, useTheme, getTheme, setTheme, THEMES, THEME_META } from "@nitrobrain/ui";
```

## Available themes

- **Core:** `dark` (Zinc), `white` (Warm Sand), `nitro` (Emerald)
- **Dark:** `brain`, `cyberpunk`, `alien`, `farcry`, `aurora`, `volcano`, `abyss`, `synthwave`, `cosmos`
- **Light:** `sky`, `desert`, `arctic`

## API overview

- `mode`: `"segmented"` (default, shows `dark`, `white`, `nitro`) or `"dropdown"` (shows all `THEMES` with color swatches)
- `placement`: `"bottom"` (default) or `"top"` for `mode="dropdown"`
- `themes`: optional `Theme[]` subset to display
- `size`: `"sm"` | `"md"` | `"lg"`
- `showLabels`: show theme labels in segmented mode
- `useTheme()`: returns `{ theme, setTheme }` and stays in sync across components
- `getTheme()` and `setTheme(theme)`: read or change the theme outside React
- `THEMES` / `THEME_META`: full theme list and `{ label, scheme, swatch }` metadata

## Behavior

- the active theme is stored on `<html data-theme="...">`
- the choice is saved to `localStorage` and restored synchronously when `@nitrobrain/ui` loads
- without a saved choice, the theme defaults to `dark`

## Example

```tsx
<ThemeToggle mode="dropdown" placement="top" />
```

```tsx
function DarkModeButton() {
  const { theme, setTheme } = useTheme();
  return <button onClick={() => setTheme(theme === "dark" ? "white" : "dark")}>{theme}</button>;
}
```
