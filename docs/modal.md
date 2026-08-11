# Modal

Modal captures attention for focused tasks, confirmations, or high-priority content.

It is the right choice when the user needs to stop, decide, or complete a concentrated task before returning to the page.

## Import

```tsx
import { Modal } from "@nitrobrain/ui";
```

## Use when

- the user must make a decision before continuing
- the task needs focused interaction
- the content should temporarily block the rest of the app

## Avoid when

- the message can fit in a banner or alert
- the interaction should not interrupt the rest of the page
- the content would be more usable as a drawer or inline section

## API overview

- `isOpen`: controls whether the modal is visible
- `onClose`: close handler
- `title`: header text
- `children`: modal body content
- `footer`: optional action area
- `size`: spacing and width preset

## Behavior

- the backdrop separates the modal from the page beneath it
- the dialog is centered and focuses the user on one task
- the footer can hold primary and secondary actions

## Accessibility

- make the title specific and useful
- ensure the dismiss action is obvious
- keep the body copy short enough to scan without scrolling when possible

## Styling notes

- keep confirmation modals small and direct
- use larger modals when the user needs to complete a longer form
- avoid excessive content inside the dialog body

## Example

### Confirmation modal

```tsx
<Modal isOpen={true} onClose={() => setOpen(false)} title="Delete item">
  This action cannot be undone.
</Modal>
```

### Modal with footer actions

```tsx
<Modal
  isOpen
  onClose={() => setOpen(false)}
  title="Publish changes"
  footer={<Button>Publish</Button>}
>
  Review the final version before publishing.
</Modal>
```

## Notes

- keep modal content short and purposeful
- make the primary and dismiss actions obvious
- do not use modal for simple inline information
- reserve it for interruptions that are truly necessary
