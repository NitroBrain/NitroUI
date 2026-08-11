# Stepper

Stepper shows progress through a multi-step process.

It helps users understand where they are in a sequence and what remains before completion.

## Import

```tsx
import { Stepper } from "@nitrobrain/ui";
```

## Use when

- users need to understand where they are in a sequence
- the workflow has a known number of steps
- progress should be visible across the page or dialog

## Avoid when

- the workflow is not linear
- the number of stages is highly dynamic
- the progression should be hidden because the details are not useful to the user

## API overview

- `items`: ordered step definitions
- `activeStep`: current step index

## Behavior

- completed steps remain visually distinct
- the active step is emphasized
- connecting lines communicate sequence and progress

## Accessibility

- keep labels short and specific
- make the current step obvious without relying only on color
- ensure the step order matches the actual workflow

## Styling notes

- use it near the content it tracks
- keep the labels concise enough to scan quickly
- avoid excessive text in each step label

## Example

### Multi-step process

```tsx
<Stepper
  items={[
    { id: "1", label: "Personal Info" },
    { id: "2", label: "Address" },
    { id: "3", label: "Confirmation" },
  ]}
  activeStep={1}
/>
```

### Simple step labels

```tsx
<Stepper
  items={[
    { id: "1", label: "Profile" },
    { id: "2", label: "Billing" },
    { id: "3", label: "Review" },
  ]}
  activeStep={2}
/>
```

## Notes

- keep step labels concise
- show completed and active states clearly
- do not overcomplicate the flow with too many branches
- use it when the sequence itself helps the user understand the task
