import React from "react";
import { GridSection } from "@/components/layout/GridSystem";
import { ButtonLink } from "@/components/ui/Button";

export function ClosingCTABanner() {
  return (
    <GridSection theme="light" noBottomBorder innerClassName="py-16 md:py-24">
      <div className="relative overflow-hidden rounded-[28px] border border-[#e5e5e5] bg-white px-6 sm:px-12 py-16 md:py-24 text-center shadow-[rgba(0,0,0,0.03)_0px_12px_36px_-10px]">
        {/* Luminous Pastel Atmospheric Gradient Orbs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 18% 22%, rgba(186,230,253,0.52), transparent 44%), radial-gradient(circle at 82% 24%, rgba(200,184,224,0.46), transparent 44%), radial-gradient(circle at 30% 88%, rgba(244,197,168,0.42), transparent 42%), radial-gradient(circle at 74% 86%, rgba(167,229,211,0.45), transparent 44%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-white/90"
        />

        <div className="relative z-10 max-w-[660px] mx-auto">
          <span className="eyebrow-mono text-[#292524]">
            Ready for Production
          </span>
          <h2 className="display-section text-[#0c0a09] mt-4">
            Start building on Deducia Voice OS today.
          </h2>
          <p className="body-lead text-[#4e4e4e] mt-5">
            Launch your first autonomous voice agent in minutes, explore the
            interactive studio dashboard, or integrate our streaming APIs on
            transparent pay-as-you-go pricing.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <ButtonLink href="/dashboard" variant="primary-black" size="lg">
              Open Dashboard Free
            </ButtonLink>
            <ButtonLink href="/contact" variant="secondary-white" size="lg">
              Contact Enterprise Team
            </ButtonLink>
          </div>
        </div>
      </div>
    </GridSection>
  );
}
