# Badge

Badge is a compact indicator for counts, states, or labels.

It is useful when you want a small amount of semantic emphasis without turning the content into a button or chip.

## Import

```tsx
import { Badge } from "@nitrobrain/ui";
```

## Use when

- a short piece of metadata needs to stand out
- status should remain small and readable
- you want lightweight emphasis without a full chip or button

## Avoid when

- the text needs interaction
- the label is long enough to need more breathing room
- the information belongs in a larger callout or alert

## API overview

- `variant`: neutral, primary, success, warning, danger, or info
- `size`: small or medium
- `rounded`: true for pill-like badges, false for a compact rectangle

## Behavior

- the badge stays inline with surrounding text or controls
- the visual tone is intentionally subtle compared with buttons or alerts
- the shape can be softened or made more compact depending on context

## Accessibility

- do not use badges as the only source of important state
- if the badge conveys an important status, pair it with a label or nearby text
- keep the contrast readable in all variants

## Styling notes

- use neutral for metadata and counts
- use semantic colors for state changes or system meaning
- use a small badge when the surrounding layout is tight

## Example

### Status badge

```tsx
<Badge variant="success">Live</Badge>
```

### Count badge

```tsx
<Badge variant="neutral" size="sm">
  12
</Badge>
```

## Notes

- keep badge text short
- choose semantic colors by meaning
- avoid overloading a row with many badges
- keep badge copy to one or two words
