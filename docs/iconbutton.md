# Icon Button

Icon Button is a compact action control that uses an icon instead of a text label.

It is meant for obvious actions in tight spaces, such as toolbars, tables, and card headers.

## Import

```tsx
import { IconButton } from "@nitrobrain/ui";
```

## Use when

- space is tight
- the icon meaning is recognizable in context
- the action is secondary but still important

## Avoid when

- the action needs a full text label to be understandable
- the icon meaning changes depending on surrounding context
- the control is part of a primary form action where text is clearer

## API overview

- `icon`: icon content
- `label`: required accessible label
- `variant`: default, primary, or danger styling
- `size`: compact, standard, or large

## Behavior

- the icon sits centered in a circular or rounded control
- the label is used for accessibility and hints
- the button behaves like a standard action button despite its compact layout

## Accessibility

- provide a descriptive label instead of relying on icon meaning alone
- avoid icons that can be mistaken for unrelated actions
- keep the hit area large enough for touch use

## Styling notes

- use primary for emphasized controls
- use danger for destructive actions
- keep icon buttons visually consistent in a toolbar or action cluster

## Example

### Search action

```tsx
<IconButton aria-label="Search" icon="search" />
```

### Dangerous action

```tsx
<IconButton aria-label="Delete" icon="trash" variant="danger" />
```

## Notes

- provide an accessible label
- avoid ambiguous icons without text support
- keep touch targets large enough for mobile use
- use icon buttons only when the meaning is obvious enough to remain fast
