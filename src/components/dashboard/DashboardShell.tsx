"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  LayoutGrid,
  AudioLines,
  Bot,
  KeyRound,
  CreditCard,
  ArrowLeft,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";
import { DeduciaBrandMark } from "@/components/brand/DeduciaBrandMark";
import { TelemetryOverview } from "@/components/dashboard/TelemetryOverview";
import { SpeechSynthesisStudio } from "@/components/dashboard/SpeechSynthesisStudio";
import { AgentBuilderPanel } from "@/components/dashboard/AgentBuilderPanel";
import { ApiKeysManager } from "@/components/dashboard/ApiKeysManager";
import { ButtonLink } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

type DashboardTab = "overview" | "studio" | "agents" | "keys" | "billing";

const NAV_ITEMS: Array<{
  id: DashboardTab;
  label: string;
  desc: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
}> = [
  {
    id: "overview",
    label: "Overview & Telemetry",
    desc: "Usage metrics, regional latency, and session replay logs",
    icon: LayoutGrid,
  },
  {
    id: "studio",
    label: "Voice OS Studio",
    desc: "Synthesize directed speech with prosody tags & sliders",
    icon: AudioLines,
  },
  {
    id: "agents",
    label: "Agent Builder",
    desc: "Configure prompts, webhooks, guardrails & test calls",
    icon: Bot,
  },
  {
    id: "keys",
    label: "API Keys & Webhooks",
    desc: "Manage scoped keys and rate limit quotas",
    icon: KeyRound,
  },
  {
    id: "billing",
    label: "Billing & Limits",
    desc: "Pay-as-you-go metering, spend caps & invoices",
    icon: CreditCard,
  },
];

