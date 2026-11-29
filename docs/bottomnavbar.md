# Bottom Navbar

Bottom Navbar provides a mobile-friendly navigation bar anchored to the bottom of the viewport.

It is designed for thumb-friendly navigation in mobile-first layouts where a persistent bottom control makes the app faster to use.

## Import

```tsx
import { BottomNavbar } from "@nitrobrain/ui";
```

## Use when

- primary navigation should be accessible on small screens
- the app is optimized for thumb reach
- you want a compact tab-like mobile nav pattern

## Avoid when

- the navigation needs to scale to many items
- the layout is desktop-first and already has a top nav or sidebar
- the app does not need a persistent mobile control bar

## API overview

- `items`: nav entries with `id`, `label`, and optional badge or icon
- `value`: current active item id
- `onValueChange`: callback for controlled navigation
- `fixed`: pins the bar to the viewport bottom
- `showLabels`: shows the active item's label next to its icon (default `true`); inactive items show icons only
- `surface`: glass, solid, or muted treatment

## Behavior

- the active item expands into a raised pill that slides between items
- links to `#section` anchors scroll smoothly instead of jumping
- badges can be used for unread counts or alerts
- safe area inset support keeps the control away from notches and home indicators

## Accessibility

- use text labels even when icons are present
- keep the number of items small enough to scan quickly
- make the active item obvious for keyboard and touch users

## Styling notes

- use the solid surface when the bar needs strong contrast
- use the glass surface when the background is already visually rich
- avoid tiny icons without labels in production

## Example

### Mobile nav

```tsx
<BottomNavbar
  activeItemId="home"
  items={[
    { id: "home", label: "Home" },
    { id: "search", label: "Search" },
  ]}
/>
```

## Notes

- keep the number of actions small
- label icons clearly for accessibility
- avoid duplicating every desktop navigation item
- keep the item count focused, usually three to five actions
