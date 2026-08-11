# Tabs

Tabs switch between related views within the same context.

## Import

```tsx
import { Tabs } from "@nitrobrain/ui";
```

## Use when

- multiple related panels live in one region
- the user should switch without leaving the page
- the content categories are close enough to share a container

## Notes

- keep labels short
- use clear active-state styling
- do not use tabs when the sections are unrelated

## Example

```tsx
<Tabs items={[{ label: "Overview" }, { label: "API" }, { label: "Examples" }]} />
```
