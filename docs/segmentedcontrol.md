# Segmented Control

Segmented Control lets users switch between a small set of related views or filters.

It is useful for quick mode switches where the options are closely related and the selected state should remain visible.

## Import

```tsx
import { SegmentedControl } from "@nitrobrain/ui";
```

## Use when

- the options are mutually exclusive
- the choices are short and closely related
- the control should feel like a compact mode switch

## Avoid when

- the option list is long or complex
- the choices are better represented as a dropdown
- the control needs to behave like freeform text input

## API overview

- `options`: short set of selectable labels
- `value`: current active option
- `onChange`: selection handler

## Behavior

- the active segment stays visibly selected
- the control works well for day/week/month style mode changes
- the layout remains compact even when used in headers or toolbars

## Accessibility

- keep labels concise and understandable on their own
- ensure the active state remains visible beyond color alone
- do not use it when the choices need a longer explanation

## Styling notes

- keep the segments evenly sized when possible
- use it near the content it filters or controls
- avoid too many options so it stays readable

## Example

### Time range switch

```tsx
<SegmentedControl options={["Day", "Week", "Month"]} value="Week" />
```

### Content mode switch

```tsx
<SegmentedControl options={["List", "Grid"]} value="Grid" />
```

## Notes

- keep option labels short
- do not overload it with too many choices
- make the active segment visually obvious
- use it for small mutually exclusive choices only
