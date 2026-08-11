# Pagination

Pagination divides long result sets into manageable pages.

It is the best choice when users need direct control over the current page and a stable sense of where they are in a large result set.

## Import

```tsx
import { Pagination } from "@nitrobrain/ui";
```

## Use when

- there are many items to browse
- you need direct control over page changes
- the list is better as chunks than as infinite scroll

## Avoid when

- the user is expected to browse continuously without page boundaries
- the data set is small enough to fit comfortably on one screen
- page navigation would interrupt a more fluid search experience

## API overview

- `currentPage`: the active page index
- `totalPages`: total page count
- `onPageChange`: handler for page selection

## Behavior

- the current page is visually highlighted
- prev and next controls are disabled at the boundaries
- the control remains compact even with multiple pages

## Accessibility

- make sure the active page is obvious without relying only on color
- keep the labels clear for screen readers and keyboard users
- avoid removing the current location context from surrounding content

## Styling notes

- keep the pagination aligned with the content it controls
- use simple page chips or buttons that scan quickly
- pair it with a visible result count when possible

## Example

### Basic pagination

```tsx
<Pagination currentPage={2} totalPages={8} />
```

### Controlled page selection

```tsx
<Pagination currentPage={page} totalPages={12} onPageChange={(nextPage) => setPage(nextPage)} />
```

## Notes

- show the current page clearly
- keep controls keyboard accessible
- pair it with a visible result count when possible
- use it when page boundaries are meaningful to the workflow
