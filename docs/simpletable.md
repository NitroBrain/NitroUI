# Simple Table

Simple Table renders structured data in a compact grid.

It is ideal for clean comparisons when the user needs rows and columns but not a full data-grid experience.

## Import

```tsx
import { SimpleTable } from "@nitrobrain/ui";
```

## Use when

- data is best compared in rows and columns
- you need a lightweight table without advanced interactions
- scanability matters more than dense configuration

## Avoid when

- the table needs sorting, filtering, or other advanced controls
- the content would be easier to read as cards or key/value pairs
- the layout becomes crowded on small screens

## API overview

- `headers`: column labels
- `rows`: two-dimensional row data

## Behavior

- the table keeps the layout compact and easy to scan
- horizontal scrolling can be used when the available space is narrow
- the structure stays simple so the data remains the focus

## Accessibility

- use clear headers that describe each column
- keep row content concise and legible
- ensure the data reads sensibly in a linear order

## Styling notes

- keep headers short and consistent
- avoid cramming too much content into one cell
- maintain a readable hierarchy between header and body

## Example

### Simple table

```tsx
<SimpleTable
  headers={["Name", "Status"]}
  rows={[
    ["Button", "Ready"],
    ["Card", "Ready"],
  ]}
/>
```

### Summary table

```tsx
<SimpleTable
  headers={["Component", "Usage"]}
  rows={[
    ["Alert", "Warnings"],
    ["Badge", "Counts"],
  ]}
/>
```

## Notes

- keep headers short and consistent
- avoid cramming too much content into one cell
- maintain a readable hierarchy between header and body
- use the table only when side-by-side comparison is the goal
