# Accordion

Accordion is a disclosure component for stacking collapsible sections in constrained vertical space.

It is best for FAQs, settings groups, and content that should stay compact until the user asks for more detail.

## Import

```tsx
import { Accordion } from "@nitrobrain/ui";
```

## Use when

- you need FAQ groups
- you want progressive disclosure for settings or help content
- multiple related sections should stay compact

## Avoid when

- the content must be visible all at once
- only one short piece of information is needed
- the interaction is part of a linear form flow

## API overview

- `items`: array of sections with `id`, `header`, and `content`
- `variant`: visual style token such as `primary`, `secondary`, or `success`
- `allowMultiple`: lets more than one section stay open
- `defaultOpenIds`: initial open section ids

## Behavior

- sections expand and collapse in place
- the component keeps the layout compact even with many items
- the open state can be limited to one section or allow multiple sections

## Accessibility

- headers should read like actionable labels
- use concise titles so keyboard and screen reader navigation stays clear
- do not hide essential content behind collapsed panels unless there is a clear default open state

## Styling notes

- use the default variant for general content
- use stronger variants only when the accordion itself carries meaning, such as warnings or highlighted steps
- keep spacing between panels consistent with the rest of the layout

## Example

### Basic accordion

```tsx
<Accordion
  items={[
    { id: "one", header: "Shipping", content: "Orders ship in 1-2 business days." },
    { id: "two", header: "Returns", content: "Returns are accepted within 30 days." },
  ]}
/>
```

### Multiple open sections

```tsx
<Accordion
  allowMultiple
  defaultOpenIds={["shipping"]}
  items={[
    { id: "shipping", header: "Shipping", content: "Standard and express shipping are available." },
    { id: "billing", header: "Billing", content: "Invoices are available from the billing tab." },
  ]}
/>
```

## Notes

- keep headers short and descriptive
- use `allowMultiple` only when sections are independent
- default open sections should be limited to the most important content
- keep each panel focused on one subject
- avoid long nested content blocks inside a single panel
