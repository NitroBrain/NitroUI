# Speed Dial

Speed Dial exposes a compact cluster of quick actions from one trigger.

It works well for secondary actions that should stay close at hand without taking permanent space on the screen.

## Import

```tsx
import { SpeedDial } from "@nitrobrain/ui";
```

## Use when

- one trigger should reveal several related actions
- the interface needs a compact action launcher
- the actions are secondary but frequently used

## Avoid when

- the actions are important enough to deserve visible buttons
- the user should not need motion to discover the options
- the actions are unrelated and should not be grouped together

## API overview

- `actions`: list of quick actions
- `variant`: visual treatment of the trigger
- `direction`: expansion direction such as up, down, left, or right

## Behavior

- the main trigger toggles the action cluster
- action items animate into place
- the dial should remain compact when closed

## Accessibility

- label the main trigger clearly
- keep action labels short and unambiguous
- make sure the actions are still understandable when the dial is closed

## Styling notes

- keep the open state visually tidy
- use it only for a small number of actions
- do not overload the cluster with too many choices

## Example

### Quick actions

```tsx
<SpeedDial actions={[{ label: "Create" }, { label: "Upload" }]} />
```

### Directional dial

```tsx
<SpeedDial
	direction="up"
	actions={[{ label: "Edit" }, { label: "Delete" }]}
/>
```

## Notes

- keep actions clearly labeled
- avoid hiding critical actions behind motion only
- maintain a consistent open and close affordance
- use it for fast secondary actions, not primary workflow steps