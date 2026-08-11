# Timeline

Timeline presents a chronological list of events or milestones.

## Import

```tsx
import { Timeline } from "@nitrobrain/ui";
```

## Use when

- order matters
- you want to show a sequence of events or states
- history or activity needs a visual path

## Notes

- keep event text short and scannable
- show time or date context when relevant
- use consistent spacing between entries

## Example

```tsx
<Timeline
  items={[
    { title: "Created", description: "Project initialized" },
    { title: "Published", description: "Ready for npm" },
  ]}
/>
```
