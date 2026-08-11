# Input

Input collects user text, numbers, or short-form data.

It is the basic text-entry building block for forms and settings screens.

## Import

```tsx
import { Input } from "@nitrobrain/ui";
```

## Use when

- you need a single-line data entry field
- the field should support common form states
- you want consistent text-field styling across the app

## Avoid when

- the user needs a multi-line editor
- the field is better represented as a select or a toggle
- the label alone cannot explain the expected input format

## API overview

- `type`: text, password, email, search, or number
- `label`: visible field label
- `placeholder`: optional prompt text
- `value` and `onChange`: controlled input state
- `error` and `errorMessage`: validation state
- `disabled`: prevents editing
- `clearable`: shows a clear affordance when supported
- `variant` and `size`: visual treatment and density

## Behavior

- password inputs can support show or hide interaction
- search inputs can expose a clear control
- error state highlights the field and surfaces the message nearby

## Accessibility

- always pair the input with a label
- use helper text to explain constraints and examples
- make validation messages specific enough to act on

## Styling notes

- use outlined or filled variants consistently within one form
- keep input height aligned across related fields
- avoid mixing too many field densities on the same page

## Example

### Basic text field

```tsx
<Input placeholder="Enter your name" />
```

### Validation example

```tsx
<Input
  type="email"
  label="Email"
  placeholder="you@example.com"
  error
  errorMessage="Enter a valid email address"
/>
```

## Notes

- always pair with a label
- use helper text to explain constraints
- surface validation clearly and close to the field
- prefer clear placeholders that reinforce the required format
