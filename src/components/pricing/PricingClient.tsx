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

  const estTotal = agentMinutes * 0.09 + ttsCharsK * 0.08;

  return (
    <>
      <GridSection theme="dark">
        <div className="max-w-[780px]">
          <span className="eyebrow-mono">Transparent Infrastructure Pricing</span>
          <h1 className="display-mega mt-2">Start Free. Scale Cleanly.</h1>
          <p className="body-lead mt-3">
            Flexible plans spanning DED Studio, Deducia AI, Agent DED, SaaS
            runtimes, and pay-as-you-go APIs.
          </p>

          <div className="mt-8 inline-flex items-center gap-1 rounded-full bg-white/[0.06] border border-white/15 p-1">
            <button
              type="button"
              onClick={() => setAnnual(false)}
              className={cn(
                "px-5 h-10 rounded-full text-[1.1rem] cursor-pointer transition-all",
                !annual ? "bg-white text-black font-semibold" : "text-white/75"
              )}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setAnnual(true)}
              className={cn(
                "px-5 h-10 rounded-full text-[1.1rem] cursor-pointer transition-all inline-flex items-center gap-2",
                annual ? "bg-white text-black font-semibold" : "text-white/75"
              )}
            >
              Annual · Save 20%
            </button>
          </div>
        </div>
      </GridSection>

      <GridSection theme="subtle" noPadding>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-white/[0.11]">
          {PRICING_TIERS.map((tier) => {
            const price = annual ? tier.priceAnnual : tier.priceMonthly;
            return (
              <div
                key={tier.id}
                className={cn(
                  "p-7 flex flex-col justify-between gap-8",
                  tier.featured ? "bg-white/[0.06]" : "bg-transparent"
                )}
              >
                <div>
                  <span className="inline-block rounded-full bg-white/10 border border-white/20 px-3 py-1 text-[0.92rem] text-white/90 mb-4">
                    {tier.badge}
                  </span>
                  <h2 className="title-card text-white">{tier.name}</h2>
                  <p className="body-base mt-2">{tier.description}</p>
                  <div className="mt-6 flex items-baseline gap-1.5">
                    <span className="font-script text-[3.4rem] text-white leading-none">
                      {price === null ? "Custom" : `$${price}`}
                    </span>
                    {price !== null && (
                      <span className="text-[1.05rem] text-white/60">/ mo</span>
                    )}
                  </div>
                  <ul className="mt-6 space-y-2.5 text-[1.1rem] text-white/82">
                    {tier.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-white shrink-0 mt-1" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <ButtonLink
                  href={tier.href}
                  external={tier.href.startsWith("http")}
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

      <GridSection theme="light">
        <div className="rounded-[28px] glass-surface p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="eyebrow-mono">Interactive Estimator</span>
              <h2 className="display-section mt-1">Forecast Monthly Spend.</h2>
            </div>
            <div className="space-y-5">
              <div>
                <div className="flex justify-between text-[1.18rem] mb-2">
                  <span>Agent &amp; Automation Minutes</span>
                  <span className="text-white font-semibold">{agentMinutes.toLocaleString()} min</span>
                </div>
                <input
                  type="range"
                  className="deducia-slider w-full"
                  min={0}
                  max={25000}
                  step={100}
                  value={agentMinutes}
                  onChange={(e) => setAgentMinutes(Number(e.target.value))}
                />
              </div>
              <div>
                <div className="flex justify-between text-[1.18rem] mb-2">
                  <span>Synthesis / API Units (thousands)</span>
                  <span className="text-white font-semibold">{ttsCharsK.toLocaleString()}k</span>
                </div>
                <input
                  type="range"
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

          <div className="lg:col-span-5 rounded-2xl bg-white/[0.06] border border-white/20 p-7 space-y-4">
            <span className="eyebrow-mono">Estimated Total</span>
            <p className="font-script text-[4.2rem] text-white leading-none py-1">
              {formatCurrency(estTotal)}
            </p>
            <ButtonLink
              href="https://app.deducia.com"
              external
              variant="primary-black"
              size="md"
              className="w-full"
            >
              Launch app.deducia.com
            </ButtonLink>
          </div>
        </div>
      </GridSection>

      <GridSection theme="subtle">
        <div className="max-w-[780px] mx-auto">
          <h2 className="display-section mb-8">Questions.</h2>
          <div className="divide-y divide-white/[0.12] border-y border-white/[0.12]">
            {PRICING_FAQS.map((faq, idx) => (
              <div key={faq.q}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full py-5 flex items-center justify-between gap-4 text-left text-[1.32rem] text-white cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <ChevronDown className={cn("w-4 h-4 shrink-0 transition-transform", openFaq === idx && "rotate-180")} />
                </button>
                {openFaq === idx && (
                  <p className="pb-5 body-base">{faq.a}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </GridSection>
    </>
  );
}
