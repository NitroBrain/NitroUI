const UNSAFE_SCHEME = /^(javascript|vbscript|data):/i;

const isIgnoredByUrlParser = (code: number) => code <= 0x20 || (code >= 0x7f && code <= 0x9f);

export function safeHref(href: string | undefined | null): string | undefined {
  if (!href) {
    return undefined;
  }

  const normalized = Array.from(href)
    .filter((char) => !isIgnoredByUrlParser(char.charCodeAt(0)))
    .join("");
  return UNSAFE_SCHEME.test(normalized) ? undefined : href;
}
