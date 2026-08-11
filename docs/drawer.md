# Drawer

Drawer is an off-canvas panel for secondary tasks, filters, or navigation.

It is useful when the user should keep the main page visible while temporarily opening a side surface.

## Import

```tsx
import { Drawer } from "@nitrobrain/ui";
```

## Use when

- the user needs a temporary side panel
- you want to preserve the main page while showing extra controls
- the action should feel lighter than a full modal

## Avoid when

- the interaction is critical enough to require a stronger modal state
- the drawer content is long enough to deserve its own page
- the panel would hide too much of the main workflow

## API overview

- `direction`: left, right, top, or bottom placement
- `variant`: visual treatment token
- `ariaLabel`: label for assistive technologies

## Behavior

- the drawer slides in from the selected edge
- the content is intended to be temporary and dismissible
- it should feel like an overlay surface rather than a full page

## Accessibility

- always provide a clear accessible label
- make the close affordance obvious
- keep focus management predictable when the panel opens and closes

## Styling notes

- use the edge that best matches the workflow direction
- keep the drawer narrow enough to preserve the page beneath it
- avoid filling it with too many unrelated actions

## Example

### Navigation drawer

```tsx
<Drawer direction="left" ariaLabel="Menu">
  <nav>Menu content</nav>
</Drawer>
```

### Filter drawer

```tsx
<Drawer direction="right" ariaLabel="Filters">
  <div>Filter controls</div>
</Drawer>
```

## Notes

- keep drawer content focused
- close behavior should be obvious
- avoid placing too many high-friction tasks inside a drawer
- use it for secondary workflows, not the primary destination
