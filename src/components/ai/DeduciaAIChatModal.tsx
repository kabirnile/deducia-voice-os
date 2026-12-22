"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  X,
  ArrowUp,
  RotateCcw,
  Copy,
  Check,
  Sparkles,
  ExternalLink,
} from "lucide-react";
import { DeduciaBrandMark } from "@/components/brand/DeduciaBrandMark";
import type { AIModeOption } from "@/components/ai/DeduciaAIContext";
import { cn } from "@/lib/utils";

interface ChatMessage {
  id: string;
  role: "user" | "model";
  text: string;
  model?: string;
}

const FOLLOW_UP_SUGGESTIONS = [
  "How does Deducia achieve sub-75ms latency?",
  "Compare WebRTC vs SIP for AI voice agents",
  "Give me a TypeScript example to stream audio",
  "What is launching soon at app.deducia.com?",
];

const QUICK_STARTERS = [
  "Explain Deducia Voice OS in 3 bullets",
  "Design an autonomous support calling agent",
  "Write a clean Python async WebSocket script",
  "Plan a lean AI voice startup launch strategy",
];

function renderInlineMarkdown(text: string): React.ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-semibold text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={i}
          className="font-mono text-[12px] bg-white/15 border border-white/20 px-1.5 py-0.5 rounded text-[#bae6fd]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    const linkMatch = part.match(/^\[([^\]]+)\]\((https?:\/\/[^)]+)\)$/);
    if (linkMatch) {
      return (
        <a
          key={i}
          href={linkMatch[2]}
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2 text-[#bae6fd] hover:text-white"
        >
          {linkMatch[1]}
        </a>
      );
    }
    return <React.Fragment key={i}>{part}</React.Fragment>;
  });
}

function AIMarkdownBlock({ content }: { content: string }) {
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);
  const blocks = content.split(/(```[\s\S]*?```)/g);

  return (
    <div className="space-y-2.5 text-[14.5px] leading-[1.68] text-white/92">
      {blocks.map((block, bIdx) => {
        if (block.startsWith("```") && block.endsWith("```")) {
          const inner = block.slice(3, -3);
          const firstNewline = inner.indexOf("\n");
          const lang = firstNewline > -1 ? inner.slice(0, firstNewline).trim() : "code";
          const code = firstNewline > -1 ? inner.slice(firstNewline + 1).trim() : inner.trim();
          return (
            <div
              key={bIdx}
              className="rounded-xl overflow-hidden bg-black/60 border border-white/20 my-2"
            >
              <div className="flex items-center justify-between px-3 py-1.5 border-b border-white/12 bg-white/5">
                <span className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-white/60">
                  {lang || "code"}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    void navigator.clipboard?.writeText(code);
                    setCopiedIdx(bIdx);
                    setTimeout(() => setCopiedIdx(null), 1500);
                  }}
                  className="inline-flex items-center gap-1 font-mono text-[10.5px] text-white/75 hover:text-white cursor-pointer"
                >
                  {copiedIdx === bIdx ? (
                    <>
                      <Check className="w-3 h-3 text-[#34d399]" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" /> Copy
                    </>
                  )}
                </button>
              </div>
              <pre className="p-3 overflow-x-auto font-mono text-[12px] leading-relaxed text-[#e7e5e4]">
                <code>{code}</code>
              </pre>
            </div>
          );
        }

        const lines = block.split("\n").filter((l) => l.trim() !== "");
        return lines.map((line, lIdx) => {
          const trimmed = line.trim();
          if (trimmed.startsWith("### ") || trimmed.startsWith("## ") || trimmed.startsWith("# ")) {
            const headingText = trimmed.replace(/^#+\s+/, "");
            return (
              <h4
                key={`${bIdx}-${lIdx}`}
                className="font-display text-[17px] font-medium text-white pt-1"
              >
                {renderInlineMarkdown(headingText)}
              </h4>
            );
          }
          if (trimmed.startsWith("- ") || trimmed.startsWith("* ") || /^\d+\.\s/.test(trimmed)) {
            const itemText = trimmed.replace(/^(-|\*|\d+\.)\s+/, "");
            return (
              <div key={`${bIdx}-${lIdx}`} className="flex items-start gap-2.5 pl-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#bae6fd] mt-2 shrink-0" />
                <p className="flex-1">{renderInlineMarkdown(itemText)}</p>
              </div>
            );
          }
          return <p key={`${bIdx}-${lIdx}`}>{renderInlineMarkdown(trimmed)}</p>;
        });
      })}
    </div>
  );
}

