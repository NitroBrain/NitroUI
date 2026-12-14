# Breadcrumbs

Breadcrumbs show the current location within a nested hierarchy.

They help users orient themselves and quickly move back to parent sections without losing context.

## Import

```tsx
import { Breadcrumbs } from "@nitrobrain/ui";
```

## Use when

- users need a clear path back to parent pages
- the structure has meaningful hierarchy
- the current page benefits from orientation context

## Avoid when

- the page has no real parent-child structure
- the navigation path would be longer than the page content itself
- the breadcrumb would duplicate the main navigation entirely

## API overview

- `items`: ordered trail of locations
- each item can be clickable or static depending on whether it is the current page
- `icon`: optional leading icon for an item
- `variant`: `"plain"` (default) or `"contained"` for a subtle inset route bar
- `separator`: replaces the default chevron separator
- `ariaLabel`: navigation landmark label, defaults to `"Breadcrumb"`

## Behavior

- the last item represents the current page and is rendered with `aria-current="page"`
- parents are clickable when a destination exists
- the trail stays on one line and scrolls horizontally when space is tight
- the trail should stay short enough to scan at a glance

## Accessibility

- render breadcrumbs inside a navigation landmark
- keep the current page text non-interactive
- make item labels clear and concise so the path is easy to parse

## Styling notes

- keep breadcrumbs visually light
- they should provide structure without becoming the loudest thing on the page
- the default trail uses compact pills, chevron separators, and a raised active item
- use the contained variant when the trail sits over busy or scrolling page content
- trim very deep paths or collapse them if the UI requires it

## Example

### Hierarchy trail

```tsx
<Breadcrumbs items={[{ label: "Projects" }, { label: "NitroUI" }, { label: "Accordion" }]} />
```

### Contained route bar

```tsx
<Breadcrumbs
  variant="contained"
  items={[
    { label: "Workspace", href: "/", icon: House },
    { label: "Design", href: "/design" },
    { label: "Tokens" },
  ]}
/>
```

## Notes

- keep the trail short
- do not use breadcrumbs as a replacement for primary navigation
- make the current page visually distinct
- use breadcrumbs at section and document depth, not on every screen
