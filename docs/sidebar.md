# Sidebar

Sidebar is a structured navigation rail for larger interfaces.

It is the right shell when the product has enough depth to justify persistent grouped navigation.

## Import

```tsx
import { Sidebar } from "@nitrobrain/ui";
```

## Use when

- the app has a broad navigation hierarchy
- users need persistent access to multiple sections
- the layout has enough width to support a rail

## Avoid when

- the app is narrow or mobile-first
- the navigation set is too small to need a rail
- the page already has a stronger top-level navigation pattern

## API overview

- `sections`: grouped navigation sections
- `activeItemId`: current item state
- `onItemSelect`: selection handler
- `defaultCollapsed`: initial collapsed state
- `sticky`: keeps the sidebar in view while the page scrolls
- `navHeader`: content between the logo and the item list, such as a search input
- `mobileLayout`: `drawer` (default) or `inline` below the mobile breakpoint
- `mobileBreakpoint`: `sm`, `md`, `lg` (default), or `xl`
- `mobileOpen`, `defaultMobileOpen`, `onMobileOpenChange`: control the mobile drawer
- `mobileBar`: shows the built-in mobile top bar with the open button (default `true`)
- `logo`, `footer`, and className customization props

## Behavior

- sections can be grouped under meaningful titles
- the rail can collapse to a compact version
- active state stays visible while navigating the app
- below the mobile breakpoint the sidebar becomes a slide-in drawer with a compact, pinned top bar
- the drawer closes on the close button, the backdrop, Escape, or when an item is picked, and locks page scroll while open
- set `mobileBar={false}` when another control, such as a navbar button, opens the drawer

## Accessibility

- keep group titles meaningful and concise
- make the selected item obvious
- ensure collapsed mode still remains understandable

## Styling notes

- keep the rail width balanced with the main content area
- use subtle section separators rather than noisy framing
- do not overload the sidebar with unrelated controls

## Example

### Main navigation

```tsx
<Sidebar sections={[{ title: "Main", items: [{ label: "Overview" }, { label: "Components" }] }]} />
```

### Sticky sidebar

```tsx
<Sidebar sticky sections={[{ title: "Docs", items: [{ label: "Button" }, { label: "Card" }] }]} />
```

## Notes

- keep group titles meaningful
- make selected state obvious
- collapse carefully so labels remain discoverable
- use it when persistent navigation needs structure and scale
