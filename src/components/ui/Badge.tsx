import React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "mono" | "stone" | "cobalt" | "dark" | "live";
  className?: string;
}

export function Badge({
  children,
  variant = "stone",
  className,
}: BadgeProps) {
  const styles = {
    mono: "font-mono text-[11px] uppercase tracking-[0.08em] text-[#777169] bg-transparent px-0 py-0",
    stone:
      "bg-[#f5f3f1] text-[#292524] border border-black/[0.06] px-2.5 py-1 text-[12px] font-normal rounded-full",
    cobalt:
      "bg-[#eff6ff] text-[#1d4ed8] border border-[#bfdbfe] px-2.5 py-1 text-[11.5px] font-mono rounded-full",
    dark: "bg-white/[0.08] text-white/85 border border-white/[0.16] px-2.5 py-1 text-[11.5px] font-mono rounded-full",
    live: "bg-[#ecfdf5] text-[#047857] border border-[#a7f3d0] px-2.5 py-1 text-[11.5px] font-mono rounded-full",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 leading-none whitespace-nowrap",
        styles[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
