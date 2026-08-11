# Banner

Banner is a prominent horizontal announcement surface for page-level messaging.

It is ideal when the message applies to the whole page or to a broad user workflow rather than a single field or section.

## Import

```tsx
import { Banner } from "@nitrobrain/ui";
```

## Use when

- you need a high-visibility notice at the top of a page
- the message affects most or all of the screen
- the announcement should be scanned quickly

## Avoid when

- the message is localized to one form field or one card
- the content can wait until a toast, snackbar, or email notification
- the page already has a more important hero area

## API overview

- `title`: short heading that identifies the topic
- `description`: supporting explanation
- `variant`: info, success, warning, or danger tone
- `action`: optional button or link for next steps

## Behavior

- the title stays visible even when the description is short
- the action area gives the user a direct next step
- banner treatment should feel prominent but not overwhelming

## Accessibility

- keep the title and description plain and specific
- if the action is important, label it with a verb such as "Review" or "Learn more"
- make sure the banner can be read in isolation

## Styling notes

- use success for positive state changes or resolved conditions
- use warning for maintenance or attention-needed messaging
- use danger for disruptions or blockers

## Example

### Maintenance banner

```tsx
<Banner variant="info" title="Maintenance window">
  Scheduled maintenance starts at 10 PM UTC.
</Banner>
```

### Banner with action

```tsx
<Banner
  variant="warning"
  title="Billing action required"
  description="Your payment method will expire soon."
  action={<Button appearance="outlined">Update billing</Button>}
/>
```

## Notes

- keep the message concise and direct
- use banner sparingly so it keeps meaning
- pair the tone with the urgency of the message
- keep the copy short enough to fit near the top of the page
