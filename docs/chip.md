# Chip

Chip is a compact token for tags, filters, or small categorical labels.

It is especially useful when a user needs a small, removable label in a tight horizontal space.

## Import

```tsx
import { Chip } from "@nitrobrain/ui";
```

## Use when

- you need a small label with light emphasis
- users should scan or remove a category quickly
- the content should remain more compact than a button

## Avoid when

- the label needs to look like an action button
- the text is long enough to need more breathing room
- the token is only decorative and not actually meaningful

## API overview

- `variant`: chip color treatment
- `onRemove`: optional remove handler
- `label`: visible chip text

## Behavior

- chips are inline and compact
- removable chips should clearly communicate the dismiss action
- the chip stays visually light compared with buttons or alerts

## Accessibility

- keep the label short and descriptive
- if the chip can be removed, make the remove control readable by assistive technology
- do not make the chip the only place where critical information appears

## Styling notes

- use filled chips for stronger emphasis
- use outlined chips when the UI should stay softer
- keep the chip cluster tidy when several are shown together

## Example

### Static chip

```tsx
<Chip variant="primary">Design system</Chip>
```

### Removable chip

```tsx
<Chip label="React" variant="filled" onRemove={() => removeTag("React")} />
```

## Notes

- keep chip text short
- maintain readable contrast in all variants
- avoid using chips as full navigation controls
- avoid overusing chips where badges or plain text would be clearer
