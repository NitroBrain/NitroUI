# Card

Card is a structured content container for summaries, previews, and grouped actions.

It is a flexible surface for content that needs a clear boundary without becoming a full page section.

## Import

```tsx
import { Card } from "@nitrobrain/ui";
```

## Use when

- content needs a clear visual boundary
- you are presenting a summary block or preview
- related controls should sit together in a surface

## Avoid when

- the layout needs a plain content block with no frame
- the content is already inside another prominent container
- the card would hide too much information behind a small surface

## API overview

- `title`: card heading
- `description`: short supporting copy
- `eyebrow`: small monospace caption above the title
- `icon`: icon shown in a raised tile in the top corner
- `variant`: default, glass, gradient, minimal, or outlined
- `size`: compact, medium, or large padding and width presets
- `orientation`: vertical or horizontal layout
- `imageUrl`, `buttonLabel`, `onButtonClick`: optional media and action support

## Behavior

- the card can stack content vertically or position media beside content
- image support is optional and can be omitted without changing the layout structure
- the action button sits in a footer row with an arrow affordance
- `buttonLabel` defaults to "Learn More"; pass an empty string to show only the arrow

## Accessibility

- keep the title concise and specific
- make the description readable on its own
- do not rely on the card surface alone to imply interactivity if the contents are not clickable

## Styling notes

- use default for general surfaces
- use glass for layered or frosted layouts
- use outlined for a quieter surface
- use gradient only when the card itself carries a strong emphasis

## Example

### Summary card

```tsx
<Card title="Usage" description="Production-ready defaults for the button component." />
```

### Media card

```tsx
<Card
  title="New release"
  description="Version 1.0 is ready for production use."
  imageUrl="/release.png"
  buttonLabel="Read more"
/>
```

## Notes

- keep content hierarchy obvious
- avoid overstuffing a card with unrelated actions
- use consistent padding across the same grid
- keep each card focused on one idea
