# Number Ticker

Number Ticker animates numeric values for metrics and summaries.

It is useful when a number should feel more alive without changing the rest of the layout.

## Import

```tsx
import { NumberTicker } from "@nitrobrain/ui";
```

## Use when

- a metric should feel dynamic without changing layout
- you want emphasis on a count, total, or conversion value
- the value is part of a dashboard-style summary

## Avoid when

- the number is critical and should not animate
- the motion would distract from the surrounding content
- the value changes so quickly that animation would become noisy

## API overview

- `value`: number to display
- `label`: optional descriptive text
- `prefix` and `suffix`: formatting helpers

## Behavior

- numbers animate in place rather than shifting the layout
- formatting stays readable for large values
- the label can be used to explain the metric immediately

## Accessibility

- keep the label descriptive if the number is not self-explanatory
- do not rely on the animation to communicate the meaning of the metric
- use plain numeric formatting so the result can be read easily

## Styling notes

- pair it with a clear label in dashboards
- keep the typography consistent with nearby statistics
- avoid excessive motion in dense analytics views

## Example

### Metric display

```tsx
<NumberTicker value={1280} />
```

### Labeled stat

```tsx
<NumberTicker value={95} label="Success rate" suffix="%" />
```

## Notes

- keep animation subtle
- do not rely on motion to communicate critical information
- format large numbers clearly
- pair the number with a strong label whenever possible
