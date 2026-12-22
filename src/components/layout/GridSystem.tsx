import React from "react";
import { cn } from "@/lib/utils";

interface GridSectionProps {
  children: React.ReactNode;
  id?: string;
  theme?: "light" | "subtle" | "dark";
  className?: string;
  innerClassName?: string;
  noBottomBorder?: boolean;
  showCrosshairs?: boolean;
  noPadding?: boolean;
}

/**
 * Pure black luxury architectural hairline section primitive.
 * Alternates subtly between #000000, #050507, and #09090b depth layers
 * with crisp white 1px guide rails and corner crosshairs.
 * Zero white backgrounds anywhere on deducia.com.
 */
export function GridSection({
  children,
  id,
  theme = "dark",
  className,
  innerClassName,
  noBottomBorder = false,
  showCrosshairs = true,
  noPadding = false,
}: GridSectionProps) {
  const bgClass =
    theme === "subtle"
      ? "bg-[#050507] text-white"
      : theme === "light"
      ? "bg-[#000000] text-white"
      : "bg-[#09090b] text-white";

  return (
    <section
      id={id}
      className={cn(
        "relative w-full",
        bgClass,
        !noBottomBorder && "border-b border-white/[0.11]",
        className
      )}
    >
      <div
        className={cn(
          "relative max-w-[1280px] mx-auto border-x border-white/[0.11]",
          !noPadding && "px-5 sm:px-8 lg:px-12 py-16 md:py-24",
          innerClassName
        )}
      >
        {showCrosshairs && (
          <>
            <span
              aria-hidden="true"
              className="pointer-events-none hidden sm:block absolute -top-[4px] -left-[4px] w-[8px] h-[8px] z-10"
            >
              <span className="absolute top-1/2 left-0 w-full h-px -translate-y-1/2 bg-white/35" />
              <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-white/35" />
            </span>
            <span
              aria-hidden="true"
              className="pointer-events-none hidden sm:block absolute -top-[4px] -right-[4px] w-[8px] h-[8px] z-10"
            >
              <span className="absolute top-1/2 left-0 w-full h-px -translate-y-1/2 bg-white/35" />
              <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-white/35" />
            </span>
          </>
        )}
        {children}
      </div>
    </section>
  );
}
