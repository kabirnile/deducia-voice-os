"use client";

import React, { useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

interface CodeWindowProps {
  title?: string;
  code: string;
  language?: "typescript" | "python" | "curl" | "json" | "bash";
  theme?: "dark" | "light";
  headerRight?: React.ReactNode;
  className?: string;
}

const KEYWORDS = new Set([
  "import",
  "from",
  "const",
  "let",
  "await",
  "async",
  "export",
  "function",
  "return",
  "if",
  "for",
  "of",
  "new",
  "true",
  "false",
  "def",
  "with",
  "as",
  "in",
  "not",
  "None",
  "True",
  "False",
  "curl",
]);

function highlightLine(line: string, isDark: boolean): React.ReactNode {
  // Comment lines
  const trimmed = line.trim();
  if (trimmed.startsWith("//") || trimmed.startsWith("#")) {
    return (
      <span className={isDark ? "text-[#78716c]" : "text-[#a8a29e]"}>{line}</span>
    );
  }

  // Split strings, comments, numbers, keywords cleanly without dangerouslySetInnerHTML
  const tokenRegex =
    /(\/\/.*$|#.*$|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|\b\d+(?:\.\d+)?\b|\b[A-Za-z_][A-Za-z0-9_]*\b)/g;

  const nodes: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = tokenRegex.exec(line)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(line.slice(lastIndex, match.index));
    }
    const token = match[0];
    if (token.startsWith("//") || token.startsWith("#")) {
      nodes.push(
        <span key={key++} className={isDark ? "text-[#78716c]" : "text-[#9ca3af]"}>
          {token}
        </span>
      );
    } else if (
      token.startsWith('"') ||
      token.startsWith("'") ||
      token.startsWith("`")
    ) {
      nodes.push(
        <span key={key++} className={isDark ? "text-[#93c5fd]" : "text-[#1d4ed8]"}>
          {token}
        </span>
      );
    } else if (/^\d/.test(token)) {
      nodes.push(
        <span key={key++} className={isDark ? "text-[#fcd34d]" : "text-[#b45309]"}>
          {token}
        </span>
      );
    } else if (KEYWORDS.has(token)) {
      nodes.push(
        <span
          key={key++}
          className={isDark ? "text-[#c4b5fd]" : "text-[#6d28d9]"}
        >
          {token}
        </span>
      );
    } else {
      nodes.push(token);
    }
    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < line.length) {
    nodes.push(line.slice(lastIndex));
  }
  return nodes;
}

export function CodeWindow({
  title,
  code,
  language = "typescript",
  theme = "dark",
  headerRight,
  className,
}: CodeWindowProps) {
  const [copied, setCopied] = useState(false);
  const isDark = theme === "dark";
  const lines = code.trimEnd().split("\n");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className={cn(
        "rounded-xl overflow-hidden",
        isDark
          ? "bg-[#11100f] border border-white/[0.16] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)]"
          : "bg-[#faf9f8] border border-[#e5e5e5] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.9)]",
        className
      )}
    >
      <div
        className={cn(
          "flex items-center justify-between gap-3 px-4 h-11 border-b",
          isDark
            ? "bg-[#171513] border-white/[0.12]"
            : "bg-white border-[#e5e5e5]"
        )}
      >
        <div className="flex items-center gap-3 min-w-0">
          {title ? (
            <span
              className={cn(
                "font-mono text-[12px] truncate",
                isDark ? "text-white/75" : "text-[#292524]"
              )}
            >
              {title}
            </span>
          ) : (
            <span
              className={cn(
                "font-mono text-[11px] uppercase tracking-[0.08em]",
                isDark ? "text-white/50" : "text-[#777169]"
              )}
            >
              {language}
            </span>
          )}
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {headerRight}
          <button
            type="button"
            onClick={handleCopy}
            className={cn(
              "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md font-mono text-[11.5px] transition-colors cursor-pointer",
              isDark
                ? "text-white/70 hover:text-white hover:bg-white/[0.08]"
                : "text-[#4e4e4e] hover:text-[#0c0a09] hover:bg-[#f0edea]"
            )}
            aria-label="Copy code snippet"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#34d399]" strokeWidth={1.75} />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" strokeWidth={1.5} />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
      </div>
      <div className="overflow-x-auto p-4 md:p-5">
        <pre
          className={cn(
            "font-mono text-[12.5px] leading-[1.68] m-0",
            isDark ? "text-[#e7e5e4]" : "text-[#1c1917]"
          )}
        >
          <code>
            {lines.map((line, i) => (
              <div key={i} className="flex">
                <span
                  aria-hidden="true"
                  className={cn(
                    "w-7 shrink-0 select-none text-right pr-4 tabular-nums text-[11.5px]",
                    isDark ? "text-white/25" : "text-[#a8a29e]"
                  )}
                >
                  {i + 1}
                </span>
                <span className="whitespace-pre">{highlightLine(line, isDark)}</span>
              </div>
            ))}
          </code>
        </pre>
      </div>
    </div>
  );
}