export function DeduciaAIChatModal({
  isOpen,
  onClose,
  queuedPrompt,
  promptNonce,
  initialMode,
}: {
  isOpen: boolean;
  onClose: () => void;
  queuedPrompt: string;
  promptNonce: number;
  initialMode: AIModeOption;
}) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState<AIModeOption>(initialMode);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const lastNonceRef = useRef(0);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);

  const sendPrompt = useCallback(
    async (text: string, currentHistory: ChatMessage[], activeMode: AIModeOption) => {
      const cleaned = text.trim();
      if (!cleaned) return;
      const userMsg: ChatMessage = {
        id: `u-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        role: "user",
        text: cleaned,
      };
      const nextHistory = [...currentHistory, userMsg];
      setMessages(nextHistory);
      setInput("");
      setLoading(true);

      try {
        const res = await fetch("/api/ai-chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            messages: nextHistory.map((m) => ({ role: m.role, text: m.text })),
            mode: activeMode,
          }),
        });
        const data = await res.json();
        const aiMsg: ChatMessage = {
          id: `a-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          role: "model",
          text:
            typeof data?.reply === "string" && data.reply.trim()
              ? data.reply
              : "I could not generate a reply just now — please try asking again.",
          model: data?.model,
        };
        setMessages((prev) => [...prev, aiMsg]);
      } catch {
        setMessages((prev) => [
          ...prev,
          {
            id: `e-${Date.now()}`,
            role: "model",
            text: "Connection interrupted while contacting Deducia AI. Please retry your question.",
          },
        ]);
      } finally {
        setLoading(false);
      }
    },
    []
  );

  // Sync queued prompt submitted from hero prompt bar / quick chips
  useEffect(() => {
    if (!isOpen || !queuedPrompt || promptNonce <= lastNonceRef.current) return;
    lastNonceRef.current = promptNonce;
    const id = window.setTimeout(() => {
      setMode(initialMode);
      void sendPrompt(queuedPrompt, [], initialMode);
    }, 0);
    return () => window.clearTimeout(id);
  }, [isOpen, queuedPrompt, promptNonce, initialMode, sendPrompt]);

  // Body scroll lock & Escape close
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages, loading]);

  if (!isOpen) return null;

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || loading) return;
    void sendPrompt(input, messages, mode);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Deducia AI Mode temporary chat"
      className="fixed inset-0 z-[100] flex items-end md:items-center justify-center md:p-6 lg:p-8"
    >
      {/* Dimmed Backdrop */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className="absolute inset-0 bg-black/68 backdrop-blur-md transition-opacity"
      />

      {/* Modal Container: Full 100dvh on mobile, Centered Cinema Glass Modal on Desktop */}
      <div className="relative z-10 w-full h-[100dvh] md:h-[min(86vh,780px)] md:max-w-[920px] md:rounded-[28px] overflow-hidden flex flex-col border-0 md:border md:border-white/30 shadow-[0_32px_120px_rgba(0,0,0,0.68)] bg-[#0b0a09]">
        {/* Attached Girl Portrait Atmospheric Full-Bleed Background */}
        <img
          src="/images/ai-modal-bg.jpg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-[50%_22%] scale-[1.02]"
        />

        {/* Calibrated Translucent Veil so portrait shines vividly while chat stays razor readable */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/55 via-black/32 to-black/82"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 backdrop-blur-[2px]"
        />

        {/* Header */}
        <div
          className="relative z-10 px-4 sm:px-6 pb-3 border-b border-white/18 bg-black/28 backdrop-blur-xl"
          style={{ paddingTop: "max(0.85rem, env(safe-area-inset-top))" }}
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <DeduciaBrandMark variant="white" size={24} />
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/18 border border-white/30 px-2.5 py-1 text-[11px] font-mono uppercase tracking-[0.08em] text-white backdrop-blur-md">
                <Sparkles className="w-3 h-3 text-[#bae6fd]" strokeWidth={1.8} />
                AI Mode
              </span>
              <span className="hidden sm:inline font-mono text-[11px] text-white/65 truncate">
                {mode}
              </span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setMessages([]);
                  setInput("");
                  inputRef.current?.focus();
                }}
                title="New temporary chat"
                aria-label="New temporary chat"
                className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 border border-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" strokeWidth={1.6} />
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close AI Mode popup"
                className="w-9 h-9 rounded-full bg-white/18 hover:bg-white/30 border border-white/30 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" strokeWidth={1.8} />
              </button>
            </div>
          </div>

          {/* Slim Translucent Rollout Status Pill */}
          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded-full bg-white/12 border border-white/22 px-3.5 py-1.5 text-[11.5px] text-white/90 backdrop-blur-md">
            <span className="flex items-center gap-2 min-w-0">
              <span className="w-1.5 h-1.5 rounded-full bg-[#38bdf8] animate-pulse-soft shrink-0" />
              <span className="truncate sm:whitespace-normal">
                Backend in progress: <strong>app.deducia.com</strong> cloud workspace is rolling out soon — enjoy instant temporary AI chat &amp; follow-ups here.
              </span>
            </span>
            <a
              href="https://app.deducia.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono text-[11px] text-[#bae6fd] hover:text-white shrink-0"
            >
              app.deducia.com
              <ExternalLink className="w-3 h-3" strokeWidth={1.6} />
            </a>
          </div>
        </div>

        {/* Scrollable Conversation Area */}
        <div
          ref={scrollRef}
          className="relative z-10 flex-1 overflow-y-auto px-4 sm:px-6 py-5 space-y-5"
        >
          {messages.length === 0 && !loading && (
            <div className="h-full min-h-[260px] flex flex-col justify-end pb-4 max-w-[680px]">
              <h2 className="font-display text-[32px] sm:text-[42px] font-light tracking-[-0.035em] leading-[1.06] text-white drop-shadow-sm">
                Ask Deducia anything.
              </h2>
              <p className="text-[14.5px] text-white/80 mt-2 max-w-[520px]">
                Instant temporary answers across voice infrastructure, code,
                science, ideas, and everyday questions — powered live by Gemini.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {QUICK_STARTERS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => void sendPrompt(q, messages, mode)}
                    className="px-3.5 py-2 rounded-full bg-white/15 hover:bg-white/25 border border-white/28 text-[13px] text-white backdrop-blur-xl transition-all cursor-pointer text-left"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((msg, idx) => (
            <div
              key={msg.id}
              className={cn(
                "flex flex-col",
                msg.role === "user" ? "items-end" : "items-start"
              )}
            >
              {msg.role === "user" ? (
                <div className="max-w-[85%] sm:max-w-[72%] bg-white/86 text-[#0c0a09] backdrop-blur-md border border-white/75 rounded-2xl rounded-tr-sm px-4 py-3 text-[14.5px] leading-relaxed shadow-[0_8px_24px_rgba(0,0,0,0.25)]">
                  {msg.text}
                </div>
              ) : (
                <div className="w-full max-w-[94%] sm:max-w-[86%] space-y-2.5">
                  <div className="bg-black/52 text-white backdrop-blur-xl border border-white/22 rounded-2xl rounded-tl-sm px-5 py-4 shadow-[0_14px_40px_rgba(0,0,0,0.38)]">
                    <div className="flex items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-white/12">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#bae6fd]">
                        <Sparkles className="w-3 h-3" />
                        Deducia AI
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          void navigator.clipboard?.writeText(msg.text);
                          setCopiedId(msg.id);
                          setTimeout(() => setCopiedId(null), 1600);
                        }}
                        className="inline-flex items-center gap-1 font-mono text-[10.5px] text-white/70 hover:text-white cursor-pointer"
                      >
                        {copiedId === msg.id ? (
                          <>
                            <Check className="w-3 h-3 text-[#34d399]" /> Copied
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" /> Copy response
                          </>
                        )}
                      </button>
                    </div>
                    <AIMarkdownBlock content={msg.text} />
                  </div>

                  {/* Google AI Mode follow-up chips beneath latest reply */}
                  {idx === messages.length - 1 && !loading && (
                    <div className="flex flex-wrap gap-1.5 pl-1">
                      {FOLLOW_UP_SUGGESTIONS.slice(0, 3).map((chip) => (
                        <button
                          key={chip}
                          type="button"
                          onClick={() => void sendPrompt(chip, messages, mode)}
                          className="px-3 py-1.5 rounded-full bg-white/14 hover:bg-white/24 border border-white/24 text-[12px] text-white/92 backdrop-blur-md transition-colors cursor-pointer"
                        >
                          {chip}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}

          {loading && (
            <div className="flex items-start">
              <div className="inline-flex items-center gap-3 rounded-2xl rounded-tl-sm bg-black/48 backdrop-blur-xl border border-white/22 px-4 py-3 text-[13.5px] text-white/85">
                <span className="w-3.5 h-3.5 rounded-full bg-gradient-to-tr from-[#38bdf8] via-[#a7e5d3] to-[#c8b8e0] animate-pulse" />
                <span>Thinking…</span>
              </div>
            </div>
          )}
        </div>

        {/* Persistent Glass Follow-Up Bar */}
        <div
          className="relative z-10 px-4 sm:px-6 pt-3 border-t border-white/18 bg-black/42 backdrop-blur-2xl"
          style={{ paddingBottom: "max(0.85rem, env(safe-area-inset-bottom))" }}
        >
          <form
            onSubmit={handleSubmit}
            className="rounded-[24px] bg-white/88 backdrop-blur-2xl border border-white/75 p-2 pl-4 flex items-end gap-2 shadow-[0_12px_36px_rgba(0,0,0,0.4)]"
          >
            <label htmlFor="ai-modal-input" className="sr-only">
              Ask a follow-up question
            </label>
            <textarea
              ref={inputRef}
              id="ai-modal-input"
              rows={1}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSubmit();
                }
              }}
              placeholder="Ask a follow-up question…"
              className="flex-1 min-h-[38px] max-h-[112px] py-2 bg-transparent text-[14.5px] text-[#0c0a09] placeholder:text-[#777169] focus:outline-none resize-none"
            />
            <select
              aria-label="Select AI Mode"
              value={mode}
              onChange={(e) => setMode(e.target.value as AIModeOption)}
              className="hidden sm:block h-9 rounded-full bg-black/[0.06] border border-black/[0.08] px-3 text-[12px] font-medium text-[#292524] focus:outline-none cursor-pointer mb-0.5"
            >
              <option value="Deducia AI Mode">Deducia AI Mode</option>
              <option value="Voice OS Architect">Voice OS Architect</option>
              <option value="Deep Research">Deep Research</option>
              <option value="Quick Answers">Quick Answers</option>
            </select>
            <button
              type="submit"
              disabled={!input.trim() || loading}
              aria-label="Send message"
              className="w-10 h-10 rounded-full bg-[#0c0a09] text-white flex items-center justify-center shrink-0 hover:scale-105 active:scale-95 transition-transform disabled:opacity-40 disabled:hover:scale-100 cursor-pointer"
            >
              <ArrowUp className="w-4.5 h-4.5" strokeWidth={2} />
            </button>
          </form>
          <p className="text-center font-mono text-[10.5px] text-white/60 mt-2">
            Temporary Session · Powered by Deducia AI · Full workspace launching soon at app.deducia.com
          </p>
        </div>
      </div>
    </div>
  );
}
