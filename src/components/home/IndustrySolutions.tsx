"use client";

import React, { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { GridSection } from "@/components/layout/GridSystem";
import { ButtonLink } from "@/components/ui/Button";
import { INDUSTRY_SOLUTIONS } from "@/lib/content";
import { cn } from "@/lib/utils";

export function IndustrySolutions() {
  const [selectedId, setSelectedId] = useState(INDUSTRY_SOLUTIONS[0].id);
  const current =
    INDUSTRY_SOLUTIONS.find((s) => s.id === selectedId) || INDUSTRY_SOLUTIONS[0];

  return (
    <GridSection theme="subtle">
      <div className="mb-10 md:mb-12">
        <span className="eyebrow-mono">05 / Solutions &amp; Reference Blueprints</span>
        <h2 className="display-section text-[#0c0a09] mt-3 max-w-[700px]">
          Voice OS &amp; agents built for mission-critical workflows.
        </h2>
      </div>

      {/* Category Filter Rail */}
      <div className="flex flex-wrap gap-1.5 rounded-2xl sm:rounded-full bg-[#ece9e5]/85 p-1.5 border border-black/[0.04] w-fit mb-8">
        {INDUSTRY_SOLUTIONS.map((sol) => {
          const active = sol.id === selectedId;
          return (
            <button
              key={sol.id}
              type="button"
              onClick={() => setSelectedId(sol.id)}
              className={cn(
                "px-3.5 py-2 rounded-full text-[13px] transition-all cursor-pointer",
                active
                  ? "bg-white text-[#0c0a09] font-medium shadow-[rgba(0,0,0,0.18)_0px_0px_1px,rgba(0,0,0,0.05)_0px_2px_4px]"
                  : "text-[#4e4e4e] hover:text-[#0c0a09]"
              )}
            >
              {sol.label}
            </button>
          );
        })}
      </div>

      {/* Dynamic Blueprint Stage */}
      <div className="rounded-2xl surface-editorial-card overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#e5e5e5]">
        <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between gap-8">
          <div>
            <span className="eyebrow-mono">{current.label}</span>
            <h3 className="display-sub text-[#0c0a09] mt-3">
              {current.headline}
            </h3>
            <p className="body-base text-[#4e4e4e] mt-3">{current.summary}</p>

            <ul className="mt-6 space-y-3">
              {current.bullets.map((b) => (
                <li
                  key={b}
                  className="flex items-start gap-2.5 text-[14px] text-[#292524] leading-[1.55]"
                >
                  <Check
                    className="w-4 h-4 text-[#0c0a09] shrink-0 mt-0.5"
                    strokeWidth={1.8}
                  />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6">
            <div className="grid grid-cols-3 gap-4 pt-5 border-t border-[#e5e5e5]">
              {current.kpis.map((kpi) => (
                <div key={kpi.label}>
                  <p className="font-mono text-[15px] sm:text-[17px] font-medium text-[#0c0a09]">
                    {kpi.value}
                  </p>
                  <p className="text-[11.5px] text-[#777169] mt-0.5">
                    {kpi.label}
                  </p>
                </div>
              ))}
            </div>
            <ButtonLink href="/dashboard" variant="primary-black" size="md">
              Launch Template in Dashboard
              <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
            </ButtonLink>
          </div>
        </div>

        {/* Right: Reference Call Blueprint Card */}
        <div className="lg:col-span-6 p-7 sm:p-10 bg-[#faf9f8] flex flex-col justify-between gap-6">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-[#e5e5e5]">
              <span className="text-[14px] font-medium text-[#0c0a09]">
                {current.blueprintTitle}
              </span>
              <span className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#777169]">
                Reference Flow
              </span>
            </div>

            <div className="mt-5 space-y-3">
              {current.callSample.map((turn, idx) => (
                <div
                  key={idx}
                  className={cn(
                    "rounded-xl p-4 text-[13.5px] leading-[1.6]",
                    turn.role === "Caller"
                      ? "bg-white border border-[#e5e5e5] text-[#292524]"
                      : turn.role === "System"
                      ? "bg-[#ecfdf5] border border-[#a7f3d0] text-[#065f46] font-mono text-[11.5px]"
                      : "bg-[#0c0a09] text-white"
                  )}
                >
                  <span
                    className={cn(
                      "block font-mono text-[10px] uppercase tracking-[0.08em] mb-1",
                      turn.role === "Caller"
                        ? "text-[#777169]"
                        : turn.role === "System"
                        ? "text-[#047857]"
                        : "text-white/55"
                    )}
                  >
                    {turn.role}
                  </span>
                  {turn.text}
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-[#e5e5e5]">
            <span className="eyebrow-mono block mb-2.5">
              Compatible Integrations
            </span>
            <div className="flex flex-wrap gap-2">
              {current.integrations.map((intg) => (
                <span
                  key={intg}
                  className="px-2.5 py-1 rounded-md bg-white border border-[#e5e5e5] font-mono text-[11px] text-[#292524]"
                >
                  {intg}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </GridSection>
  );
}
