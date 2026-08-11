# Progress Bar

Progress Bar shows completion for a task, upload, or step sequence.

It is the right choice when the user needs a simple visual sense of completion without another full status component.

## Import

```tsx
import { ProgressBar } from "@nitrobrain/ui";
```

## Use when

- you need a simple percentage indicator
- a background task should feel transparent
- users need feedback on progress over time

## Avoid when

- the task is not measurable or has no clear completion state
- the change should be described in words instead of percentages
- the progress is too coarse to be meaningful

## API overview

- `value`: current progress value
- `max`: completion ceiling
- `showLabel`: toggle the visible percentage text
- `variant`: progress color treatment

## Behavior

- the bar clamps the value to the available range
- the label can show the current percentage when enabled
- the control is intentionally lightweight and readable at a glance

## Accessibility

- provide text context if the meaning of the bar is not obvious
- do not use progress without a label when the state matters
- keep the percentage readable when shown

## Styling notes

- use success for positive forward motion when appropriate
- keep the track and fill contrast clear
- pair it with the related task or label

## Example

### Basic progress

```tsx
<ProgressBar value={72} />
```

### Silent progress

```tsx
<ProgressBar value={2} max={5} showLabel={false} />
```

## Notes

- keep labels close to the bar when context matters
- avoid fake precision if the value is approximate
- use accessible text for important progress states
- pair it with the task it describes
