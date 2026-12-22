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
  Mic,
  MicOff,
  Volume2,
  Square,
} from "lucide-react";
import { DeduciaBrandMark } from "@/components/brand/DeduciaBrandMark";
import type { AIModeOption } from "@/components/ai/DeduciaAIContext";
import { cn } from "@/lib/utils";

interface ChatMessage {
  id: string;
  role: "user" | "model";
  text: string;
  revealedLen?: number;
}

const AI_MODES: AIModeOption[] = [
  "General AI",
  "Infrastructure Architect",
  "Code & SaaS",
  "Deep Answers",
];

const QUICK_STARTERS = [
  "What does Deducia Infrastructure build?",
  "Compare DED Studio, Deducia AI & Agent DED",
  "Design a scalable multi-tenant SaaS backend",
  "Write a clean Next.js API route in TypeScript",
];

const FOLLOW_UPS = [
  "Show me a production folder architecture",
  "Explain how autonomous agents call tools safely",
  "What is launching at app.deducia.com?",
];

function renderInlineMarkdown(text: string): React.ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-bold text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={i}
          className="code-strict text-[12px] bg-white/12 border border-white/20 px-1.5 py-0.5 rounded text-white"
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
          className="underline underline-offset-4 text-white hover:text-white/80"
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
    <div className="space-y-3 text-[1.2rem] sm:text-[1.28rem] leading-[1.52] text-white/92">
      {blocks.map((block, bIdx) => {
        if (block.startsWith("```") && block.endsWith("```")) {
          const inner = block.slice(3, -3);
          const firstNewline = inner.indexOf("\n");
          const lang = firstNewline > -1 ? inner.slice(0, firstNewline).trim() : "code";
          const code = firstNewline > -1 ? inner.slice(firstNewline + 1).trim() : inner.trim();
          return (
            <div
              key={bIdx}
              className="rounded-2xl overflow-hidden bg-black/75 border border-white/20 my-2"
            >
              <div className="flex items-center justify-between px-3.5 py-2 border-b border-white/12 bg-white/5">
                <span className="code-strict text-[10.5px] uppercase tracking-[0.08em] text-white/60">
                  {lang || "code"}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    void navigator.clipboard?.writeText(code);
                    setCopiedIdx(bIdx);
                    setTimeout(() => setCopiedIdx(null), 1500);
                  }}
                  className="code-strict inline-flex items-center gap-1 text-[10.5px] text-white/75 hover:text-white cursor-pointer"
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
              <pre className="code-strict p-3.5 overflow-x-auto text-[12px] leading-relaxed text-white/90">
                <code className="code-strict">{code}</code>
              </pre>
            </div>
          );
        }

        const lines = block.split("\n").filter((l) => l.trim() !== "");
        return lines.map((line, lIdx) => {
          const trimmed = line.trim();
          if (/^#+\s+/.test(trimmed)) {
            return (
              <h4
                key={`${bIdx}-${lIdx}`}
                className="font-script text-[1.9rem] text-white pt-1 leading-tight"
              >
                {renderInlineMarkdown(trimmed.replace(/^#+\s+/, ""))}
              </h4>
            );
          }
          if (/^(-|\*|\d+\.)\s+/.test(trimmed)) {
            return (
              <div key={`${bIdx}-${lIdx}`} className="flex items-start gap-3 pl-1">
                <span className="w-1.5 h-1.5 rounded-full bg-white/70 mt-3 shrink-0" />
                <p className="flex-1">{renderInlineMarkdown(trimmed.replace(/^(-|\*|\d+\.)\s+/, ""))}</p>
              </div>
            );
          }
          return <p key={`${bIdx}-${lIdx}`}>{renderInlineMarkdown(trimmed)}</p>;
        });
      })}
    </div>
  );
}

