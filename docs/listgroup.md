# List Group

List Group displays a set of related items, often selectable or navigable.

It is a straightforward pattern for settings menus, navigation lists, and grouped item selection.

## Import

```tsx
import { ListGroup } from "@nitrobrain/ui";
```

## Use when

- items belong together in one structured list
- the group should support selection or grouped actions
- consistent item spacing matters more than custom layout

## Avoid when

- the items need table-like comparison
- the list is only decorative or static with no meaning
- the group needs multiple interactive controls in each row

## API overview

- `items`: list entries with labels and optional descriptions
- `activeId`: current selected item
- `onSelect`: selection handler

## Behavior

- selected rows are visually emphasized
- descriptions can be shown to provide more context
- the list works well in menus, settings pages, and sidebars

## Accessibility

- make each label clear and actionable
- ensure the selected state is obvious without relying on color alone
- keep each row’s purpose unambiguous

## Styling notes

- keep the row spacing consistent across the list
- use a subtle hover state to show interactivity
- avoid mixing unrelated item types in one group

## Example

### Settings list

```tsx
<ListGroup items={[{ label: "General" }, { label: "Billing" }, { label: "Security" }]} />
```

### Selectable menu

```tsx
<ListGroup
  activeId="billing"
  onSelect={(id) => setActive(id)}
  items={[
    { id: "general", label: "General" },
    { id: "billing", label: "Billing", description: "Invoices and payment methods" },
  ]}
/>
```

## Notes

- make each item label clear and actionable
- show selection state consistently
- avoid mixing unrelated item types in one group
- keep the list short enough to read quickly
