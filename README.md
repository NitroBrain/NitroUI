# Nitro UI

### Build beautiful interfaces. Ship faster.

A modern React component library built with TypeScript and Tailwind CSS.

[![npm version](https://img.shields.io/npm/v/@nitrobrain/ui)](https://www.npmjs.com/package/@nitrobrain/ui)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

<img width="1855" height="982" alt="image" src="https://github.com/user-attachments/assets/9e065a56-6488-4bec-b017-c2605ef44fbc" />


---

## Installation

```bash
npm install @nitrobrain/ui
# or
pnpm add @nitrobrain/ui
# or
yarn add @nitrobrain/ui
```

Requires React 16.8 or newer.

## Styles

Pick one of the two setups.

### Without Tailwind

Import the prebuilt stylesheet once, at the root of your app:

```tsx
import "@nitrobrain/ui/styles.css";
```

It includes a small base reset (box sizing, borders, margins) so components render the same everywhere.

### With Tailwind CSS 3.4

Use the preset so NitroUI compiles into your own Tailwind build, with no duplicate reset and no class conflicts:

```js
// tailwind.config.js
import nitroui from "@nitrobrain/ui/tailwind";

export default {
  presets: [nitroui],
  content: ["./src/**/*.{js,ts,jsx,tsx}", "./node_modules/@nitrobrain/ui/dist/**/*.{js,mjs,cjs}"],
};
```

```css
/* your main CSS file */
@import "@nitrobrain/ui/tailwind.css";

@tailwind base;
@tailwind components;
@tailwind utilities;
```

## Quick Start

```tsx
import { Button, Card, Input } from "@nitrobrain/ui";

export default function App() {
  return (
    <Card
      title="Join the beta"
      description="Get early access to new components."
      buttonLabel="Sign up"
    >
      <Input placeholder="Enter your email" />
    </Card>
  );
}
```

## Themes

Fifteen original themes ship built in:

- **Core:** `dark` (default), `white`, `nitro`
- **Dark:** `brain`, `cyberpunk`, `alien`, `farcry`, `aurora`, `volcano`, `abyss`, `synthwave`, `cosmos`
- **Light:** `sky`, `desert`, `arctic`

Set one with the `data-theme` attribute, the `ThemeToggle` component (`mode="segmented"` or `mode="dropdown"`), or the `useTheme` hook:

```tsx
import { ThemeToggle, useTheme } from "@nitrobrain/ui";

function Header() {
  return <ThemeToggle mode="dropdown" placement="top" />;
}

function DarkModeButton() {
  const { theme, setTheme } = useTheme();
  return <button onClick={() => setTheme(theme === "dark" ? "white" : "dark")}>{theme}</button>;
}
```

To pick a theme without JavaScript, set it on the root element: `<html data-theme="white">`.

The choice is saved to `localStorage` and restored on import. If your CSS loads before JS, add this snippet to `<head>` to avoid an initial paint flash:

```html
<script>
  document.documentElement.dataset.theme = localStorage.getItem("nitro-ui-theme") || "dark";
</script>
```

## Borders & Corners

Components default to Apple-style continuous squircle corners (`corner-shape: squircle` where supported, gracefully falling back to `border-radius`). Configure corner geometry, radius scale, and border width via `data-corners` or CSS custom properties:

```html
<!-- Presets: "apple" (default) | "round" | "sharp" -->
<html data-corners="apple"></html>
```

```css
:root {
  --nb-corner-shape: squircle;
  --nb-radius-xs: 0.375rem;
  --nb-radius-sm: 0.5rem;
  --nb-radius-md: 0.75rem;
  --nb-radius-lg: 1rem;
  --nb-radius-xl: 1.375rem;
  --nb-radius-2xl: 2rem;
  --nb-border-width: 1px;
}
```

## Code highlighting

`CodeSnippet` highlights code with [shiki](https://shiki.style), which is an optional dependency. Install it to get syntax colors; without it, code renders as plain text.

```bash
npm install shiki
```

Shiki loads lazily the first time a `CodeSnippet` renders, so apps that never use it don't pay for it.

## Components

### Layout & Navigation

| Component      | Description                                             |
| -------------- | ------------------------------------------------------- |
| `Navbar`       | Top navigation bar                                      |
| `BottomNavbar` | Mobile bottom navigation                                |
| `Sidebar`      | Collapsible sidebar with sections, submenus, and badges |
| `Breadcrumbs`  | Hierarchical page location trail                        |
| `Tabs`         | Tabbed content panels                                   |
| `Pagination`   | Page navigation controls                                |
| `Footer`       | Site footer with sections, links, and socials           |

### Data Display

| Component      | Description                        |
| -------------- | ---------------------------------- |
| `Card`         | Versatile content container        |
| `InfoCard`     | Metric / stat card                 |
| `PostCard`     | Blog / article preview card        |
| `SimpleTable`  | Lightweight HTML table wrapper     |
| `KeyValueList` | Label–value pair list              |
| `ListGroup`    | Styled list with optional actions  |
| `Timeline`     | Vertical timeline of events        |
| `Avatar`       | User avatar with fallback initials |
| `Badge`        | Small status indicator pill        |
| `Chip`         | Dismissible tag / filter chip      |
| `StatusDot`    | Colored presence indicator dot     |
| `NumberTicker` | Animated number counter            |
| `CodeSnippet`  | Syntax-highlighted code block      |

### Feedback & Overlays

| Component     | Description                      |
| ------------- | -------------------------------- |
| `Alert`       | Inline status messages           |
| `Banner`      | Full-width notification banner   |
| `Modal`       | Dialog overlay                   |
| `Drawer`      | Slide-in panel                   |
| `Tooltip`     | Hover label                      |
| `EmptyState`  | Zero-data placeholder            |
| `NotFound`    | Full-screen 404 route error page |
| `ProgressBar` | Linear progress indicator        |
| `Skeleton`    | Loading placeholder shimmer      |

### Forms & Controls

| Component          | Description                     |
| ------------------ | ------------------------------- |
| `Button`           | Multi-variant action button     |
| `IconButton`       | Icon-only button                |
| `Input`            | Text input with label/error     |
| `Select`           | Dropdown selector               |
| `Switch`           | Toggle switch                   |
| `SegmentedControl` | Mutually exclusive option group |
| `Stepper`          | Multi-step form progress        |

### Interactive

| Component     | Description                                |
| ------------- | ------------------------------------------ |
| `Accordion`   | Expand/collapse content sections           |
| `Carousel`    | Image / content slideshow                  |
| `SpeedDial`   | Floating action menu                       |
| `ThemeToggle` | Multi-theme segmented or dropdown switcher |

### Miscellaneous

| Component | Description                      |
| --------- | -------------------------------- |
| `Divider` | Horizontal or vertical separator |
| `Panel`   | Collapsible content panel        |

## Variants

Most components accept a `variant` prop:

`"primary"` · `"secondary"` · `"success"` · `"info"` · `"warning"` · `"danger"` · `"help"` · `"text"` · `"white"`

## Sidebar Example

```tsx
import { Sidebar } from "@nitrobrain/ui";
import { Home, Settings, Users } from "lucide-react";

const sections = [
  {
    title: "Main",
    items: [
      { id: "home", label: "Home", icon: Home, href: "/" },
      { id: "users", label: "Users", icon: Users, href: "/users", badge: 12 },
    ],
  },
  {
    title: "System",
    items: [{ id: "settings", label: "Settings", icon: Settings, href: "/settings" }],
  },
];

export default function Layout() {
  return (
    <div style={{ display: "flex", height: "100vh" }}>
      <Sidebar
        sections={sections}
        activeItemId="home"
        onItemSelect={(id) => console.log("Navigated to", id)}
        collapsible
      />
      <main style={{ flex: 1 }}>...</main>
    </div>
  );
}
```

On screens narrower than `lg` (1024px), the sidebar turns into a slide-in drawer with its own compact top bar, so it works on mobile without a navbar. If your app already has a menu button, control the drawer yourself and hide the bar:

```tsx
const [open, setOpen] = useState(false);

<Sidebar sections={sections} mobileOpen={open} onMobileOpenChange={setOpen} mobileBar={false} />;
```

Use `mobileLayout="inline"` to keep the sidebar in the page flow on small screens instead.

## TypeScript

All components are fully typed. Import prop types:

```ts
import type {
  SidebarProps,
  NavItem,
  CardProps,
  FooterProps,
  PostCardProps,
  NotFoundProps,
  NotFoundLink,
  Theme,
} from "@nitrobrain/ui";
```

## License

[MIT](LICENSE) © NitroBrain
