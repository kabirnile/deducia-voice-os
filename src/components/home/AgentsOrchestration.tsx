"use client";

import React, { useState } from "react";
import { Phone, Globe, MessageCircle, Smartphone, MessageSquare, CheckCircle2 } from "lucide-react";
import { GridSection } from "@/components/layout/GridSystem";
import { cn } from "@/lib/utils";

interface WorkflowNode {
  id: string;
  label: string;
  subtitle: string;
  latency: string;
  branch?: "A" | "B" | "C";
  schema: string;
  guardrail: string;
}

const WORKFLOW_NODES: WorkflowNode[] = [
  {
    id: "trigger",
    label: "Inbound Call / WebRTC Trigger",
    subtitle: "Caller identified · Context hydrated",
    latency: "14ms",
    schema: `{
  "event": "session.started",
  "transport": "sip_tls | webrtc",
  "region": "ap-south-1",
  "callerHash": "sha256_91c2...f0"
}`,
    guardrail: "Verify TLS/SRTP transport and hydrate only scoped non-PII session attributes.",
  },
  {
    id: "triage",
    label: "Triage & Intent Classifier",
    subtitle: "Sub-80ms turn detection · Interruption handling",
    latency: "42ms",
    schema: `{
  "node": "intent_router_v2",
  "bargeIn": "semantic_interrupt",
  "routes": ["refund", "schedule", "escalate"],
  "confidence": 0.96
}`,
    guardrail: "Treat raw caller transcripts as untrusted data before routing to tool nodes.",
  },
  {
    id: "refund",
    label: "Verify Account & Execute Refund Tool",
    subtitle: "POST /api/orders/refund · Policy Guardrail Passed",
    latency: "29ms",
    branch: "A",
    schema: `{
  "tool": "issue_refund",
  "args": { "invoiceId": "INV-4821", "amount": 49 },
  "policyCheck": "within_250_usd_cap",
  "status": "approved"
}`,
    guardrail: "Hard deterministic ceiling of $250 per call; higher values trigger step-up review.",
  },
  {
    id: "schedule",
    label: "Schedule Appointment / CRM Sync",
    subtitle: "Calendar lock · Confirmation SMS dispatched",
    latency: "34ms",
    branch: "B",
    schema: `{
  "tool": "lock_calendar_slot",
  "slot": "2026-12-24T14:30:00+05:30",
  "smsDispatched": true,
  "conflictCheck": "atomic_pass"
}`,
    guardrail: "Atomic DB locking prevents double-booking across concurrent voice agents.",
  },
  {
    id: "escalate",
    label: "Warm Human Escalation",
    subtitle: "Full transcript + sentiment handoff via SIP REFER",
    latency: "18ms",
    branch: "C",
    schema: `{
  "action": "sip_refer",
  "queue": "tier2_billing_specialist",
  "sentimentScore": 0.42,
  "attachTranscript": true
}`,
    guardrail: "Escalate immediately on distress cues, repeated retries, or explicit user request.",
  },
];

const CHANNELS = [
  {
    id: "sip",
    label: "Phone / SIP",
    icon: Phone,
    snippet: `sip:agent-billing@edge.deducia.com;transport=tls`,
    note: "Connect Twilio, Telnyx, Plivo, or your enterprise SBC in under 2 minutes.",
  },
  {
    id: "web",
    label: "Web Widget",
    icon: Globe,
    snippet: `<script src="https://cdn.deducia.com/widget.js" data-agent="agt_prod_01" />`,
    note: "Drop a floating feather-light WebRTC voice orb onto any web application.",
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    icon: MessageCircle,
    snippet: `deducia.channels.attach({ type: "whatsapp_voice", agentId: "agt_prod_01" })`,
    note: "Unified voice notes and conversational replies sharing one agent state graph.",
  },
  {
    id: "mobile",
    label: "Mobile SDK",
    icon: Smartphone,
    snippet: `await DeduciaSession.join({ token, echoCancellation: true })`,
    note: "Native iOS & Android audio session handling with Bluetooth headset recovery.",
  },
  {
    id: "sms",
    label: "SMS",
    icon: MessageSquare,
    snippet: `deducia.hooks.on("call.ended", sendSmsSummary)`,
    note: "Follow up completed voice calls automatically with receipts or booking links.",
  },
];

