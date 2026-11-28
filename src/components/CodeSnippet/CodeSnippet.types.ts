import type { codeToTokens } from "shiki";

type CodeLanguage =
  | "tsx"
  | "typescript"
  | "jsx"
  | "javascript"
  | "css"
  | "html"
  | "json"
  | "bash"
  | "shell"
  | "markdown"
  | "rust"
  | "go"
  | "java"
  | "csharp"
  | "python";

interface CodeSnippetProps {
  code: string;
  language?: CodeLanguage;
  showLineNumbers?: boolean;
  copyable?: boolean;
  className?: string;
}

type TokenResult = Awaited<ReturnType<typeof codeToTokens>>;

export type { CodeSnippetProps, CodeLanguage, TokenResult };
