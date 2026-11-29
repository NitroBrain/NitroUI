# CodeSnippet

CodeSnippet shows a block of code with line numbers, a language label, and a copy button.

## Import

```tsx
import { CodeSnippet } from "@nitrobrain/ui";
```

## API overview

- `code`: the source to display
- `language`: language used for highlighting, such as `tsx`, `css`, or `bash`
- `showLineNumbers`: shows line numbers (default `true`)
- `copyable`: shows the copy button (default `true`)

## Behavior

- highlighting uses [shiki](https://shiki.style), an optional dependency: run `npm install shiki` to enable it
- without shiki, the code renders as plain text
- shiki loads lazily the first time a snippet renders
- long lines scroll inside the block instead of widening the page

## Example

```tsx
<CodeSnippet language="tsx" code={`import { Button } from "@nitrobrain/ui";`} />
```
