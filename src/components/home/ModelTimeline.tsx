import React from "react";
import { GridSection } from "@/components/layout/GridSystem";
import { Badge } from "@/components/ui/Badge";
import { MODEL_TIMELINE } from "@/lib/content";

export function ModelTimeline() {
  return (
    <GridSection theme="light" noPadding>
      <div className="px-5 sm:px-8 lg:px-12 py-14 md:py-20 border-b border-[#e5e5e5]">
        <span className="eyebrow-mono">04 / System Architecture Evolution</span>
        <h2 className="display-section text-[#0c0a09] mt-3 max-w-[680px]">
          Engineered from the acoustic layer up.
        </h2>
      </div>

      <div className="divide-y divide-[#e5e5e5]">
        {MODEL_TIMELINE.map((item) => (
          <div
            key={item.version}
            className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 px-5 sm:px-8 lg:px-12 py-7 hover:bg-[#faf9f8] transition-colors items-baseline"
          >
            <div className="md:col-span-2 flex items-center gap-3">
              <span className="font-mono text-[13px] font-medium text-[#0c0a09]">
                {item.version}
              </span>
              <span className="font-mono text-[11.5px] text-[#777169]">
                {item.date}
              </span>
            </div>

            <div className="md:col-span-3">
              <h3 className="text-[16.5px] font-medium text-[#0c0a09] tracking-[-0.015em]">
                {item.name}
              </h3>
              <span className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#a8a29e]">
                {item.layer}
              </span>
            </div>

            <p className="md:col-span-5 text-[14.5px] text-[#4e4e4e] leading-[1.6]">
              {item.description}
            </p>

            <div className="md:col-span-2 flex md:justify-end items-center gap-2">
              <Badge variant={item.status === "Active Mesh" ? "live" : "stone"}>
                {item.metric}
              </Badge>
            </div>
          </div>
        ))}
      </div>
    </GridSection>
  );
}
