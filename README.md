# Nitro UI

A minimal, modern React component library built with Tailwind CSS and TypeScript.

[![npm version](https://img.shields.io/npm/v/@nitrobrain/ui)](https://www.npmjs.com/package/@nitrobrain/ui)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

---

## Installation

```bash
npm install @nitrobrain/ui
# or
pnpm add @nitrobrain/ui
# or
yarn add @nitrobrain/ui
```

> **Requires** React 16.8+. This library uses Tailwind CSS utility classes.
> Make sure Tailwind is installed and configured in your project.

## Quick Start

```tsx
import { Button, Card, Input } from "@nitrobrain/ui";

export default function App() {
  return (
    <Card>
      <Input placeholder="Enter your email" />
      <Button variant="primary">Get Started</Button>
    </Card>
  );
}
```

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

| Component     | Description                    |
| ------------- | ------------------------------ |
| `Alert`       | Inline status messages         |
| `Banner`      | Full-width notification banner |
| `Modal`       | Dialog overlay                 |
| `Drawer`      | Slide-in panel                 |
| `Tooltip`     | Hover label                    |
| `EmptyState`  | Zero-data placeholder          |
| `ProgressBar` | Linear progress indicator      |
| `Skeleton`    | Loading placeholder shimmer    |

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

| Component     | Description                      |
| ------------- | -------------------------------- |
| `Accordion`   | Expand/collapse content sections |
| `Carousel`    | Image / content slideshow        |
| `SpeedDial`   | Floating action menu             |
| `ThemeToggle` | Light/dark mode toggle           |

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

## TypeScript

All components are fully typed. Import prop types:

```ts
import type { SidebarProps, NavItem, FooterProps, PostCardProps } from "@nitrobrain/ui";
```

## License

[MIT](LICENSE) © NitroBrain
