"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { DeduciaBrandMark } from "@/components/brand/DeduciaBrandMark";

export function AuthCardClient({ mode }: { mode: "login" | "signup" }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const isSignup = mode === "signup";

  const handleContinue = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      router.push("/dashboard");
    }, 550);
  };

  return (
    <div className="min-h-screen bg-[#f5f5f5] flex flex-col justify-center items-center px-5 py-12 relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 25% 25%, rgba(186,230,253,0.45), transparent 45%), radial-gradient(circle at 75% 75%, rgba(200,184,224,0.38), transparent 45%)",
        }}
      />

      <div className="relative z-10 w-full max-w-[420px] rounded-2xl surface-playground p-8 sm:p-9 space-y-6">
        <div className="flex flex-col items-center text-center">
          <Link href="/">
            <DeduciaBrandMark size={30} priority />
          </Link>
          <h1 className="display-sub text-[#0c0a09] mt-6">
            {isSignup ? "Create your workspace" : "Sign in to Deducia"}
          </h1>
          <p className="text-[13.5px] text-[#777169] mt-2">
            {isSignup
              ? "Start free with 10,000 Voice OS sandbox credits."
              : "Access your Voice OS studio, agents, and API keys."}
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setLoading(true);
            setTimeout(() => router.push("/dashboard"), 450);
          }}
          className="w-full h-10 rounded-full border border-[#e5e5e5] bg-white hover:bg-[#faf9f8] text-[13.5px] font-medium text-[#0c0a09] transition-colors cursor-pointer"
        >
          Continue with Sandbox SSO
        </button>

        <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.08em] text-[#a8a29e]">
          <span className="flex-1 h-px bg-[#e5e5e5]" />
          or email
          <span className="flex-1 h-px bg-[#e5e5e5]" />
        </div>

        <form onSubmit={handleContinue} className="space-y-4">
          {isSignup && (
            <div>
              <label htmlFor="auth-name" className="block eyebrow-mono mb-1.5">
                Full Name
              </label>
              <input
                id="auth-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="w-full h-10 rounded-lg border border-[#e5e5e5] bg-[#faf9f8] px-3.5 text-[14px] focus:outline-none focus:border-[#0c0a09]"
              />
            </div>
          )}
          <div>
            <label htmlFor="auth-email" className="block eyebrow-mono mb-1.5">
              Work Email
            </label>
            <input
              id="auth-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              className="w-full h-10 rounded-lg border border-[#e5e5e5] bg-[#faf9f8] px-3.5 text-[14px] focus:outline-none focus:border-[#0c0a09]"
            />
          </div>
          <div>
            <label htmlFor="auth-pw" className="block eyebrow-mono mb-1.5">
              Password
            </label>
            <input
              id="auth-pw"
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full h-10 rounded-lg border border-[#e5e5e5] bg-[#faf9f8] px-3.5 text-[14px] focus:outline-none focus:border-[#0c0a09]"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full h-10 rounded-full bg-[#000000] text-white text-[14px] font-normal hover:bg-[#292524] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
          >
            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
            {isSignup ? "Create Free Account" : "Sign In"}
          </button>
        </form>

        <p className="text-center text-[13px] text-[#777169]">
          {isSignup ? "Already have an account? " : "New to Deducia? "}
          <Link
            href={isSignup ? "/login" : "/signup"}
            className="text-[#0c0a09] font-medium hover:underline"
          >
            {isSignup ? "Sign in" : "Create account"}
          </Link>
        </p>

        <p className="text-center text-[11.5px] text-[#a8a29e] leading-relaxed">
          By continuing you agree to the Deducia{" "}
          <Link href="/terms" className="underline hover:text-[#0c0a09]">
            Terms
          </Link>{" "}
          and{" "}
          <Link href="/privacy" className="underline hover:text-[#0c0a09]">
            Privacy Policy
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