export function AgentsOrchestration() {
  const [activeNodeId, setActiveNodeId] = useState("refund");
  const [activeChannelId, setActiveChannelId] = useState("sip");

  const activeNode =
    WORKFLOW_NODES.find((n) => n.id === activeNodeId) || WORKFLOW_NODES[2];
  const activeChannel =
    CHANNELS.find((c) => c.id === activeChannelId) || CHANNELS[0];

  return (
    <GridSection theme="light">
      <div className="max-w-[720px] mb-12 md:mb-16">
        <span className="eyebrow-mono">02 / Deducia Agents</span>
        <h2 className="display-section text-[#0c0a09] mt-3">
          Deploy agents that listen, reason, and take verified action.
        </h2>
        <p className="body-lead text-[#4e4e4e] mt-4">
          Configure voice, system prompts, knowledge bases, compliance
          guardrails, and deterministic tool workflows from one visual control
          plane.
        </p>
      </div>

      {/* 2-Column Interactive Frame */}
      <div className="rounded-2xl border border-[#e5e5e5] bg-white overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#e5e5e5] shadow-[rgba(0,0,0,0.03)_0px_8px_24px_-6px]">
        {/* Left: Interactive Node Workflow Canvas */}
        <div className="lg:col-span-6 p-6 sm:p-8 bg-[#faf9f8]/70">
          <div className="flex items-center justify-between mb-6">
            <span className="eyebrow-mono">Deterministic Workflow Graph</span>
            <span className="font-mono text-[11px] text-[#777169]">
              Click any node to inspect
            </span>
          </div>

          <div className="space-y-0">
            {/* Primary spine nodes */}
            {WORKFLOW_NODES.slice(0, 2).map((node) => {
              const active = node.id === activeNodeId;
              return (
                <div key={node.id}>
                  <button
                    type="button"
                    onClick={() => setActiveNodeId(node.id)}
                    className={cn(
                      "w-full text-left p-4 rounded-xl border transition-all cursor-pointer",
                      active
                        ? "border-[#0c0a09] bg-white shadow-[0_4px_14px_rgba(0,0,0,0.06)]"
                        : "border-[#e5e5e5] bg-white hover:border-[#bdbdbd]"
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[14px] font-medium text-[#0c0a09]">
                        {node.label}
                      </span>
                      <span className="font-mono text-[11px] px-2 py-0.5 rounded-full bg-[#f5f3f1] text-[#292524]">
                        {node.latency}
                      </span>
                    </div>
                    <p className="text-[12.5px] text-[#777169] mt-1">
                      {node.subtitle}
                    </p>
                  </button>
                  <div className="flex justify-center py-1">
                    <span className="w-px h-5 border-l border-dashed border-[#a8a29e]" />
                  </div>
                </div>
              );
            })}

            {/* Branching Row */}
            <div className="pl-4 border-l border-dashed border-[#a8a29e] space-y-2.5 ml-4">
              {WORKFLOW_NODES.slice(2).map((node) => {
                const active = node.id === activeNodeId;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setActiveNodeId(node.id)}
                    className={cn(
                      "relative w-full text-left p-3.5 rounded-xl border transition-all cursor-pointer",
                      active
                        ? "border-[#1d4ed8] bg-[#eff6ff]/50 shadow-xs"
                        : "border-[#e5e5e5] bg-white hover:border-[#bdbdbd]"
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className="hidden sm:block absolute -left-4 top-1/2 w-4 border-t border-dashed border-[#a8a29e]"
                    />
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex items-center gap-2 min-w-0">
                        <span className="font-mono text-[10px] uppercase px-1.5 py-0.5 rounded bg-[#f5f3f1] text-[#4e4e4e] shrink-0">
                          Branch {node.branch}
                        </span>
                        <span className="text-[13.5px] font-medium text-[#0c0a09] truncate">
                          {node.label}
                        </span>
                      </span>
                      <span className="font-mono text-[11px] text-[#777169] shrink-0">
                        {node.latency}
                      </span>
                    </div>
                    <p className="text-[12px] text-[#777169] mt-1">
                      {node.subtitle}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected Node JSON Schema Inspector */}
          <div className="mt-6 rounded-xl bg-[#0c0a09] border border-white/[0.12] p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-white/55">
                Node Contract · {activeNode.id}
              </span>
              <span className="font-mono text-[10.5px] text-[#34d399]">
                validated
              </span>
            </div>
            <pre className="font-mono text-[11.5px] leading-[1.6] text-[#e7e5e4] overflow-x-auto">
              <code>{activeNode.schema}</code>
            </pre>
            <p className="mt-3 pt-2.5 border-t border-white/[0.1] text-[12px] text-white/65">
              Guardrail: {activeNode.guardrail}
            </p>
          </div>
        </div>

        {/* Right: Omnichannel Switcher & Live Telemetry Card */}
        <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-7">
          <div>
            <span className="eyebrow-mono">Omnichannel Deployment</span>
            <div className="flex flex-wrap gap-1.5 mt-3">
              {CHANNELS.map((ch) => {
                const Icon = ch.icon;
                const active = ch.id === activeChannelId;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => setActiveChannelId(ch.id)}
                    className={cn(
                      "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[12.5px] transition-colors cursor-pointer",
                      active
                        ? "bg-[#0c0a09] text-white"
                        : "bg-[#f5f3f1] text-[#4e4e4e] hover:bg-[#ece8e4]"
                    )}
                  >
                    <Icon className="w-3.5 h-3.5" strokeWidth={1.6} />
                    {ch.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 rounded-xl border border-[#e5e5e5] bg-[#faf9f8] p-4">
              <p className="font-mono text-[12px] text-[#0c0a09] break-all">
                {activeChannel.snippet}
              </p>
              <p className="text-[12.5px] text-[#777169] mt-2">
                {activeChannel.note}
              </p>
            </div>
          </div>

          {/* Live Performance Telemetry Card */}
          <div className="rounded-xl border border-[#e5e5e5] bg-white p-5 space-y-5">
            <div className="flex items-center justify-between">
              <span className="eyebrow-mono">Reference Production Telemetry</span>
              <span className="inline-flex items-center gap-1 font-mono text-[10.5px] text-[#047857]">
                <CheckCircle2 className="w-3 h-3" strokeWidth={1.8} />
                Zero Policy Violations
              </span>
            </div>

            <div className="grid grid-cols-3 gap-3 divide-x divide-[#e5e5e5]">
              <div>
                <p className="font-display text-[26px] font-light tracking-[-0.03em] text-[#0c0a09] leading-none">
                  86.4%
                </p>
                <p className="text-[11.5px] text-[#777169] mt-1.5">
                  Resolution target
                </p>
              </div>
              <div className="pl-3">
                <p className="font-display text-[26px] font-light tracking-[-0.03em] text-[#0c0a09] leading-none">
                  71ms
                </p>
                <p className="text-[11.5px] text-[#777169] mt-1.5">
                  Median TTFA
                </p>
              </div>
              <div className="pl-3">
                <p className="font-display text-[26px] font-light tracking-[-0.03em] text-[#0c0a09] leading-none">
                  0
                </p>
                <p className="text-[11.5px] text-[#777169] mt-1.5">
                  Policy breaches
                </p>
              </div>
            </div>

            {/* Minimal Editorial Spline Chart */}
            <div className="pt-2">
              <svg
                viewBox="0 0 380 96"
                className="w-full h-24"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="resGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2563eb" stopOpacity="0.16" />
                    <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <line x1="0" y1="24" x2="380" y2="24" stroke="#f0f0f0" />
                <line x1="0" y1="54" x2="380" y2="54" stroke="#f0f0f0" />
                <line x1="0" y1="84" x2="380" y2="84" stroke="#e5e5e5" />
                <path
                  d="M0,74 C45,68 85,58 130,52 C175,46 215,34 260,28 C305,22 340,20 380,16 L380,84 L0,84 Z"
                  fill="url(#resGrad)"
                />
                <path
                  d="M0,74 C45,68 85,58 130,52 C175,46 215,34 260,28 C305,22 340,20 380,16"
                  fill="none"
                  stroke="#0c0a09"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
              <div className="flex justify-between font-mono text-[10px] text-[#a8a29e]">
                <span>00:00 UTC</span>
                <span>08:00 UTC</span>
                <span>16:00 UTC</span>
                <span>24:00 UTC</span>
              </div>
            </div>

            {/* Transcript excerpt */}
            <div className="border-t border-[#e5e5e5] pt-4 space-y-2 text-[12.5px]">
              <div className="flex items-start gap-2">
                <span className="font-mono text-[10px] uppercase text-[#777169] w-12 shrink-0 pt-0.5">
                  Caller
                </span>
                <span className="text-[#292524]">
                  Can you confirm the duplicate charge reversal?
                </span>
              </div>
              <div className="flex items-start gap-2">
                <span className="font-mono text-[10px] uppercase text-[#1d4ed8] w-12 shrink-0 pt-0.5">
                  Tool
                </span>
                <span className="font-mono text-[11px] text-[#047857]">
                  issue_refund(INV-4821) → 200 OK · 28ms
                </span>
              </div>
              <div className="flex items-start gap-2">
                <span className="font-mono text-[10px] uppercase text-[#0c0a09] w-12 shrink-0 pt-0.5">
                  Agent
                </span>
                <span className="text-[#0c0a09]">
                  Confirmed — $49 has been reversed and your receipt is sent.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </GridSection>
  );
}
