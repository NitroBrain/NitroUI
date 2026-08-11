# Empty State

Empty State explains why a list, page, or panel has no content yet.

It gives the user context and a next step so the screen still feels intentional when there is no data.

## Import

```tsx
import { EmptyState } from "@nitrobrain/ui";
```

## Use when

- there is no data to show
- the screen needs guidance on the next action
- a placeholder should feel intentional instead of broken

## Avoid when

- the content is temporarily hidden by loading state only
- a lightweight inline helper is enough
- the page already has another prominent callout with the same message

## API overview

- `title`: short statement of the empty condition
- `description`: explanation or suggested next step
- `icon`: optional visual cue
- `action`: optional button or link

## Behavior

- the content is centered and easy to scan
- the icon sits above the copy when provided
- the action is presented as the next obvious step

## Accessibility

- explain the absence clearly in plain language
- keep the action label specific and useful
- do not leave the user without a path forward when an action is possible

## Styling notes

- keep visuals simple and reassuring
- avoid making the empty state look like an error unless it really is one
- use a friendly tone when the content is optional or user-generated

## Example

### Basic empty state

```tsx
<EmptyState title="No items found" description="Create your first item to get started." />
```

### Empty state with action

```tsx
<EmptyState
  title="No results"
  description="Try a different filter or clear the current search."
  action={<Button>Clear filters</Button>}
/>
```

## Notes

- explain the absence clearly
- offer one useful next step when possible
- keep visuals simple and reassuring
- make the state feel intentional rather than broken
