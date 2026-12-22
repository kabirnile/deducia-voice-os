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
    "bg-white text-[#000000] hover:bg-white/90 rounded-full font-semibold shadow-[0_8px_28px_rgba(255,255,255,0.12)]",
  "secondary-white":
    "bg-white/[0.08] hover:bg-white/[0.16] text-white border border-white/25 backdrop-blur-xl rounded-full",
  "warm-stone":
    "bg-white/[0.1] hover:bg-white/[0.18] text-white border border-white/20 backdrop-blur-xl rounded-full",
  "dark-white":
    "bg-white text-[#000000] hover:bg-white/90 rounded-full font-semibold",
  "dark-outline":
    "bg-transparent text-white border border-white/25 hover:border-white/55 hover:bg-white/[0.08] rounded-full",
  "ghost-link":
    "bg-transparent text-white/80 hover:text-white rounded-none px-0 h-auto underline-offset-4 hover:underline",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "h-10 px-4 text-[1.05rem]",
  md: "h-11 px-5 text-[1.12rem]",
  lg: "h-12 px-6 text-[1.2rem]",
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
        "inline-flex items-center justify-center gap-2 whitespace-nowrap leading-none transition-all duration-150 active:scale-[0.985] cursor-pointer disabled:opacity-50",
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
    "inline-flex items-center justify-center gap-2 whitespace-nowrap leading-none transition-all duration-150 active:scale-[0.985]",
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
