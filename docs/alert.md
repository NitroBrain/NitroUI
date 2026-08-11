# Alert

Alert communicates status, warning, success, or error information inline.

It is a high-visibility message surface meant to help users react to a system state, validation issue, or important notice.

## Import

```tsx
import { Alert } from "@nitrobrain/ui";
```

## Use when

- feedback needs to stay visible inside the page flow
- you need to call attention to a system state or action
- the message should be actionable, not decorative

## Avoid when

- the message is purely informational and low priority
- the content belongs in a toast or notification center instead
- the layout needs a silent helper message rather than a visible status block

## API overview

- `variant`: semantic tone such as `success`, `warning`, `danger`, `info`, or `neutral`
- `styleType`: filled or outlined treatment
- `title`: optional heading used to anchor the message
- `children`: supporting body copy or additional explanation
- `size`: spacing and typography scale

## Behavior

- the title is visually prominent when present
- the body copy should remain short and actionable
- alert variants use color to reinforce the severity or intent of the message

## Accessibility

- do not rely on color alone to convey severity
- keep the title specific so screen readers can identify the message quickly
- use a plain sentence structure that reads well when announced aloud

## Styling notes

- use success for positive completion states
- use warning for issues that need attention soon
- use danger for errors, destructive actions, or blockers

## Example

### Basic alert

```tsx
<Alert variant="success" title="Saved">
  Your changes were saved successfully.
</Alert>
```

### Outlined warning

```tsx
<Alert variant="warning" styleType="outlined" title="Storage almost full">
  Delete unused files to keep uploads working.
</Alert>
```

## Notes

- keep copy concise
- pair the visual variant with the message severity
- use outlined alerts when the layout needs a lighter touch
- keep alerts close to the action they describe
- avoid stacking too many alerts on one screen
