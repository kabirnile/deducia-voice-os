import type { Metadata } from "next";
import { DashboardShell } from "@/components/dashboard/DashboardShell";

export const metadata: Metadata = {
  title: "Studio Dashboard",
  description:
    "Interactive Deducia Voice OS workspace for speech synthesis, autonomous voice agent building, API key management, and live telemetry.",
};

export default function DashboardPage() {
  return <DashboardShell />;
}
