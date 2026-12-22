import React from "react";
import { cn } from "@/lib/utils";

interface PastelOrbProps {
  size?: number;
  gradient?: string;
  className?: string;
  pulsing?: boolean;
}

export function PastelOrb({
  size = 40,
  gradient = "radial-gradient(circle at 30% 30%, #a7e5d3 0%, #bae6fd 52%, #c8b8e0 100%)",
  className,
  pulsing = false,
}: PastelOrbProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "relative inline-block rounded-full shrink-0 overflow-hidden",
        pulsing && "animate-pulse-soft",
        className
      )}
      style={{
        width: size,
        height: size,
        background: gradient,
        boxShadow:
          "inset 0 1px 2px rgba(255,255,255,0.85), inset 0 -2px 6px rgba(0,0,0,0.08), 0 2px 6px rgba(0,0,0,0.06)",
      }}
    >
      <span
        className="absolute inset-0 rounded-full"
        style={{
          background:
            "radial-gradient(circle at 28% 22%, rgba(255,255,255,0.75) 0%, rgba(255,255,255,0) 56%)",
        }}
      />
    </span>
  );
}
