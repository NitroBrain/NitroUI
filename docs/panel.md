# Panel

Panel is a flexible section container for grouping related content and actions.

It works as a calm structural wrapper for dashboards, settings areas, and inline content clusters.

## Import

```tsx
import { Panel } from "@nitrobrain/ui";
```

## Use when

- you need a reusable section wrapper
- the content belongs together but is not a full card
- you want a simple surface with optional header actions

## Avoid when

- the content should be completely frameless
- the container would duplicate a more specific component like Card
- the page needs a strong callout instead of a neutral section

## API overview

- `title`: section heading
- `description`: short explanatory copy
- `actions`: optional action nodes in the header
- `children`: panel content

## Behavior

- the title and description sit in the header area
- actions are aligned with the header rather than inside the body
- the body content is grouped in a consistent surface

## Accessibility

- keep the title meaningful and specific
- use action labels that explain the next step
- do not overload the header with too many controls

## Styling notes

- use panel for neutral page sections
- keep the spacing coherent across all panels on the page
- avoid using it as a generic wrapper for everything

## Example

### Status panel

```tsx
<Panel title="System status" description="Current runtime and deployment information." />
```

### Panel with actions

```tsx
<Panel title="Settings" description="Manage preferences" actions={<Button>Save</Button>}>
  <div>Panel content</div>
</Panel>
```

## Notes

- keep the heading clear
- use panel actions sparingly
- align spacing with the rest of the page structure
- treat it as a section wrapper, not a feature dashboard
