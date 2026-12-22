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
  "import", "from", "const", "let", "await", "async", "export",
  "function", "return", "if", "for", "of", "new", "true", "false",
  "def", "with", "as", "in", "not", "None", "True", "False", "curl",
]);

function highlightLine(line: string): React.ReactNode {
  const trimmed = line.trim();
  if (trimmed.startsWith("//") || trimmed.startsWith("#")) {
    return <span className="text-white/40">{line}</span>;
  }
  const tokenRegex =
    /(\/\/.*$|#.*$|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|\b\d+(?:\.\d+)?\b|\b[A-Za-z_][A-Za-z0-9_]*\b)/g;
  const nodes: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;
  while ((match = tokenRegex.exec(line)) !== null) {
    if (match.index > lastIndex) nodes.push(line.slice(lastIndex, match.index));
    const tok = match[0];
    if (tok.startsWith("//") || tok.startsWith("#")) {
      nodes.push(<span key={key++} className="text-white/40">{tok}</span>);
    } else if (tok.startsWith('"') || tok.startsWith("'") || tok.startsWith("`")) {
      nodes.push(<span key={key++} className="text-[#93c5fd]">{tok}</span>);
    } else if (/^\d/.test(tok)) {
      nodes.push(<span key={key++} className="text-[#fde68a]">{tok}</span>);
    } else if (KEYWORDS.has(tok)) {
      nodes.push(<span key={key++} className="text-[#d8b4fe]">{tok}</span>);
    } else {
      nodes.push(tok);
    }
    lastIndex = tokenRegex.lastIndex;
  }
  if (lastIndex < line.length) nodes.push(line.slice(lastIndex));
  return nodes;
}

export function CodeWindow({
  title,
  code,
  language = "typescript",
  headerRight,
  className,
}: CodeWindowProps) {
  const [copied, setCopied] = useState(false);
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
        "rounded-2xl overflow-hidden bg-black/70 border border-white/[0.16] backdrop-blur-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]",
        className
      )}
    >
      <div className="flex items-center justify-between gap-3 px-4 h-11 border-b border-white/[0.12] bg-white/[0.04]">
        <span className="code-strict text-[12px] text-white/75 truncate">
          {title || language}
        </span>
        <div className="flex items-center gap-2 shrink-0">
          {headerRight}
          <button
            type="button"
            onClick={handleCopy}
            className="code-strict inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] text-white/75 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#34d399]" />
                Copied
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                Copy
              </>
            )}
          </button>
        </div>
      </div>
      <div className="overflow-x-auto p-4 md:p-5">
        <pre className="code-strict text-[12.5px] leading-[1.68] text-white/90 m-0">
          <code className="code-strict">
            {lines.map((line, i) => (
              <div key={i} className="flex">
                <span aria-hidden="true" className="w-7 shrink-0 select-none text-right pr-4 text-white/25 text-[11px]">
                  {i + 1}
                </span>
                <span className="whitespace-pre">{highlightLine(line)}</span>
              </div>
            ))}
          </code>
        </pre>
      </div>
    </div>
  );
}
