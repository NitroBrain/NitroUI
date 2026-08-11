# Tooltip

Tooltip shows short contextual help on hover or focus.

## Import

```tsx
import { Tooltip } from "@nitrobrain/ui";
```

## Use when

- a brief explanation is enough
- the interface needs extra context without taking space
- the label or icon is not fully self-explanatory

## Notes

- keep the text short
- make it available on keyboard focus as well as hover
- do not place essential instructions only inside a tooltip

## Example

```tsx
<Tooltip content="Open settings">
  <button type="button">Settings</button>
</Tooltip>
```
