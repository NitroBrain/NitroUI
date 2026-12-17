# Carousel

Carousel presents a sequence of media or cards in a sliding viewport.

It is useful for compact story-like content, image sets, or a narrow area where only one item can be seen at a time.

## Import

```tsx
import { Carousel } from "@nitrobrain/ui";
```

## Use when

- multiple items need to share one compact space
- the content is best explored sequentially
- the interface benefits from a focused slide area

## Avoid when

- users must compare items side by side
- every item is important enough to deserve a full view
- the content is primarily text and could be shown more clearly in a list or grid

## API overview

- `items`: array of slide content
- `autoSlide`: optional automatic progression
- `autoSlideInterval`: slide timing when auto slide is enabled
- `fullWidth`: stretch the carousel to its container instead of the default narrow width

## Behavior

- the active slide changes within the same surface
- the component supports manual control and can optionally auto-advance
- slides should be self-contained so each one reads clearly on its own

## Accessibility

- ensure every slide has meaningful text or alt text
- do not hide critical information behind auto-rotating content only
- keep navigation cues obvious if the carousel advances automatically

## Styling notes

- use it sparingly so it stays useful rather than decorative
- keep each slide visually consistent with the others
- avoid overly dense content inside a slide

## Example

### Simple carousel

```tsx
<Carousel items={[<div key="1">Slide one</div>, <div key="2">Slide two</div>]} />
```

### Full width

```tsx
<Carousel fullWidth items={[<div key="1">Slide one</div>, <div key="2">Slide two</div>]} />
```

### Auto-rotating slides

```tsx
<Carousel
  autoSlide
  autoSlideInterval={5000}
  items={[<div key="1">Overview</div>, <div key="2">Details</div>]}
/>
```

## Notes

- keep each slide self-contained
- provide labels or controls that make navigation obvious
- do not use carousel for critical content that must be seen all at once
- prefer text-rich alternatives when the content must be scanned quickly
