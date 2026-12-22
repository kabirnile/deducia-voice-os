"use client";

import React, { useState } from "react";
import { Activity, AudioLines, Bot, KeyRound, ArrowUpRight, ChevronDown, ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils";

const CALL_LOGS = [
  {
    id: "ses_9f2a81c4",
    agent: "Billing & Refund Agent",
    channel: "SIP TLS · ap-south-1",
    duration: "01:48",
    ttfa: "68ms",
    status: "Resolved",
    tool: "issue_refund()",
    transcript:
      "Caller reported a duplicate charge on INV-4821. Agent verified authorization, enforced the $250 guardrail cap, executed issue_refund() in 28ms, and dispatched email confirmation.",
  },
  {
    id: "ses_8c1d44b0",
    agent: "Appointment Concierge",
    channel: "WebRTC · us-east-1",
    duration: "01:12",
    ttfa: "64ms",
    status: "Resolved",
    tool: "lock_slot()",
    transcript:
      "Caller requested moving Friday consultation to Thursday afternoon. Agent offered 2:30 PM & 4:15 PM openings, locked slot atomically, and triggered confirmation SMS.",
  },
  {
    id: "ses_7a09e2d3",
    agent: "SaaS Technical Support",
    channel: "Web Widget · eu-central-1",
    duration: "02:34",
    ttfa: "71ms",
    status: "Resolved",
    tool: "inspect_webhook()",
    transcript:
      "Developer encountered HTTP 401 webhook signature mismatch. Agent inspected raw delivery headers and advised computing HMAC-SHA256 over the raw UTF-8 body buffer.",
  },
  {
    id: "ses_6b41c9f8",
    agent: "Real Estate Qualifier",
    channel: "SIP TLS · ap-south-1",
    duration: "01:56",
    ttfa: "72ms",
    status: "Escalated",
    tool: "sip_refer()",
    transcript:
      "Caller requested custom commercial lease terms. Agent disclosed AI status, captured requirements, and executed warm SIP REFER handoff with full summary to advisor queue.",
  },
];

const DAILY_BARS = [
  { day: "Mon", val: 58 },
  { day: "Tue", val: 72 },
  { day: "Wed", val: 65 },
  { day: "Thu", val: 84 },
  { day: "Fri", val: 92 },
  { day: "Sat", val: 48 },
  { day: "Sun", val: 61 },
];

export function TelemetryOverview({
  onNavigate,
}: {
  onNavigate: (tab: "overview" | "studio" | "agents" | "keys" | "billing") => void;
}) {
  const [expandedId, setExpandedId] = useState<string | null>(CALL_LOGS[0].id);

  return (
    <div className="space-y-6">
      {/* KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {[
          {
            label: "Audio Synthesized",
            value: "184,240",
            unit: "chars",
            delta: "+14.2%",
            icon: AudioLines,
          },
          {
            label: "Active Voice Agents",
            value: "4",
            unit: "deployed",
            delta: "All healthy",
            icon: Bot,
          },
          {
            label: "Median Edge Latency",
            value: "69ms",
            unit: "TTFA",
            delta: "ap-south-1",
            icon: Activity,
          },
          {
            label: "API Requests (24h)",
            value: "12,847",
            unit: "calls",
            delta: "99.98% 2xx",
            icon: KeyRound,
          },
        ].map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div
              key={kpi.label}
              className="rounded-2xl border border-[#e5e5e5] bg-white p-5 flex flex-col justify-between gap-4"
            >
              <div className="flex items-center justify-between">
                <span className="text-[13px] text-[#777169]">{kpi.label}</span>
                <Icon className="w-4 h-4 text-[#a8a29e]" strokeWidth={1.5} />
              </div>
              <div>
                <div className="flex items-baseline gap-1.5">
                  <span className="font-display text-[32px] font-light tracking-[-0.03em] text-[#0c0a09] leading-none">
                    {kpi.value}
                  </span>
                  <span className="font-mono text-[11px] text-[#777169]">
                    {kpi.unit}
                  </span>
                </div>
                <span className="inline-block font-mono text-[11px] text-[#047857] mt-2">
                  {kpi.delta}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Chart + Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-8 rounded-2xl border border-[#e5e5e5] bg-white p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-[16px] font-medium text-[#0c0a09]">
                Streaming Audio Volume (7d)
              </h2>
              <p className="text-[12.5px] text-[#777169] mt-0.5">
                Combined WebRTC agent minutes and TTS synthesis bursts (sandbox
                preview)
              </p>
            </div>
            <span className="font-mono text-[11px] px-2.5 py-1 rounded-full bg-[#f5f3f1] text-[#292524]">
              Flash 2.0 · 68ms
            </span>
          </div>
          <div className="h-44 flex items-end justify-between gap-3 pt-4 border-b border-[#e5e5e5] pb-2">
            {DAILY_BARS.map((bar) => (
              <div
                key={bar.day}
                className="flex-1 flex flex-col items-center justify-end gap-2 h-full"
              >
                <span className="font-mono text-[10.5px] text-[#777169]">
                  {bar.val}k
                </span>
                <div
                  className="w-full max-w-[44px] rounded-t-lg bg-[#0c0a09] hover:bg-[#2563eb] transition-colors"
                  style={{ height: `${bar.val}%` }}
                />
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-2.5 font-mono text-[11px] text-[#777169]">
            {DAILY_BARS.map((bar) => (
              <span key={bar.day} className="flex-1 text-center">
                {bar.day}
              </span>
            ))}
          </div>
        </div>

        <div className="lg:col-span-4 rounded-2xl border border-[#e5e5e5] bg-white p-6 flex flex-col justify-between gap-5">
          <div>
            <h2 className="text-[16px] font-medium text-[#0c0a09]">
              Quick Workspace Actions
            </h2>
            <p className="text-[12.5px] text-[#777169] mt-1">
              Jump straight into live tools across your Deducia runtime.
            </p>
            <div className="mt-4 space-y-2.5">
              {[
                { label: "Open Speech Studio", tab: "studio" as const },
                { label: "Configure Voice Agent", tab: "agents" as const },
                { label: "Create Scoped API Key", tab: "keys" as const },
                { label: "Adjust Monthly Spend Cap", tab: "billing" as const },
              ].map((act) => (
                <button
                  key={act.label}
                  type="button"
                  onClick={() => onNavigate(act.tab)}
                  className="w-full flex items-center justify-between px-4 py-3 rounded-xl border border-[#e5e5e5] bg-[#faf9f8] hover:bg-[#f5f3f1] text-[13.5px] text-[#0c0a09] transition-colors cursor-pointer"
                >
                  <span>{act.label}</span>
                  <ArrowUpRight className="w-4 h-4 text-[#777169]" strokeWidth={1.6} />
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-xl bg-[#f5f3f1] p-4 flex items-center justify-between">
            <div>
              <p className="eyebrow-mono">Sandbox Balance</p>
              <p className="font-mono text-[15px] font-medium text-[#0c0a09] mt-1">
                10,000 credits
              </p>
            </div>
            <span className="w-2 h-2 rounded-full bg-[#10b981]" />
          </div>
        </div>
      </div>

      {/* Recent Session Logs Table */}
      <div className="rounded-2xl border border-[#e5e5e5] bg-white overflow-hidden">
        <div className="px-6 py-4 border-b border-[#e5e5e5] flex items-center justify-between">
          <h2 className="text-[16px] font-medium text-[#0c0a09]">
            Recent Voice Agent Sessions
          </h2>
          <span className="font-mono text-[11px] text-[#777169]">
            Click a row to inspect transcript
          </span>
        </div>

        <div className="divide-y divide-[#e5e5e5]">
          {CALL_LOGS.map((log) => {
            const expanded = expandedId === log.id;
            return (
              <div key={log.id} className="bg-white">
                <button
                  type="button"
                  onClick={() => setExpandedId(expanded ? null : log.id)}
                  className="w-full px-6 py-4 flex flex-wrap items-center justify-between gap-4 text-left hover:bg-[#faf9f8] transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-[200px]">
                    <span className="font-mono text-[11.5px] text-[#777169]">
                      {log.id}
                    </span>
                    <span className="text-[14px] font-medium text-[#0c0a09]">
                      {log.agent}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-4 text-[12.5px]">
                    <span className="font-mono text-[#4e4e4e] hidden sm:inline">
                      {log.channel}
                    </span>
                    <span className="font-mono text-[#777169]">
                      {log.duration}
                    </span>
                    <span className="font-mono text-[#1d4ed8]">{log.ttfa}</span>
                    <span
                      className={cn(
                        "px-2.5 py-0.5 rounded-full font-mono text-[11px]",
                        log.status === "Resolved"
                          ? "bg-[#ecfdf5] text-[#047857]"
                          : "bg-[#fff7ed] text-[#c2410c]"
                      )}
                    >
                      {log.status}
                    </span>
                    {expanded ? (
                      <ChevronUp className="w-4 h-4 text-[#777169]" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-[#777169]" />
                    )}
                  </div>
                </button>
                {expanded && (
                  <div className="px-6 pb-4 pt-1 bg-[#faf9f8] border-t border-[#e5e5e5]/70 space-y-2">
                    <div className="font-mono text-[11px] text-[#047857]">
                      Tool Executed: {log.tool} · Guardrail verified
                    </div>
                    <p className="text-[13.5px] text-[#292524] leading-relaxed">
                      {log.transcript}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
