"use client";

import React, { useState } from "react";
import { Plus, Trash2, PhoneCall, Send, CheckCircle2 } from "lucide-react";
import { VOICE_PERSONAS } from "@/lib/content";
import { audioEngine } from "@/lib/audioEngine";
import { cn } from "@/lib/utils";

export function AgentBuilderPanel() {
  const [name, setName] = useState("Inbound Billing Concierge");
  const [voiceId, setVoiceId] = useState("aria");
  const [greeting, setGreeting] = useState(
    "Hello, I am an AI voice assistant for Deducia Billing. How can I help you today?"
  );
  const [prompt, setPrompt] = useState(
    "Be concise, warm, and factual. Always verify invoice ownership before executing refund webhooks. Never promise exceptions above $250 without escalating to a specialist."
  );
  const [knowledge, setKnowledge] = useState(
    "Refund Policy: Standard duplicate authorizations are reversed automatically within 24h. Enterprise SLA escalation runs 24/7 via SIP REFER."
  );
  const [webhooks, setWebhooks] = useState([
    "https://api.example.com/webhooks/lookup-invoice",
    "https://api.example.com/webhooks/issue-refund",
  ]);
  const [newHook, setNewHook] = useState("");
  const [guardrails, setGuardrails] = useState({
    requireDisclosure: true,
    zeroRetention: true,
    blockSecrets: true,
    autoEscalate: true,
  });
  const [savedNotice, setSavedNotice] = useState(false);

  // Test call drawer state
  const [simMessages, setSimMessages] = useState<
    Array<{ role: "agent" | "user" | "tool"; text: string }>
  >([]);
  const [simInput, setSimInput] = useState("");

  const handleAddHook = () => {
    const trimmed = newHook.trim();
    if (!trimmed.startsWith("http")) return;
    setWebhooks((prev) => [...prev, trimmed]);
    setNewHook("");
  };

  const handleStartSim = () => {
    setSimMessages([
      { role: "agent", text: greeting },
    ]);
    audioEngine.speak(greeting, voiceId, { speed: 1.0, expressiveness: 0.55 });
  };

  const handleSendSim = (e: React.FormEvent) => {
    e.preventDefault();
    const txt = simInput.trim();
    if (!txt) return;
    setSimInput("");
    const reply = `[${name}] I verified your request against ${knowledge.slice(0, 48)}... All guardrails passed.`;
    setSimMessages((prev) => [
      ...prev,
      { role: "user", text: txt },
      {
        role: "tool",
        text: `${webhooks[0] || "policy_check()"} → 200 OK · 26ms`,
      },
      { role: "agent", text: reply },
    ]);
    audioEngine.speak(reply, voiceId, { speed: 1.02, expressiveness: 0.55 });
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
      {/* Configuration Form */}
      <div className="xl:col-span-7 rounded-2xl border border-[#e5e5e5] bg-white p-6 space-y-5">
        <div className="flex items-center justify-between border-b border-[#e5e5e5] pb-4">
          <div>
            <h2 className="text-[17px] font-medium text-[#0c0a09]">
              Agent Configuration
            </h2>
            <p className="text-[12.5px] text-[#777169]">
              Edit prompt, attached webhooks, and deterministic guardrails.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setSavedNotice(true);
              setTimeout(() => setSavedNotice(false), 2000);
            }}
            className="h-9 px-4 rounded-full bg-[#000000] text-white text-[13px] cursor-pointer"
          >
            {savedNotice ? "Saved Draft ✓" : "Save Blueprint"}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="agt-name" className="block eyebrow-mono mb-1.5">
              Agent Name
            </label>
            <input
              id="agt-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full h-10 rounded-lg border border-[#e5e5e5] px-3 text-[13.5px] text-[#0c0a09]"
            />
          </div>
          <div>
            <label htmlFor="agt-voice" className="block eyebrow-mono mb-1.5">
              Voice Persona
            </label>
            <select
              id="agt-voice"
              value={voiceId}
              onChange={(e) => setVoiceId(e.target.value)}
              className="w-full h-10 rounded-lg border border-[#e5e5e5] px-3 text-[13.5px] text-[#0c0a09] bg-white"
            >
              {VOICE_PERSONAS.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.name} — {v.style} ({v.latencyLabel})
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="agt-greeting" className="block eyebrow-mono mb-1.5">
            Opening Greeting
          </label>
          <input
            id="agt-greeting"
            type="text"
            value={greeting}
            onChange={(e) => setGreeting(e.target.value)}
            className="w-full h-10 rounded-lg border border-[#e5e5e5] px-3 text-[13.5px] text-[#0c0a09]"
          />
        </div>

        <div>
          <label htmlFor="agt-prompt" className="block eyebrow-mono mb-1.5">
            System Prompt
          </label>
          <textarea
            id="agt-prompt"
            rows={3}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            className="w-full rounded-lg border border-[#e5e5e5] p-3 text-[13.5px] text-[#0c0a09] leading-relaxed"
          />
        </div>

        <div>
          <label htmlFor="agt-kb" className="block eyebrow-mono mb-1.5">
            Grounded Knowledge Snippet
          </label>
          <textarea
            id="agt-kb"
            rows={2}
            value={knowledge}
            onChange={(e) => setKnowledge(e.target.value)}
            className="w-full rounded-lg border border-[#e5e5e5] p-3 text-[13.5px] text-[#0c0a09] leading-relaxed"
          />
        </div>

        {/* Tool Webhooks */}
        <div>
          <span className="block eyebrow-mono mb-2">Tool Webhooks</span>
          <div className="space-y-2 mb-2.5">
            {webhooks.map((hook, i) => (
              <div
                key={i}
                className="flex items-center justify-between gap-2 rounded-lg border border-[#e5e5e5] bg-[#faf9f8] px-3 py-2 font-mono text-[11.5px] text-[#292524]"
              >
                <span className="truncate">{hook}</span>
                <button
                  type="button"
                  onClick={() =>
                    setWebhooks((prev) => prev.filter((_, idx) => idx !== i))
                  }
                  className="text-[#a8a29e] hover:text-[#dc2626] cursor-pointer"
                  aria-label="Remove webhook"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
          <div className="flex gap-2">
            <input
              type="url"
              value={newHook}
              onChange={(e) => setNewHook(e.target.value)}
              placeholder="https://your-api.com/tools/action"
              className="flex-1 h-9 rounded-lg border border-[#e5e5e5] px-3 font-mono text-[12px]"
            />
            <button
              type="button"
              onClick={handleAddHook}
              className="inline-flex items-center gap-1 h-9 px-3.5 rounded-lg bg-[#f5f3f1] text-[12.5px] text-[#0c0a09] hover:bg-[#ece8e4] cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              Add
            </button>
          </div>
        </div>

        {/* Guardrail Toggles */}
        <div className="pt-4 border-t border-[#e5e5e5]">
          <span className="block eyebrow-mono mb-3">Deterministic Guardrails</span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {[
              { key: "requireDisclosure" as const, label: "Require AI disclosure greeting" },
              { key: "zeroRetention" as const, label: "Zero-retention audio mode" },
              { key: "blockSecrets" as const, label: "Mask PAN / CVV / secrets" },
              { key: "autoEscalate" as const, label: "Escalate on distress signal" },
            ].map((g) => (
              <button
                key={g.key}
                type="button"
                onClick={() =>
                  setGuardrails((prev) => ({ ...prev, [g.key]: !prev[g.key] }))
                }
                className={cn(
                  "flex items-center gap-2.5 p-3 rounded-xl border text-left text-[13px] cursor-pointer transition-colors",
                  guardrails[g.key]
                    ? "border-[#047857]/35 bg-[#ecfdf5]/60 text-[#065f46]"
                    : "border-[#e5e5e5] bg-white text-[#777169]"
                )}
              >
                <CheckCircle2 className="w-4 h-4 shrink-0" strokeWidth={1.7} />
                <span>{g.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Test Call Simulator */}
      <div className="xl:col-span-5 rounded-2xl border border-[#e5e5e5] bg-white p-6 flex flex-col justify-between min-h-[520px]">
        <div>
          <div className="flex items-center justify-between pb-4 border-b border-[#e5e5e5]">
            <div>
              <h2 className="text-[16px] font-medium text-[#0c0a09]">
                Simulate Voice Call
              </h2>
              <p className="font-mono text-[11px] text-[#777169] mt-0.5">
                {name} · {voiceId}
              </p>
            </div>
            <button
              type="button"
              onClick={handleStartSim}
              className="inline-flex items-center gap-1.5 h-9 px-4 rounded-full bg-[#000000] text-white text-[12.5px] cursor-pointer"
            >
              <PhoneCall className="w-3.5 h-3.5" strokeWidth={1.6} />
              Start Test
            </button>
          </div>

          <div className="mt-4 space-y-3 max-h-[340px] overflow-y-auto pr-1">
            {simMessages.length === 0 ? (
              <p className="text-[13.5px] text-[#777169] text-center py-16">
                Click <strong>Start Test</strong> to audition your opening
                greeting and send test caller utterances.
              </p>
            ) : (
              simMessages.map((m, i) => (
                <div
                  key={i}
                  className={cn(
                    "rounded-xl px-3.5 py-2.5 text-[13px] leading-relaxed",
                    m.role === "user"
                      ? "bg-[#f5f3f1] text-[#0c0a09] ml-8"
                      : m.role === "tool"
                      ? "bg-[#ecfdf5] border border-[#a7f3d0] text-[#065f46] font-mono text-[11px]"
                      : "bg-white border border-[#e5e5e5] text-[#0c0a09] mr-8"
                  )}
                >
                  {m.text}
                </div>
              ))
            )}
          </div>
        </div>

        <form
          onSubmit={handleSendSim}
          className="pt-4 border-t border-[#e5e5e5] flex gap-2 mt-4"
        >
          <input
            type="text"
            value={simInput}
            onChange={(e) => setSimInput(e.target.value)}
            placeholder="Say something to your agent..."
            className="flex-1 h-10 rounded-full border border-[#e5e5e5] bg-[#faf9f8] px-4 text-[13px]"
          />
          <button
            type="submit"
            className="h-10 px-4 rounded-full bg-[#000000] text-white inline-flex items-center gap-1.5 text-[13px] cursor-pointer"
          >
            <Send className="w-3.5 h-3.5" strokeWidth={1.6} />
          </button>
        </form>
      </div>
    </div>
  );
}
