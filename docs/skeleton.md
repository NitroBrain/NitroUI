# Skeleton

Skeleton is a loading placeholder that preserves layout while content is fetched.

It gives the user a calm, stable loading state and reduces layout shift while data is arriving.

## Import

```tsx
import { Skeleton } from "@nitrobrain/ui";
```

## Use when

- content is loading asynchronously
- you want to reduce layout shift
- the page needs a more polished loading state

## Avoid when

- the loading state is so brief that a placeholder would flash unnecessarily
- a simple spinner or text note is enough
- the shape of the final content is unknown

## API overview

- `variant`: line, circle, or block style
- `width` and `height`: size controls
- `className`: layout customization

## Behavior

- the placeholder keeps the same approximate space as the final content
- the shimmer or pulse effect stays subtle
- different shapes can represent text, avatars, or larger content blocks

## Accessibility

- do not use the skeleton as the only feedback for a long-running task
- pair it with loading text when helpful
- remove it promptly once real content is ready

## Styling notes

- match the final layout shape closely
- keep the shimmer or pulse subtle
- use a consistent skeleton language across the app

## Example

### Text placeholder

```tsx
<Skeleton className="h-4 w-32" />
```

### Avatar placeholder

```tsx
<Skeleton variant="circle" width="48px" height="48px" />
```

## Notes

- match the final layout shape closely
- keep the shimmer or pulse subtle
- remove skeletons as soon as real data is ready
- use them to preserve layout, not to mask bad loading performance
