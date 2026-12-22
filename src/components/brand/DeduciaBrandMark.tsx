import React from "react";
import { cn } from "@/lib/utils";

interface DeduciaBrandMarkProps {
  showWordmark?: boolean;
  size?: number;
  className?: string;
  wordmarkClassName?: string;
  priority?: boolean;
}

/**
 * Official Deducia ultra-white (#FFFFFF) winged mark + sweeping cursive wordmark.
 * Never renders blue tint anywhere — pure white luxury brand consistency.
 */
export function DeduciaBrandMark({
  showWordmark = true,
  size = 28,
  className,
  wordmarkClassName,
  priority = false,
}: DeduciaBrandMarkProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center select-none shrink-0",
        showWordmark ? "gap-2.5" : "",
        className
      )}
    >
      <img
        src="/brand/deducia-mark-white.png"
        alt="Deducia"
        width={size}
        height={size}
        loading={priority ? "eager" : "lazy"}
        className="object-contain shrink-0 block brightness-110"
        style={{ width: size, height: size }}
      />
      {showWordmark && (
        <span
          className={cn(
            "font-script text-white leading-none tracking-[0.01em] text-[28px] py-0.5",
            wordmarkClassName
          )}
        >
          Deducia
        </span>
      )}
    </span>
  );
}
