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
 * Architectural hairline grid section primitive.
 * Keeps continuous 1280px vertical guide rails, viewport-wide horizontal dividers,
 * and subtle corner crosshairs aligned seamlessly from navbar through footer.
 */
export function GridSection({
  children,
  id,
  theme = "light",
  className,
  innerClassName,
  noBottomBorder = false,
  showCrosshairs = true,
  noPadding = false,
}: GridSectionProps) {
  const isDark = theme === "dark";
  const bgClass = isDark
    ? "bg-[#0c0a09] text-white"
    : theme === "subtle"
    ? "bg-[#f5f5f5] text-[#0c0a09]"
    : "bg-white text-[#0c0a09]";

  const borderBottom = noBottomBorder
    ? ""
    : isDark
    ? "border-b border-white/[0.14]"
    : "border-b border-[#e5e5e5]";

  const railBorder = isDark
    ? "border-x border-white/[0.14]"
    : "border-x border-[#e5e5e5]";

  const tickColor = isDark ? "bg-white/35" : "bg-[#cfcfcf]";

  return (
    <section
      id={id}
      className={cn("relative w-full", bgClass, borderBottom, className)}
    >
      <div
        className={cn(
          "relative max-w-[1280px] mx-auto",
          railBorder,
          !noPadding && "px-5 sm:px-8 lg:px-12 py-16 md:py-24 lg:py-28",
          innerClassName
        )}
      >
        {showCrosshairs && (
          <>
            {/* Top-left crosshair */}
            <span
              aria-hidden="true"
              className="pointer-events-none hidden sm:block absolute -top-[3.5px] -left-[3.5px] w-[7px] h-[7px] z-10"
            >
              <span
                className={cn(
                  "absolute top-1/2 left-0 w-full h-px -translate-y-1/2",
                  tickColor
                )}
              />
              <span
                className={cn(
                  "absolute left-1/2 top-0 h-full w-px -translate-x-1/2",
                  tickColor
                )}
              />
            </span>
            {/* Top-right crosshair */}
            <span
              aria-hidden="true"
              className="pointer-events-none hidden sm:block absolute -top-[3.5px] -right-[3.5px] w-[7px] h-[7px] z-10"
            >
              <span
                className={cn(
                  "absolute top-1/2 left-0 w-full h-px -translate-y-1/2",
                  tickColor
                )}
              />
              <span
                className={cn(
                  "absolute left-1/2 top-0 h-full w-px -translate-x-1/2",
                  tickColor
                )}
              />
            </span>
          </>
        )}
        {children}
      </div>
    </section>
  );
}

export function ArchitecturalRail({
  children,
  theme = "light",
  className,
}: {
  children: React.ReactNode;
  theme?: "light" | "dark";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative max-w-[1280px] mx-auto",
        theme === "dark"
          ? "border-x border-white/[0.14]"
          : "border-x border-[#e5e5e5]",
        className
      )}
    >
      {children}
    </div>
  );
}
