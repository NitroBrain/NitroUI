import { Check, Copy } from "lucide-react";
import React, { useEffect, useMemo, useState } from "react";
import { IconButton } from "../IconButton";
import type { CodeSnippetProps, ThemedToken, TokenResult } from "./CodeSnippet.types";

const CodeSnippet: React.FC<CodeSnippetProps> = ({
  code,
  language = "javascript",
  showLineNumbers = true,
  copyable = true,
  className = "",
}) => {
  const [tokens, setTokens] = useState<TokenResult | null>(null);
  const [copied, setCopied] = useState<boolean>(false);

  useEffect(() => {
    let cancelled: boolean = false;

    setTokens(null);

    import("shiki")
      .then(({ codeToTokens }) =>
        codeToTokens(code, {
          lang: language,
          themes: { light: "github-light", dark: "one-dark-pro" },
          defaultColor: false,
        }),
      )
      .then((result) => {
        if (!cancelled) {
          setTokens(result);
        }
      })
      .catch(() => undefined);

    return () => {
      cancelled = true;
    };
  }, [code, language]);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);

    setCopied(true);

    window.setTimeout(() => {
      setCopied(false);
    }, 1500);
  };

  const plainLines = useMemo<ThemedToken[][]>(
    () => code.split("\n").map((content) => [{ content }]),
    [code],
  );
  const lines = tokens?.tokens ?? plainLines;

  const icon = copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />;

  return (
    <section className={`ui-surface overflow-hidden bg-inset ${className}`}>
      <header className="flex h-10 items-center justify-between border-b border-line bg-overlay/[0.015] pl-4 pr-1.5">
        <span className="flex items-center gap-2 ui-caption">
          <span className="flex gap-1" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-overlay/10" />
            <span className="h-2 w-2 rounded-full bg-overlay/10" />
            <span className="h-2 w-2 rounded-full bg-overlay/10" />
          </span>
          {language}
        </span>

        {copyable && (
          <IconButton
            icon={icon}
            size="sm"
            label={copied ? "Copied" : "Copy code"}
            onClick={handleCopy}
          />
        )}
      </header>

      <pre className="nb-code min-w-0 overflow-x-auto p-4 [contain:inline-size] font-mono text-[13px] leading-6 text-fg-soft">
        <code>
          {lines.map((line, lineIndex) => (
            <span key={lineIndex} className="flex min-w-max">
              {showLineNumbers && (
                <span
                  aria-hidden="true"
                  className="mr-6 w-6 shrink-0 select-none text-right text-fg-faint"
                >
                  {lineIndex + 1}
                </span>
              )}

              <span>
                {line.map((token, tokenIndex) => (
                  <span
                    key={tokenIndex}
                    style={{
                      ...(token.htmlStyle as React.CSSProperties),
                      fontStyle: (token.fontStyle ?? 0) & 1 ? "italic" : undefined,
                      fontWeight: (token.fontStyle ?? 0) & 2 ? 600 : undefined,
                    }}
                  >
                    {token.content}
                  </span>
                ))}
              </span>
            </span>
          ))}
        </code>
      </pre>
    </section>
  );
};

export default CodeSnippet;
