# Switch

Switch represents a controlled on/off state for settings, preferences, and lightweight binary choices.

It is implemented as a button with `role="switch"`, so it stays accessible while avoiding the visual weight of a checkbox in toggle-style UIs.

## Import

```tsx
import { Switch } from "@nitrobrain/ui";
```

## Use when

- the choice is boolean and only has two states
- the result should feel like a quick preference change
- you want a compact toggle control inside a settings row, panel, or table cell

## Avoid when

- the user needs to choose from more than two values
- the interaction is part of a classic form where a checkbox is clearer
- the state change is destructive or requires a confirmation step

## API overview

- `checked`: required boolean state value
- `onChange`: required callback that receives the next boolean value
- `size`: `sm`, `md`, or `lg`
- `variant`: standard Nitro UI color variants such as `primary`, `success`, `warning`, or `danger`
- `label`: optional text label rendered next to the control
- `disabled`: disables pointer interaction and changes the visual emphasis
- `id`: optional DOM id for integrations that need it

## Behavior

- the component is controlled, so the parent owns the state
- clicking the switch toggles the value by calling `onChange(!checked)`
- clicking the label also toggles the switch when a label is present
- the switch exposes `aria-checked` and `role="switch"` for assistive technology
- the knob position reflects the `checked` state

## Accessibility

- provide a clear label whenever the purpose of the toggle is not obvious
- use `disabled` if the control is unavailable instead of blocking clicks in custom code
- keep the label descriptive, such as "Enable notifications" rather than "Notifications"
- make sure the surrounding text explains what the switch actually changes

## Styling notes

- `variant` changes the active track color
- `size` adjusts both the track and knob dimensions
- the inactive state uses a neutral border and white background
- the active state keeps the knob visible with a subtle shadow and translate animation

## Notes

- keep the label explicit about the state being changed
- reflect the current value clearly
- avoid using switch for multi-option choices
- prefer short labels that read well in a settings list

## Examples

### Basic controlled switch

```tsx
import { useState } from "react";
import { Switch } from "@nitrobrain/ui";

function EmailNotificationsSetting() {
	const [enabled, setEnabled] = useState(false);

	return (
		<Switch
			checked={enabled}
			onChange={setEnabled}
			label="Email notifications"
		/>
	);
}
```

### Variant and size usage

```tsx
<Switch
	checked={true}
	onChange={() => undefined}
	size="lg"
	variant="success"
	label="Automatic backups"
/>
```

### Disabled state

```tsx
<Switch
	checked={false}
	onChange={() => undefined}
	disabled
	label="Beta features"
/>
```

## Implementation summary

- render it as a button-based switch for consistent keyboard and pointer interaction
- keep it controlled from the parent component state
- pair the visual state with clear copy so the user always understands the outcome