import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat("en-US").format(value);
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: value < 10 && value > 0 ? 2 : 0,
    maximumFractionDigits: value < 10 && value > 0 ? 2 : 0,
  }).format(value);
}

export function stripProsodyTags(text: string): string {
  return text.replace(/\[[^\]]+\]/g, "").replace(/\s{2,}/g, " ").trim();
}
