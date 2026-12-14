# Key Value List

Key Value List presents read-only pairs of labels and values.

It is useful for metadata blocks, product details, and compact summary views where a form would be too heavy.

## Import

```tsx
import { KeyValueList } from "@nitrobrain/ui";
```

## Use when

- you need to display metadata or settings
- the layout is informational rather than editable
- values should be easy to scan vertically

## Avoid when

- the user needs to edit the values inline
- the information is better represented as a table
- the list is too long to remain readable without grouping

## API overview

- `items`: list of key/value pairs
- values can be plain text or richer React nodes

## Behavior

- keys and values are visually aligned in a simple two-column layout
- long values wrap inside their column instead of overflowing the surface
- row spacing keeps the data scannable
- the component works best for short, stable pieces of information

## Accessibility

- keep key names short and explicit
- ensure the value content can be understood without the surrounding UI
- avoid using the component as a replacement for editable forms

## Styling notes

- keep typography subtle and predictable
- use it as a utility surface rather than a hero element
- maintain consistent spacing in related summary areas

## Example

### Simple metadata list

```tsx
<KeyValueList
  items={[
    { key: "Version", value: "1.0.0" },
    { key: "Status", value: "Stable" },
  ]}
/>
```

### Rich value

```tsx
<KeyValueList
  items={[
    { key: "Owner", value: <span>Design Systems</span> },
    { key: "Release", value: <strong>v1.0</strong> },
  ]}
/>
```

## Notes

- keep keys short and clear
- align value formatting consistently
- avoid using it for editable form content
- keep the list short enough to scan quickly
