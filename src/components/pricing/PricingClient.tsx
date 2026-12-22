"use client";

import React, { useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { GridSection } from "@/components/layout/GridSystem";
import { ButtonLink } from "@/components/ui/Button";
import { PRICING_TIERS, PRICING_FAQS } from "@/lib/content";
import { cn, formatCurrency } from "@/lib/utils";

export function PricingClient() {
  const [annual, setAnnual] = useState(true);
  const [agentMinutes, setAgentMinutes] = useState(1200);
  const [ttsCharsK, setTtsCharsK] = useState(250);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const estAgentCost = agentMinutes * 0.09;
  const estTtsCost = ttsCharsK * 0.08;
  const estTotal = estAgentCost + estTtsCost;

  return (
    <>
      <GridSection theme="light">
        <div className="max-w-[740px]">
          <span className="eyebrow-mono">Pricing · Transparent Metering</span>
          <h1 className="display-mega text-[#0c0a09] mt-4">
            Start free. Scale on pure pay-as-you-go economics.
          </h1>
          <p className="body-lead text-[#4e4e4e] mt-5">
            No surprise bundles or forced enterprise lock-ins. Meter only the
            voice minutes and characters your applications actually use.
          </p>

          <div className="mt-8 inline-flex items-center gap-1 rounded-full bg-[#f5f3f1] p-1 border border-black/[0.05]">
            <button
              type="button"
              onClick={() => setAnnual(false)}
              className={cn(
                "px-4 h-9 rounded-full text-[13.5px] cursor-pointer transition-all",
                !annual ? "bg-white text-[#0c0a09] font-medium shadow-xs" : "text-[#4e4e4e]"
              )}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setAnnual(true)}
              className={cn(
                "px-4 h-9 rounded-full text-[13.5px] cursor-pointer transition-all inline-flex items-center gap-2",
                annual ? "bg-white text-[#0c0a09] font-medium shadow-xs" : "text-[#4e4e4e]"
              )}
            >
              Annual
              <span className="font-mono text-[10.5px] px-2 py-0.5 rounded-full bg-[#ecfdf5] text-[#047857]">
                Save 20%
              </span>
            </button>
          </div>
        </div>
      </GridSection>

      {/* 4-Column Hairline Pricing Matrix */}
      <GridSection theme="light" noPadding>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-[#e5e5e5]">
          {PRICING_TIERS.map((tier) => {
            const price = annual ? tier.priceAnnual : tier.priceMonthly;
            return (
              <div
                key={tier.id}
                className={cn(
                  "p-7 flex flex-col justify-between gap-8",
                  tier.featured ? "bg-[#faf9f8]" : "bg-white"
                )}
              >
                <div>
                  <span
                    className={cn(
                      "inline-block font-mono text-[10.5px] uppercase tracking-[0.08em] px-2.5 py-1 rounded-full mb-5",
                      tier.featured
                        ? "bg-[#0c0a09] text-white"
                        : "bg-[#f5f3f1] text-[#292524]"
                    )}
                  >
                    {tier.badge}
                  </span>
                  <h2 className="text-[18px] font-medium text-[#0c0a09]">
                    {tier.name}
                  </h2>
                  <p className="text-[13.5px] text-[#777169] mt-2 leading-relaxed">
                    {tier.description}
                  </p>

                  <div className="mt-6 flex items-baseline gap-1">
                    <span className="font-display text-[40px] font-light tracking-[-0.035em] text-[#0c0a09] leading-none">
                      {price === null ? "Custom" : `$${price}`}
                    </span>
                    {price !== null && (
                      <span className="font-mono text-[12px] text-[#777169]">
                        / mo {tier.id === "payg" ? "+ usage" : ""}
                      </span>
                    )}
                  </div>

                  <ul className="mt-7 space-y-2.5 text-[13.5px] text-[#292524]">
                    {tier.features.map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <Check
                          className="w-4 h-4 text-[#0c0a09] shrink-0 mt-0.5"
                          strokeWidth={1.7}
                        />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <ButtonLink
                  href={tier.href}
                  variant={tier.featured ? "primary-black" : "secondary-white"}
                  size="md"
                  className="w-full"
                >
                  {tier.cta}
                </ButtonLink>
              </div>
            );
          })}
        </div>
      </GridSection>

      {/* Interactive Pay-As-You-Go Estimator */}
      <GridSection theme="subtle">
        <div className="rounded-2xl surface-editorial-card p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="eyebrow-mono">Interactive Estimator</span>
              <h2 className="display-sub text-[#0c0a09] mt-2">
                Forecast your monthly Voice OS spend
              </h2>
            </div>

            <div className="space-y-5">
              <div>
                <div className="flex justify-between text-[13.5px] mb-2">
                  <span className="text-[#292524]">
                    Autonomous Voice Agent Minutes
                  </span>
                  <span className="font-mono text-[#0c0a09] font-medium">
                    {agentMinutes.toLocaleString()} min / mo
                  </span>
                </div>
                <input
                  type="range"
                  aria-label="Voice agent minutes per month"
                  className="deducia-slider w-full"
                  min={0}
                  max={25000}
                  step={100}
                  value={agentMinutes}
                  onChange={(e) => setAgentMinutes(Number(e.target.value))}
                />
              </div>

              <div>
                <div className="flex justify-between text-[13.5px] mb-2">
                  <span className="text-[#292524]">
                    Standalone Speech Synthesis (thousands of chars)
                  </span>
                  <span className="font-mono text-[#0c0a09] font-medium">
                    {ttsCharsK.toLocaleString()}k chars / mo
                  </span>
                </div>
                <input
                  type="range"
                  aria-label="TTS characters in thousands per month"
                  className="deducia-slider w-full"
                  min={0}
                  max={5000}
                  step={50}
                  value={ttsCharsK}
                  onChange={(e) => setTtsCharsK(Number(e.target.value))}
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl bg-[#0c0a09] text-white p-7 space-y-5 border border-white/[0.14]">
            <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-white/55">
              Estimated Pay-As-You-Go Total
            </span>
            <p className="font-display text-[48px] font-light tracking-[-0.04em] leading-none">
              {formatCurrency(estTotal)}
              <span className="font-mono text-[14px] text-white/55 ml-2">
                / mo
              </span>
            </p>
            <div className="divide-y divide-white/[0.12] text-[13px] pt-2">
              <div className="flex justify-between py-2">
                <span className="text-white/70">Voice Agents ($0.09/min)</span>
                <span className="font-mono">{formatCurrency(estAgentCost)}</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-white/70">TTS Stream ($0.08/1k chars)</span>
                <span className="font-mono">{formatCurrency(estTtsCost)}</span>
              </div>
            </div>
            <ButtonLink
              href="https://app.deducia.com"
              external
              variant="dark-white"
              size="md"
              className="w-full"
            >
              Launch app.deducia.com
            </ButtonLink>
          </div>
        </div>
      </GridSection>

      {/* Accordion FAQ */}
      <GridSection theme="light">
        <div className="max-w-[780px] mx-auto">
          <span className="eyebrow-mono">Questions &amp; Answers</span>
          <h2 className="display-sub text-[#0c0a09] mt-2 mb-8">
            Frequently asked pricing questions
          </h2>
          <div className="divide-y divide-[#e5e5e5] border-y border-[#e5e5e5]">
            {PRICING_FAQS.map((faq, idx) => {
              const open = openFaq === idx;
              return (
                <div key={faq.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(open ? null : idx)}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left text-[15.5px] font-medium text-[#0c0a09] cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={cn(
                        "w-4 h-4 text-[#777169] shrink-0 transition-transform",
                        open && "rotate-180"
                      )}
                      strokeWidth={1.6}
                    />
                  </button>
                  {open && (
                    <p className="pb-5 text-[14.5px] text-[#4e4e4e] leading-[1.65]">
                      {faq.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </GridSection>
    </>
  );
}
