# Button

Button is the core action trigger for forms, panels, and workflows.

It should clearly communicate what happens when it is clicked and remain the most legible interaction on the surface.

## Import

```tsx
import { Button } from "@nitrobrain/ui";
```

## Use when

- the user should trigger an action
- you need a primary, secondary, or utility control
- the interaction has a clear outcome

## Avoid when

- the action is destructive and should be separated from normal controls
- the interaction is only a link to another page
- the control needs to behave like a toggle rather than a one-time action

## API overview

- `variant`: semantic color treatment such as `primary`, `secondary`, `success`, `warning`, `help`, `danger`, or `text`
- `appearance`: filled or outlined treatment
- `size`: small, medium, or large
- `loading`: shows a spinner and disables the control while work is in progress
- `fullWidth`: stretches the button to the available width

## Behavior

- loading state prevents duplicate actions
- disabled state suppresses pointer interaction and lowers emphasis
- the button keeps a strong focus ring for keyboard users

## Accessibility

- use a verb-first label such as "Save changes" or "Create project"
- make the label meaningful on its own, without nearby context
- avoid icon-only buttons unless there is an accessible label elsewhere

## Styling notes

- reserve the strongest visual style for the primary action
- use outlined or text styles for secondary actions
- keep button groups visually consistent in size and spacing

## Example

### Primary action

```tsx
<Button variant="primary">Save changes</Button>
```

### Loading state

```tsx
<Button loading appearance="outlined">
  Saving...
</Button>
```

## Notes

- keep labels action-oriented
- use loading state while work is in progress
- reserve the strongest visual style for the main action
- keep the control short and easy to scan
