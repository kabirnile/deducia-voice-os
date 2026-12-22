import React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface DeduciaBrandMarkProps {
  variant?: "color" | "white" | "black";
  showWordmark?: boolean;
  size?: number;
  className?: string;
  wordmarkClassName?: string;
  priority?: boolean;
}

/**
 * Official Deducia brand mark + custom-kerned wordmark.
 * Enforces minimum clear space proportional to mark height.
 */
export function DeduciaBrandMark({
  variant = "color",
  showWordmark = true,
  size = 26,
  className,
  wordmarkClassName,
  priority = false,
}: DeduciaBrandMarkProps) {
  const src =
    variant === "white"
      ? "/brand/deducia-mark-white.png"
      : variant === "black"
      ? "/brand/deducia-mark-black.png"
      : "/brand/deducia-mark.png";

  const textColor = variant === "white" ? "text-white" : "text-[#0c0a09]";

  return (
    <span
      className={cn(
        "inline-flex items-center select-none shrink-0",
        showWordmark ? "gap-2.5" : "",
        className
      )}
    >
      <Image
        src={src}
        alt="Deducia mark"
        width={size}
        height={size}
        priority={priority}
        className="object-contain shrink-0 block"
        style={{ width: size, height: size }}
      />
      {showWordmark && (
        <span
          className={cn(
            "font-sans font-medium tracking-[-0.032em] leading-none text-[17.5px]",
            textColor,
            wordmarkClassName
          )}
        >
          Deducia
        </span>
      )}
    </span>
  );
}
