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

    codeToTokens(code, { lang: language, theme: "github-light", }).then((result) => {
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
      className={`overflow-hidden rounded-2xl border border-slate-200/80 bg-white ${className}`}
    >
      <header className="flex h-11 items-center justify-between border-b border-slate-200 px-3">
        <span className="text-xs font-medium text-slate-500">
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

      <pre className="overflow-x-auto p-4 text-sm leading-6">
        <code>
          {tokens?.tokens.map((line, lineIndex) => (
            <span
              key={lineIndex}
              className="flex min-w-max"
            >
              {showLineNumbers && (
                <span
                  aria-hidden="true"
                  className="mr-6 w-6 shrink-0 select-none text-right text-slate-400"
                >
                  {lineIndex + 1}
                </span>
              )}

              <span>
                {line.map((token, tokenIndex) => (
                  <span
                    key={tokenIndex}
                    style={{
                      color: token.color,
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
