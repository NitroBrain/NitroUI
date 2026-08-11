# Status Dot

Status Dot is a tiny visual indicator for presence, health, or activity state.

It provides a compact way to signal whether something is available, active, or in a special state.

## Import

```tsx
import { StatusDot } from "@nitrobrain/ui";
```

## Use when

- a small state marker is enough
- online/offline or success/warning status should be easy to scan
- you want a lightweight visual cue next to text

## Avoid when

- the state needs a more explicit label or larger badge
- the status is critical and should be impossible to miss
- the dot would be the only way to understand the message

## API overview

- `variant`: online, offline, away, or busy style
- `label`: optional readable text next to the dot

## Behavior

- the indicator remains small and unobtrusive
- the label can appear beside the dot when extra clarity is needed
- the color gives a quick state cue while the label provides meaning

## Accessibility

- do not use the dot alone when the meaning matters
- pair it with text for anything that needs to be understood at a glance
- avoid relying on color alone for important status

## Styling notes

- keep the dot subtle so it does not compete with the main content
- use the same status language across the app
- keep spacing between the dot and label tight and readable

## Example

### Labeled status

```tsx
<StatusDot variant="online" label="Online" />
```

### Compact indicator

```tsx
<StatusDot variant="away" />
```

## Notes

- pair color with a label when clarity matters
- do not use color alone if the state is important
- keep the size subtle so it does not compete with content
- use it as a small cue, not the full message
