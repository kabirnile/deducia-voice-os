"use client";

import React, { useState } from "react";
import { CodeWindow } from "@/components/ui/CodeWindow";
import { API_CODE_SAMPLES } from "@/lib/content";
import { cn } from "@/lib/utils";

const SIDEBAR_SECTIONS = [
  { id: "quickstart", label: "Quickstart" },
  { id: "auth", label: "Authentication" },
  { id: "websockets", label: "Streaming TTS (WSS)" },
  { id: "agents-api", label: "Voice Agents API" },
  { id: "transcribe", label: "Realtime ASR" },
  { id: "webhooks", label: "Webhook Verification" },
  { id: "sdks", label: "SDK Installation" },
  { id: "errors", label: "Error Codes" },
];

export function DocsPortalClient() {
  const [sdkLang, setSdkLang] = useState<"typescript" | "python" | "curl">(
    "typescript"
  );

  return (
    <div className="max-w-[1280px] mx-auto border-x border-[#e5e5e5] grid grid-cols-1 lg:grid-cols-12 min-h-[calc(100vh-4rem)]">
      {/* Left Sidebar Navigation */}
      <aside className="lg:col-span-3 border-b lg:border-b-0 lg:border-r border-[#e5e5e5] bg-[#faf9f8]/70 p-6">
        <div className="lg:sticky lg:top-24 space-y-6">
          <div>
            <span className="eyebrow-mono block mb-3">API Reference v2.0</span>
            <nav className="space-y-1">
              {SIDEBAR_SECTIONS.map((sec) => (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  className="block px-3 py-2 rounded-lg text-[13.5px] text-[#4e4e4e] hover:text-[#0c0a09] hover:bg-[#ece8e4]/70 transition-colors"
                >
                  {sec.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="pt-5 border-t border-[#e5e5e5]">
            <span className="eyebrow-mono block mb-2">Preferred Language</span>
            <div className="inline-flex rounded-full bg-[#ece8e4] p-0.5">
              {(["typescript", "python", "curl"] as const).map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => setSdkLang(l)}
                  className={cn(
                    "px-2.5 py-1 rounded-full font-mono text-[11px] cursor-pointer",
                    sdkLang === l
                      ? "bg-white text-[#0c0a09] font-medium shadow-xs"
                      : "text-[#4e4e4e]"
                  )}
                >
                  {l === "typescript" ? "TS" : l === "python" ? "Py" : "cURL"}
                </button>
              ))}
            </div>
          </div>
        </div>
      </aside>

      {/* Main Documentation Prose */}
      <article className="lg:col-span-7 p-6 sm:p-10 space-y-14 bg-white">
        <section id="quickstart" className="scroll-mt-24 space-y-4">
          <span className="eyebrow-mono">Getting Started</span>
          <h1 className="display-sub text-[#0c0a09]">
            Deducia Core API Documentation
          </h1>
          <p className="body-base text-[#4e4e4e]">
            Stream expressive speech, launch WebRTC voice agents, and transcribe
            live telephony feeds with sub-75ms edge routing across Virginia,
            Mumbai, Frankfurt, Singapore, and Tokyo.
          </p>
          <CodeWindow
            title="1. Install SDK & Configure API Key"
            language="bash"
            theme="dark"
            code={
              sdkLang === "python"
                ? `pip install deducia-sdk\nexport DEDUCIA_API_KEY="ddc_live_your_key"`
                : `npm install @deducia/voice-os\nexport DEDUCIA_API_KEY="ddc_live_your_key"`
            }
          />
        </section>

        <section
          id="auth"
          className="scroll-mt-24 pt-10 border-t border-[#e5e5e5] space-y-4"
        >
          <h2 className="title-card text-[#0c0a09]">Authentication &amp; Headers</h2>
          <p className="body-base text-[#4e4e4e]">
            Authenticate every REST and WebSocket request using the{" "}
            <code className="font-mono text-[12.5px] bg-[#f5f3f1] px-1.5 py-0.5 rounded">
              x-deducia-key
            </code>{" "}
            header. Optional privacy header{" "}
            <code className="font-mono text-[12.5px] bg-[#f5f3f1] px-1.5 py-0.5 rounded">
              x-deducia-zero-retention: true
            </code>{" "}
            enforces in-memory-only processing.
          </p>
          <CodeWindow
            title="Required Headers"
            language="bash"
            theme="light"
            code={`x-deducia-key: ddc_live_xxxxxxxxxxxxxxxxxxxxxxxx
x-deducia-region: ap-south-1
x-deducia-zero-retention: true`}
          />
        </section>

        <section
          id="websockets"
          className="scroll-mt-24 pt-10 border-t border-[#e5e5e5] space-y-4"
        >
          <h2 className="title-card text-[#0c0a09]">
            Streaming Text-to-Speech (WSS /v1/voice/stream)
          </h2>
          <p className="body-base text-[#4e4e4e]">
            Open a persistent WebSocket for chunked Opus or PCM synthesis with
            inline bracketed prosody cues and sub-75ms time-to-first-audio.
          </p>
          <CodeWindow
            title="WSS wss://api.deducia.com/v1/voice/stream"
            language={sdkLang}
            theme="dark"
            code={API_CODE_SAMPLES[0][sdkLang]}
          />
        </section>

        <section
          id="agents-api"
          className="scroll-mt-24 pt-10 border-t border-[#e5e5e5] space-y-4"
        >
          <h2 className="title-card text-[#0c0a09]">
            Autonomous Voice Agents (POST /v1/agents/sessions)
          </h2>
          <p className="body-base text-[#4e4e4e]">
            Create a managed WebRTC room or attach an existing SIP trunk. Every
            session enforces semantic interruption detection and configured
            guardrail policies.
          </p>
          <CodeWindow
            title="POST https://api.deducia.com/v1/agents/sessions"
            language={sdkLang}
            theme="dark"
            code={API_CODE_SAMPLES[1][sdkLang]}
          />
        </section>

        <section
          id="transcribe"
          className="scroll-mt-24 pt-10 border-t border-[#e5e5e5] space-y-4"
        >
          <h2 className="title-card text-[#0c0a09]">
            Real-Time Speech-to-Text (WSS /v1/transcribe/live)
          </h2>
          <p className="body-base text-[#4e4e4e]">
            Stream microphone or telephony audio to receive speaker-diarized
            partial and final transcripts with word-level timestamps.
          </p>
          <CodeWindow
            title="WSS wss://api.deducia.com/v1/transcribe/live"
            language={sdkLang}
            theme="dark"
            code={API_CODE_SAMPLES[2][sdkLang]}
          />
        </section>

        <section
          id="webhooks"
          className="scroll-mt-24 pt-10 border-t border-[#e5e5e5] space-y-4"
        >
          <h2 className="title-card text-[#0c0a09]">
            Webhooks &amp; HMAC Signature Verification
          </h2>
          <p className="body-base text-[#4e4e4e]">
            Always verify{" "}
            <code className="font-mono text-[12.5px] bg-[#f5f3f1] px-1.5 py-0.5 rounded">
              x-deducia-signature
            </code>{" "}
            against the raw UTF-8 request body before executing side-effect
            backend tools.
          </p>
          <CodeWindow
            title="POST /webhooks/deducia"
            language={sdkLang}
            theme="dark"
            code={API_CODE_SAMPLES[3][sdkLang]}
          />
        </section>

        <section
          id="sdks"
          className="scroll-mt-24 pt-10 border-t border-[#e5e5e5] space-y-4"
        >
          <h2 className="title-card text-[#0c0a09]">Official SDKs</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-xl border border-[#e5e5e5] p-5 bg-[#faf9f8]">
              <span className="eyebrow-mono">TypeScript / Node 20+</span>
              <p className="font-mono text-[13px] text-[#0c0a09] mt-2">
                @deducia/voice-os
              </p>
              <p className="text-[13px] text-[#777169] mt-1">
                Zero-dependency Fetch + WebSocket client with full strict types.
              </p>
            </div>
            <div className="rounded-xl border border-[#e5e5e5] p-5 bg-[#faf9f8]">
              <span className="eyebrow-mono">Python 3.10+</span>
              <p className="font-mono text-[13px] text-[#0c0a09] mt-2">
                deducia-sdk
              </p>
              <p className="text-[13px] text-[#777169] mt-1">
                Sync and asyncio clients powered by httpx and websockets.
              </p>
            </div>
          </div>
        </section>

        <section
          id="errors"
          className="scroll-mt-24 pt-10 border-t border-[#e5e5e5] space-y-4"
        >
          <h2 className="title-card text-[#0c0a09]">HTTP &amp; WebSocket Error Codes</h2>
          <div className="overflow-x-auto rounded-xl border border-[#e5e5e5]">
            <table className="w-full text-left border-collapse text-[13.5px]">
              <thead>
                <tr className="bg-[#faf9f8] border-b border-[#e5e5e5] font-mono text-[11px] uppercase text-[#777169]">
                  <th className="px-4 py-3">Code</th>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Resolution</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e5e5e5]">
                {[
                  ["401", "invalid_api_key", "Verify x-deducia-key and scope permissions."],
                  ["403", "guardrail_blocked", "Request violated an active policy or voice consent rule."],
                  ["429", "rate_limit_exceeded", "Apply exponential backoff or raise concurrency tier."],
                  ["422", "invalid_prosody_tag", "Check supported bracketed direction tags in payload."],
                  ["503", "edge_overloaded", "Retry against alternate region (eu-central-1 / us-east-1)."],
                ].map((r) => (
                  <tr key={r[0]}>
                    <td className="px-4 py-3 font-mono font-medium text-[#0c0a09]">{r[0]}</td>
                    <td className="px-4 py-3 font-mono text-[12px] text-[#1d4ed8]">{r[1]}</td>
                    <td className="px-4 py-3 text-[#4e4e4e]">{r[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </article>

      {/* Right Rail: On This Page */}
      <aside className="hidden lg:block lg:col-span-2 border-l border-[#e5e5e5] p-6 bg-white">
        <div className="sticky top-24 space-y-3">
          <span className="eyebrow-mono block">On This Page</span>
          <ul className="space-y-2 text-[12.5px] text-[#777169]">
            {SIDEBAR_SECTIONS.map((sec) => (
              <li key={sec.id}>
                <a
                  href={`#${sec.id}`}
                  className="hover:text-[#0c0a09] transition-colors"
                >
                  {sec.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </div>
  );
}
