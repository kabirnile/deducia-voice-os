import type { Metadata } from "next";
import { AuthCardClient } from "@/components/auth/AuthCardClient";

export const metadata: Metadata = {
  title: "Sign Up",
  description: "Create your free Deducia Voice OS workspace.",
};

export default function SignupPage() {
  return <AuthCardClient mode="signup" />;
}
