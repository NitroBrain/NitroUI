# Avatar

Avatar shows a person, team, or entity using an image, initials, or a fallback shape.

It works well in lists, menus, profile headers, and comment threads where identity needs to be recognizable at a glance.

## Import

```tsx
import { Avatar } from "@nitrobrain/ui";
```

## Use when

- identifying a user in lists, comments, or menus
- showing team membership
- adding recognizable identity to a surface

## Avoid when

- the content is not about a person or entity
- the surrounding layout already provides a strong identity cue
- the icon or image would be too small to remain recognizable

## API overview

- `src`: optional image source
- `name`: used for initials fallback
- `size`: compact, default, or large presentation
- `shape`: circle, rounded, or square treatment

## Behavior

- the component falls back to initials when an image is unavailable
- the initials are derived from the provided name
- the avatar keeps a consistent silhouette even when the image is missing

## Accessibility

- always provide a meaningful name or alt text
- do not use the avatar as the only label for a user if the name can be shown too
- keep the fallback readable in small sizes

## Styling notes

- use circular avatars for personal identity
- use rounded or square avatars for teams, product, or workspace identity
- keep image crops centered and uncluttered

## Example

### Initials fallback

```tsx
<Avatar name="Jane Doe" />
```

### Image avatar

```tsx
<Avatar src="/images/jane.jpg" name="Jane Doe" />
```

## Notes

- always provide alt text when using an image
- prefer initials over empty placeholders
- keep sizing consistent within the same layout
- use the same size across one list or table
