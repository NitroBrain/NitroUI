# Navbar

Navbar is the top-level navigation shell for the application.

It combines branding, navigation, search, and utility actions into one consistent header pattern.

## Import

```tsx
import { Navbar } from "@nitrobrain/ui";
```

## Use when

- users need a persistent top navigation area
- branding, search, and account actions should live together
- the app has enough surface area to justify a header shell

## Avoid when

- the page only needs a single action or two
- the navigation is already handled by a sidebar or bottom bar
- the header would become crowded with unrelated controls

## API overview

- `items`: navigation items with label and destination
- `activeItemId`: current item state
- `search`: enables the search affordance
- `searchValue` and `onSearchChange`: controlled search input
- `logo`, `logoHref`, `onLogoClick`, `startSlot`, `endSlot`, and `userMenu`: header content slots
- `logoHref` makes the logo a link (typically back to the home page)
- `surface`, `rounded`, and `variant`: visual treatment

## Behavior

- the active item is highlighted
- responsive layouts can collapse the menu on smaller screens
- slots make it easy to place search, actions, and account controls

## Accessibility

- keep nav labels concise and descriptive
- ensure the current section is clear
- the search field should have an obvious placeholder or label when enabled

## Styling notes

- keep the header light enough to avoid competing with the page content
- use glass or muted surfaces when the page already has a lot of visual texture
- keep action groups aligned and balanced

## Example

### Basic navbar

```tsx
<Navbar
  items={[
    { label: "Components", href: "#components" },
    { label: "Docs", href: "#docs" },
  ]}
/>
```

### Search-enabled navbar

```tsx
<Navbar search searchValue={query} onSearchChange={setQuery} items={navItems} />
```

## Notes

- keep the nav links concise
- avoid overcrowding the right side with actions
- preserve clear active state styling
- use the navbar as a stable frame, not as a place for everything