export function DashboardShell() {
  const [activeTab, setActiveTab] = useState<DashboardTab>("overview");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [spendCap, setSpendCap] = useState(150);

  const currentMeta =
    NAV_ITEMS.find((n) => n.id === activeTab) || NAV_ITEMS[0];

  return (
    <div className="min-h-screen flex bg-[#f5f5f5] text-[#0c0a09]">
      {/* Left Collapsible Sidebar */}
      <aside
        className={cn(
          "bg-[#faf9f8] border-r border-[#e5e5e5] flex flex-col justify-between transition-all duration-200 shrink-0",
          sidebarOpen ? "w-[248px]" : "w-[68px]"
        )}
      >
        <div>
          <div className="h-16 px-4 border-b border-[#e5e5e5] flex items-center justify-between gap-2">
            <Link href="/" className="min-w-0">
              <DeduciaBrandMark size={24} showWordmark={sidebarOpen} />
            </Link>
            <button
              type="button"
              onClick={() => setSidebarOpen((o) => !o)}
              className="p-1.5 rounded-lg hover:bg-[#ece8e4] text-[#777169] cursor-pointer"
              aria-label="Toggle sidebar"
            >
              {sidebarOpen ? (
                <PanelLeftClose className="w-4 h-4" strokeWidth={1.6} />
              ) : (
                <PanelLeftOpen className="w-4 h-4" strokeWidth={1.6} />
              )}
            </button>
          </div>

          {sidebarOpen && (
            <div className="px-4 py-3 border-b border-[#e5e5e5]">
              <span className="eyebrow-mono block text-[10px]">Workspace</span>
              <span className="block text-[13px] font-medium text-[#0c0a09] mt-0.5 truncate">
                Deducia Production · Main
              </span>
            </div>
          )}

          <nav className="p-3 space-y-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={cn(
                    "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13.5px] transition-colors cursor-pointer",
                    active
                      ? "bg-[#0c0a09] text-white font-medium"
                      : "text-[#4e4e4e] hover:bg-[#ece8e4]/70 hover:text-[#0c0a09]"
                  )}
                  title={item.label}
                >
                  <Icon className="w-4 h-4 shrink-0" strokeWidth={1.6} />
                  {sidebarOpen && <span className="truncate">{item.label}</span>}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-3 border-t border-[#e5e5e5]">
          <Link
            href="/"
            className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-[13px] text-[#4e4e4e] hover:bg-[#ece8e4]/70 hover:text-[#0c0a09] transition-colors"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" strokeWidth={1.6} />
            {sidebarOpen && <span>Back to Website</span>}
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="h-16 px-5 sm:px-8 bg-white border-b border-[#e5e5e5] flex items-center justify-between gap-4">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-[13px] text-[#777169]">
              <span className="hidden sm:inline">Studio</span>
              <span className="hidden sm:inline">/</span>
              <span className="font-medium text-[#0c0a09] truncate">
                {currentMeta.label}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="px-3 py-1 rounded-full bg-[#f5f3f1] border border-black/[0.06] font-mono text-[11.5px] text-[#292524]">
              10,000 Sandbox Credits
            </span>
            <Link
              href="/login"
              className="hidden sm:inline-flex items-center h-8 px-3 rounded-full border border-[#e5e5e5] text-[12.5px] text-[#292524] hover:bg-[#faf9f8]"
            >
              Switch Account
            </Link>
          </div>
        </header>

        <main className="flex-1 p-5 sm:p-8 max-w-[1220px] w-full mx-auto">
          <div className="mb-6">
            <h1 className="display-sub text-[#0c0a09]">{currentMeta.label}</h1>
            <p className="text-[14px] text-[#777169] mt-1">{currentMeta.desc}</p>
          </div>

          {activeTab === "overview" && (
            <TelemetryOverview onNavigate={setActiveTab} />
          )}
          {activeTab === "studio" && <SpeechSynthesisStudio />}
          {activeTab === "agents" && <AgentBuilderPanel />}
          {activeTab === "keys" && <ApiKeysManager />}
          {activeTab === "billing" && (
            <div className="space-y-5">
              <div className="rounded-2xl border border-[#e5e5e5] bg-white p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <span className="eyebrow-mono">Active Plan</span>
                  <h2 className="display-sub text-[#0c0a09] mt-2">
                    Developer Pay-As-You-Go
                  </h2>
                  <p className="text-[14px] text-[#4e4e4e] mt-2 leading-relaxed">
                    Zero base commitment. Metered strictly per character
                    synthesized and per active voice agent minute.
                  </p>
                  <div className="mt-5">
                    <ButtonLink href="/pricing" variant="secondary-white" size="sm">
                      Compare Plans
                    </ButtonLink>
                  </div>
                </div>
                <div className="rounded-xl bg-[#faf9f8] border border-[#e5e5e5] p-5 space-y-4">
                  <div className="flex justify-between text-[13px]">
                    <span className="text-[#292524] font-medium">
                      Monthly Spend Cap
                    </span>
                    <span className="font-mono text-[#0c0a09] font-medium">
                      ${spendCap}.00 / mo
                    </span>
                  </div>
                  <input
                    type="range"
                    aria-label="Monthly spend cap"
                    className="deducia-slider w-full"
                    min={25}
                    max={1000}
                    step={25}
                    value={spendCap}
                    onChange={(e) => setSpendCap(Number(e.target.value))}
                  />
                  <p className="text-[12px] text-[#777169]">
                    Alerts trigger at 75% and 90% utilization. Hard cutoff
                    prevents unexpected invoice spikes.
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-[#e5e5e5] bg-white overflow-hidden">
                <div className="px-6 py-4 border-b border-[#e5e5e5]">
                  <h3 className="text-[15px] font-medium text-[#0c0a09]">
                    Invoice History
                  </h3>
                </div>
                <div className="divide-y divide-[#e5e5e5] text-[13.5px]">
                  {[
                    { inv: "INV-2026-12", period: "Dec 2026 (Sandbox)", amount: "$0.00", status: "Paid" },
                    { inv: "INV-2026-11", period: "Nov 2026 (Sandbox)", amount: "$0.00", status: "Paid" },
                  ].map((row) => (
                    <div
                      key={row.inv}
                      className="px-6 py-4 flex items-center justify-between gap-4"
                    >
                      <span className="font-mono text-[12px] text-[#0c0a09]">
                        {row.inv}
                      </span>
                      <span className="text-[#4e4e4e]">{row.period}</span>
                      <span className="font-mono text-[#0c0a09]">
                        {row.amount}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-[#ecfdf5] text-[#047857] font-mono text-[11px]">
                        {row.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
