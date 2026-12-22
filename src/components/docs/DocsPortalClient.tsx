"use client";

import React, { useState } from "react";
import { CodeWindow } from "@/components/ui/CodeWindow";
import { API_CODE_SAMPLES } from "@/lib/content";
import { cn } from "@/lib/utils";

const SECTIONS = [
  { id: "quickstart", label: "Quickstart" },
  { id: "auth", label: "Authentication" },
  { id: "websockets", label: "Streaming Audio (WSS)" },
  { id: "agents-api", label: "AI Agents API" },
  { id: "webhooks", label: "Webhook Signatures" },
];

export function DocsPortalClient() {
  const [sdkLang, setSdkLang] = useState<"typescript" | "python" | "curl">("typescript");

  return (
    <div className="max-w-[1280px] mx-auto border-x border-white/[0.11] grid grid-cols-1 lg:grid-cols-12">
      <aside className="lg:col-span-3 border-b lg:border-b-0 lg:border-r border-white/[0.11] bg-[#050507] p-6">
        <div className="lg:sticky lg:top-24 space-y-5">
          <span className="eyebrow-mono block">Documentation</span>
          <nav className="space-y-1">
            {SECTIONS.map((sec) => (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                className="block px-3.5 py-2 rounded-xl text-[1.16rem] text-white/75 hover:text-white hover:bg-white/[0.08]"
              >
                {sec.label}
              </a>
            ))}
          </nav>
          <div className="pt-4 border-t border-white/[0.12] flex gap-1.5">
            {(["typescript", "python", "curl"] as const).map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setSdkLang(l)}
                className={cn(
                  "code-strict px-3 py-1 rounded-full text-[11px] cursor-pointer",
                  sdkLang === l ? "bg-white text-black font-semibold" : "glass-pill"
                )}
              >
                {l === "typescript" ? "TS" : l === "python" ? "Py" : "cURL"}
              </button>
            ))}
          </div>
        </div>
      </aside>

      <article className="lg:col-span-9 p-6 sm:p-10 space-y-12 bg-[#000000]">
        <section id="quickstart" className="scroll-mt-24 space-y-4">
          <span className="eyebrow-mono">Getting Started</span>
          <h1 className="display-section">Deducia Core Docs.</h1>
          <p className="body-lead">
            Integrate software runtimes, SaaS workflows, AI agents, and optional
            audio streams cleanly with minimal SDK boilerplate.
          </p>
          <CodeWindow
            title="Install SDK"
            language="bash"
            code={
              sdkLang === "python"
                ? `pip install deducia-sdk\nexport DEDUCIA_API_KEY="ddc_live_your_key"`
                : `npm install @deducia/sdk\nexport DEDUCIA_API_KEY="ddc_live_your_key"`
            }
          />
        </section>

        <section id="auth" className="scroll-mt-24 pt-8 border-t border-white/[0.11] space-y-4">
          <h2 className="display-sub">Authentication Headers</h2>
          <CodeWindow
            title="Headers"
            language="bash"
            code={`x-deducia-key: ddc_live_xxxxxxxxxxxxxxxx\nx-deducia-region: ap-south-1\nx-deducia-zero-retention: true`}
          />
        </section>

        <section id="websockets" className="scroll-mt-24 pt-8 border-t border-white/[0.11] space-y-4">
          <h2 className="display-sub">Streaming Audio Module</h2>
          <CodeWindow title="WSS /v1/voice/stream" language={sdkLang} code={API_CODE_SAMPLES[0][sdkLang]} />
        </section>

        <section id="agents-api" className="scroll-mt-24 pt-8 border-t border-white/[0.11] space-y-4">
          <h2 className="display-sub">Autonomous Agents API</h2>
          <CodeWindow title="POST /v1/agents/sessions" language={sdkLang} code={API_CODE_SAMPLES[1][sdkLang]} />
        </section>

        <section id="webhooks" className="scroll-mt-24 pt-8 border-t border-white/[0.11] space-y-4">
          <h2 className="display-sub">Signed Webhook Verification</h2>
          <CodeWindow title="POST /webhooks/deducia" language={sdkLang} code={API_CODE_SAMPLES[3][sdkLang]} />
        </section>
      </article>
    </div>
  );
}
