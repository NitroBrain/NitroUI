# Timeline

Timeline presents a chronological list of events, milestones, or experience entries.

Use the card variant for full-page timelines, work history, and case studies. Use the compact variant for activity logs and short event feeds.

## Import

```tsx
import { Timeline } from "@nitrobrain/ui";
```

## Use when

- order matters and the sequence carries meaning
- you need to show work history, releases, or project milestones
- an activity feed needs a clear visual path
- entries benefit from supporting detail like bullets, tags, or status

## Avoid when

- the items are unrelated and order is incidental
- a simple list or table would be easier to scan
- the timeline would push the primary content far down the page

## API overview

- `items`: ordered entries rendered top to bottom
- `variant`: `"cards"` (default) for rich entries, `"compact"` for activity logs
- each item supports `title`, `timestamp`, `subtitle`, `meta`, `description`, `bullets`, `tags`, and `content`
- `timestamp` accepts ranges such as `"Sep 2024 — Present"`
- `subtitle` is emphasized (company or role); `meta` stays muted (location or type)
- `current` renders a status badge; `currentLabel` overrides its text
- `status` overrides the dot color: `default`, `primary`, `success`, `warning`, `danger`, or `muted`
- `content` appends custom body content below the built-in fields

## Behavior

- the connector line and solid status dots communicate order and continuity
- the current entry renders a `Current` badge and a success-colored dot
- `status` overrides the dot color for neutral, primary, warning, danger, or muted states
- bullets and tags appear only when provided
- the trail renders as an ordered list so reading order matches chronology

## Accessibility

- the current entry is described in text, not color alone
- decoration such as the connector and bullets is hidden from assistive technology
- keep timestamps explicit rather than relying on dot color or position

## Styling notes

- the cards variant uses the system surface and divided rows, keeping entries in one calm panel
- dots are solid status colors with no borders or rings; the rail runs behind them
- the compact variant keeps the same dots and rail without the panel chrome
- titles and supporting copy stay on the system 15/13px scale
- tags use the neutral badge so they stay quiet against the surface
- keep entry copy scannable and avoid mixing too many tags per item

## Example

### Experience timeline

```tsx
<Timeline
  items={[
    {
      id: "nitrobrain",
      title: "Full-Stack & Open-Source Engineer",
      subtitle: "NitroBrain",
      meta: "Remote",
      timestamp: "Sep 2024 — Present",
      current: true,
      description: "Maintainer of the NitroBrain ecosystem.",
      bullets: [
        "Design and ship NitroUI, a typed React component library.",
        "Lead architecture for NitroBrain Labs.",
      ],
      tags: ["TypeScript", "React", "Next.js"],
    },
    {
      id: "itpark",
      title: "Full-Stack Software Engineer",
      subtitle: "IT PARK Uzbekistan",
      meta: "Uzbekistan",
      timestamp: "Oct 2023 — Feb 2025",
      tags: ["React", "Vue", "ASP.NET"],
    },
  ]}
/>
```

### Compact activity log

```tsx
<Timeline
  variant="compact"
  items={[
    { id: "1", title: "Git pull main branch", timestamp: "08:15 AM" },
    { id: "2", title: "npm install dependencies", timestamp: "08:18 AM" },
    { id: "3", title: "Vite dev server startup", timestamp: "08:20 AM" },
  ]}
/>
```

## Notes

- keep event text short and scannable
- show time or date context when relevant
- use consistent spacing between entries
- default to the card variant for reader-facing history, and compact for logs