interface SpeechRecLike {
  lang: string;
  interimResults: boolean;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onend: (() => void) | null;
  onerror: (() => void) | null;
  start: () => void;
  stop: () => void;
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
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [listening, setListening] = useState(false);

  const lastNonceRef = useRef(0);
  const recRef = useRef<SpeechRecLike | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);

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
        const fullText =
          typeof data?.reply === "string" && data.reply.trim()
            ? data.reply
            : "I could not generate a reply right now — please try asking again.";
        const aiId = `a-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
        setMessages((prev) => [
          ...prev,
          { id: aiId, role: "model", text: fullText, revealedLen: 0 },
        ]);

        // Smooth typewriter reveal
        let cursor = 0;
        const step = Math.max(8, Math.ceil(fullText.length / 26));
        const tick = () => {
          cursor = Math.min(fullText.length, cursor + step);
          setMessages((prev) =>
            prev.map((m) => (m.id === aiId ? { ...m, revealedLen: cursor } : m))
          );
          if (cursor < fullText.length) {
            window.setTimeout(tick, 22);
          }
        };
        window.setTimeout(tick, 20);
      } catch {
        setMessages((prev) => [
          ...prev,
          {
            id: `e-${Date.now()}`,
            role: "model",
            text: "Connection interrupted while contacting Deducia AI. Please retry.",
          },
        ]);
      } finally {
        setLoading(false);
      }
    },
    []
  );

  useEffect(() => {
    if (!isOpen || !queuedPrompt || promptNonce <= lastNonceRef.current) return;
    lastNonceRef.current = promptNonce;
    const id = window.setTimeout(() => {
      setMode(initialMode);
      void sendPrompt(queuedPrompt, [], initialMode);
    }, 0);
    return () => window.clearTimeout(id);
  }, [isOpen, queuedPrompt, promptNonce, initialMode, sendPrompt]);

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        try { window.speechSynthesis.cancel(); } catch {}
      }
      recRef.current?.stop();
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, loading]);

  if (!isOpen) return null;

  const toggleVoiceInput = () => {
    if (typeof window === "undefined") return;
    if (listening && recRef.current) {
      recRef.current.stop();
      setListening(false);
      return;
    }
    const w = window as unknown as {
      SpeechRecognition?: new () => SpeechRecLike;
      webkitSpeechRecognition?: new () => SpeechRecLike;
    };
    const SR = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (!SR) return;
    const rec = new SR();
    rec.lang = "en-US";
    rec.interimResults = false;
    rec.onresult = (event) => {
      const spoken = event.results?.[0]?.[0]?.transcript || "";
      if (spoken) setInput((prev) => (prev ? `${prev} ${spoken}` : spoken));
    };
    rec.onend = () => setListening(false);
    rec.onerror = () => setListening(false);
    recRef.current = rec;
    setListening(true);
    rec.start();
  };

  const toggleSpeak = (id: string, text: string) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    if (speakingId === id) {
      window.speechSynthesis.cancel();
      setSpeakingId(null);
      return;
    }
    window.speechSynthesis.cancel();
    const cleaned = text.replace(/```[\s\S]*?```/g, "code block").replace(/[*_`#]/g, "");
    const utt = new SpeechSynthesisUtterance(cleaned);
    utt.onend = () => setSpeakingId(null);
    utt.onerror = () => setSpeakingId(null);
    setSpeakingId(id);
    window.speechSynthesis.speak(utt);
  };

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || loading) return;
    void sendPrompt(input, messages, mode);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Deducia AI temporary chat"
      className="fixed inset-0 z-[100] flex items-end md:items-center justify-center md:p-6"
    >
      <div
        aria-hidden="true"
        onClick={onClose}
        className="absolute inset-0 bg-black/80 backdrop-blur-xl"
      />

      {/* Pure Dark Liquid-Glass Container (Zero Portrait / Zero Human Faces) */}
      <div className="relative z-10 w-full h-[100dvh] md:h-[min(88vh,800px)] md:max-w-[960px] md:rounded-[32px] overflow-hidden flex flex-col border-0 md:border md:border-white/22 shadow-[0_40px_140px_rgba(0,0,0,0.92)] bg-[#030305]">
        {/* Animated Abstract Obsidian Liquid-Glass Nebula Backdrop */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div
            className="animate-liquid-a absolute -top-32 -left-24 w-[540px] h-[540px] rounded-full blur-[110px] opacity-35"
            style={{
              background:
                "radial-gradient(circle, rgba(255,255,255,0.22) 0%, rgba(120,140,180,0.12) 45%, transparent 72%)",
            }}
          />
          <div
            className="animate-liquid-b absolute -bottom-32 -right-20 w-[560px] h-[560px] rounded-full blur-[120px] opacity-30"
            style={{
              background:
                "radial-gradient(circle, rgba(200,210,235,0.18) 0%, rgba(80,90,115,0.12) 48%, transparent 74%)",
            }}
          />
          {/* Subtle architectural white grid overlay */}
          <div
            className="absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.6) 1px, transparent 1px)",
              backgroundSize: "64px 64px",
            }}
          />
        </div>

        {/* Frosted Header */}
        <div
          className="relative z-10 px-5 sm:px-7 pb-3.5 border-b border-white/14 bg-black/45 backdrop-blur-3xl"
          style={{ paddingTop: "max(0.9rem, env(safe-area-inset-top))" }}
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <DeduciaBrandMark size={26} showWordmark={false} />
              <h2 className="font-script text-[2rem] sm:text-[2.3rem] leading-none text-white py-0.5 truncate">
                Deducia AI
              </h2>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setMessages([]);
                  setInput("");
                }}
                aria-label="New conversation"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white flex items-center justify-center cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" strokeWidth={1.6} />
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close Deducia AI"
                className="w-9 h-9 rounded-full bg-white/14 hover:bg-white/26 border border-white/25 text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" strokeWidth={1.8} />
              </button>
            </div>
          </div>

          {/* Mode Pills + Rollout Notice */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex flex-wrap gap-1.5">
              {AI_MODES.map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMode(m)}
                  className={cn(
                    "px-3 py-1 rounded-full text-[1.02rem] transition-all cursor-pointer",
                    mode === m
                      ? "bg-white text-black font-semibold"
                      : "bg-white/8 text-white/75 border border-white/15 hover:bg-white/16 hover:text-white"
                  )}
                >
                  {m}
                </button>
              ))}
            </div>
            <a
              href="https://app.deducia.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-white/8 border border-white/18 px-3 py-1 text-[0.98rem] text-white/85 hover:text-white"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse-soft" />
              app.deducia.com rolling out
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* Messages Thread */}
        <div
          ref={scrollRef}
          className="relative z-10 flex-1 overflow-y-auto px-5 sm:px-7 py-6 space-y-6"
        >
          {messages.length === 0 && !loading && (
            <div className="h-full min-h-[260px] flex flex-col justify-end pb-4 max-w-[720px]">
              <p className="font-script text-[2.8rem] sm:text-[4rem] text-white leading-[1.02] py-1">
                Ask anything.
              </p>
              <p className="body-lead mt-2">
                Instant intelligence across software, SaaS, AI agents, code, and
                everyday ideas — speak or type below.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {QUICK_STARTERS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => void sendPrompt(q, messages, mode)}
                    className="glass-pill px-4 py-2 rounded-full text-[1.08rem] cursor-pointer text-left"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((msg, idx) => {
            const shownText =
              msg.role === "model" && typeof msg.revealedLen === "number"
                ? msg.text.slice(0, msg.revealedLen)
                : msg.text;
            return (
              <div
                key={msg.id}
                className={cn(
                  "flex flex-col",
                  msg.role === "user" ? "items-end" : "items-start"
                )}
              >
                {msg.role === "user" ? (
                  <div className="max-w-[85%] sm:max-w-[74%] bg-white text-black rounded-2xl rounded-tr-sm px-5 py-3 text-[1.2rem] font-medium leading-snug shadow-lg">
                    {msg.text}
                  </div>
                ) : (
                  <div className="w-full max-w-[96%] sm:max-w-[88%] space-y-3">
                    <div className="glass-surface rounded-2xl rounded-tl-sm px-5 py-4">
                      <div className="flex items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-white/12">
                        <span className="inline-flex items-center gap-1.5 text-[1.02rem] text-white/75">
                          <Sparkles className="w-3.5 h-3.5" />
                          Deducia AI
                        </span>
                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => toggleSpeak(msg.id, msg.text)}
                            className="inline-flex items-center gap-1 text-[0.98rem] text-white/70 hover:text-white cursor-pointer"
                          >
                            {speakingId === msg.id ? (
                              <>
                                <Square className="w-3 h-3 fill-current" /> Stop
                              </>
                            ) : (
                              <>
                                <Volume2 className="w-3.5 h-3.5" /> Listen
                              </>
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              void navigator.clipboard?.writeText(msg.text);
                              setCopiedId(msg.id);
                              setTimeout(() => setCopiedId(null), 1500);
                            }}
                            className="inline-flex items-center gap-1 text-[0.98rem] text-white/70 hover:text-white cursor-pointer"
                          >
                            {copiedId === msg.id ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-[#34d399]" /> Copied
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" /> Copy
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                      <AIMarkdownBlock content={shownText} />
                    </div>

                    {idx === messages.length - 1 && !loading && (
                      <div className="flex flex-wrap gap-2 pl-1">
                        {FOLLOW_UPS.map((chip) => (
                          <button
                            key={chip}
                            type="button"
                            onClick={() => void sendPrompt(chip, messages, mode)}
                            className="glass-pill px-3.5 py-1.5 rounded-full text-[1.02rem] cursor-pointer"
                          >
                            {chip}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}

          {loading && (
            <div className="inline-flex items-center gap-3 glass-surface rounded-2xl rounded-tl-sm px-5 py-3 text-[1.15rem] text-white/85">
              <span className="w-2.5 h-2.5 rounded-full bg-white animate-pulse-soft" />
              Composing response…
            </div>
          )}
        </div>

        {/* Bottom Glass Composer */}
        <div
          className="relative z-10 px-5 sm:px-7 pt-3 border-t border-white/14 bg-black/55 backdrop-blur-3xl"
          style={{ paddingBottom: "max(0.9rem, env(safe-area-inset-bottom))" }}
        >
          <form
            onSubmit={handleSubmit}
            className="rounded-[28px] bg-white/[0.08] border border-white/24 backdrop-blur-2xl p-2 pl-4 flex items-end gap-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.25)]"
          >
            <textarea
              rows={1}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSubmit();
                }
              }}
              placeholder="Speak or type your follow-up…"
              className="flex-1 min-h-[40px] max-h-[120px] py-1.5 bg-transparent text-[1.22rem] text-white placeholder:text-white/48 focus:outline-none resize-none"
            />
            <button
              type="button"
              onClick={toggleVoiceInput}
              aria-label={listening ? "Stop microphone" : "Voice input"}
              className={cn(
                "w-10 h-10 rounded-full border flex items-center justify-center shrink-0 transition-colors cursor-pointer",
                listening
                  ? "bg-white text-black border-white"
                  : "bg-white/10 text-white border-white/20 hover:bg-white/20"
              )}
            >
              {listening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            </button>
            <button
              type="submit"
              disabled={!input.trim() || loading}
              aria-label="Send message"
              className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center shrink-0 hover:scale-105 active:scale-95 transition-transform disabled:opacity-35 cursor-pointer"
            >
              <ArrowUp className="w-4.5 h-4.5" strokeWidth={2.2} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
