# Divider

Divider separates sections of related content with a subtle visual rule.

It is a structural tool, not a replacement for content hierarchy, so it should support the layout instead of defining it.

## Import

```tsx
import { Divider } from "@nitrobrain/ui";
```

## Use when

- content groups need a visual break
- you want structure without adding more layout weight
- the boundary should be readable but not dominant

## API overview

- `orientation`: horizontal or vertical line
- `label`: optional centered text

## Behavior

- horizontal dividers split sections top to bottom
- vertical dividers separate adjacent regions in a row
- a label can be shown when the boundary needs context such as "or" or "recommended"

## Accessibility

- do not use dividers to communicate essential meaning by themselves
- if the label matters, make sure the surrounding copy also explains the relationship
- keep the divider decorative when possible

## Styling notes

- keep spacing around the divider consistent
- do not use dividers to solve missing layout hierarchy
- prefer semantic grouping first, then use the divider as support

## Example

### Horizontal divider

```tsx
<Divider />
```

### Labeled divider

```tsx
<Divider label="or" />
```

## Notes

- keep spacing around the divider consistent
- do not use dividers to solve missing layout hierarchy
- prefer semantic grouping first, then use the divider as support
- use labels sparingly and only when the split needs a hint
