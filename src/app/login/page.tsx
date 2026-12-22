import type { Metadata } from "next";
import { AuthCardClient } from "@/components/auth/AuthCardClient";

export const metadata: Metadata = {
  title: "Sign In",
  description: "Sign in to your Deducia Voice OS workspace.",
};

export default function LoginPage() {
  return <AuthCardClient mode="login" />;
}
