import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export type ButtonVariant =
  | "primary-black"
  | "secondary-white"
  | "warm-stone"
  | "dark-white"
  | "dark-outline"
  | "ghost-link";

export type ButtonSize = "sm" | "md" | "lg";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  "primary-black":
    "bg-[#000000] text-white hover:bg-[#292524] shadow-[0_1px_2px_rgba(0,0,0,0.16)] rounded-full",
  "secondary-white":
    "bg-white text-[#000000] hover:bg-[#fafafa] shadow-[rgba(0,0,0,0.36)_0px_0px_1px_0px,rgba(0,0,0,0.04)_0px_1px_1px_0px,rgba(0,0,0,0.05)_0px_2px_4px_0px] rounded-full",
  "warm-stone":
    "bg-[#f5f3f1] text-[#0c0a09] hover:bg-[#ece8e4] shadow-[rgba(0,0,0,0.075)_0px_0px_0px_0.5px_inset,rgba(78,50,23,0.05)_0px_6px_16px_0px] rounded-full",
  "dark-white":
    "bg-white text-[#0c0a09] hover:bg-[#f0f0f0] font-medium rounded-full shadow-[0_1px_2px_rgba(0,0,0,0.3)]",
  "dark-outline":
    "bg-transparent text-white border border-white/25 hover:border-white/55 hover:bg-white/[0.06] rounded-full",
  "ghost-link":
    "bg-transparent text-[#292524] hover:text-[#000000] rounded-none px-0 h-auto group underline-offset-4 hover:underline",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-[13.5px]",
  md: "h-10 px-5 text-[14.5px]",
  lg: "h-11 px-6 text-[15px]",
};

interface SharedProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: React.ReactNode;
}

export function Button({
  variant = "primary-black",
  size = "md",
  className,
  children,
  type = "button",
  ...rest
}: SharedProps & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex items-center justify-center gap-2 whitespace-nowrap font-normal tracking-[-0.005em] leading-none transition-all duration-150 active:scale-[0.985] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed",
        VARIANT_CLASSES[variant],
        variant !== "ghost-link" && SIZE_CLASSES[size],
        className
      )}
      {...rest}
    >
      {children}
    </button>
  );
}

export function ButtonLink({
  href,
  variant = "primary-black",
  size = "md",
  className,
  children,
  external = false,
  ...rest
}: SharedProps & {
  href: string;
  external?: boolean;
} & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href">) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 whitespace-nowrap font-normal tracking-[-0.005em] leading-none transition-all duration-150 active:scale-[0.985]",
    VARIANT_CLASSES[variant],
    variant !== "ghost-link" && SIZE_CLASSES[size],
    className
  );

  if (external || href.startsWith("mailto:") || href.startsWith("http")) {
    return (
      <a
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
        className={classes}
        {...rest}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...rest}>
      {children}
    </Link>
  );
}
