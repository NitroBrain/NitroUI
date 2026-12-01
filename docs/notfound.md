# NotFound

NotFound renders a full-screen 404 page aligned with NitroUI's tokens, typography, and active theme.

## Import

```tsx
import { NotFound } from "@nitrobrain/ui";
```

## Use when

- handling unmatched routes in a React router (`*` catch-all route)
- displaying a standalone missing-resource or 404 screen

## Avoid when

- showing an inline empty list or search state inside an existing page (use `EmptyState` instead)

## API overview

- `code`: status code display (default `"404"`)
- `title`: heading text (default `"Page not found"`)
- `description`: explanatory copy
- `path` / `showPath`: displays the requested path (`window.location.pathname` by default)
- `homeLabel` / `homeHref` / `onHome`: primary action (uses `safeHref`)
- `backLabel` / `onBack` / `showBack`: secondary back action (also bound to `Escape`)
- `links`: optional suggested destinations (`{ label, href?, description?, onClick? }[]`)
- `actions` / `brand`: custom action and header brand slots
- `fullScreen`: full viewport height (`true` by default; `false` for embedded container)

## Behavior

- calls `useTheme()` so standalone 404 pages sync `data-theme` from `localStorage`
- pressing `Escape` triggers `onBack` (or `window.history.back()`) when `showBack` is enabled

## Example

```tsx
<NotFound
  links={[
    { label: "Dashboard", href: "/", description: "Return to workspace overview" },
    { label: "Docs", href: "/docs", description: "Browse component guides" },
  ]}
/>
```
