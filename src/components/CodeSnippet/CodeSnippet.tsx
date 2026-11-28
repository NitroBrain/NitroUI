import { Check, Copy } from "lucide-react";
import { codeToTokens } from "shiki";
import React, { useEffect, useState } from "react";
import { IconButton } from "../IconButton";
import type { CodeSnippetProps, TokenResult } from "./CodeSnippet.types";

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

    codeToTokens(code, {
      lang: language,
      themes: { light: "github-light", dark: "vesper" },
      defaultColor: false,
    }).then((result) => {
      if (!cancelled) {
        setTokens(result);
      }
    });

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

  const icon = copied ? (
    <Check className="h-4 w-4" />
  ) : (
    <Copy className="h-4 w-4" />
  )

  return (
    <section
      className={`ui-surface overflow-hidden bg-inset ${className}`}
    >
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

      <pre className="nb-code overflow-x-auto p-4 font-mono text-[13px] leading-6 text-fg-soft">
        <code>
          {tokens?.tokens.map((line, lineIndex) => (
            <span
              key={lineIndex}
              className="flex min-w-max"
            >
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
                      fontStyle:
                        token.fontStyle === 1
                          ? "italic"
                          : undefined,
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
