"use client";

import React, { useState } from "react";
import { CheckCircle2, Mail } from "lucide-react";

export function ContactFormClient() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    useCase: "Autonomous Support Agents",
    volume: "10k – 100k minutes / mo",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.includes("@")) return;
    setSubmitted(true);
  };

  const mailtoFallback = `mailto:kabirnile@gmail.com?subject=${encodeURIComponent(
    `Deducia Inquiry — ${form.useCase} (${form.company || form.name})`
  )}&body=${encodeURIComponent(
    `Name: ${form.name}\nEmail: ${form.email}\nCompany: ${form.company}\nUse Case: ${form.useCase}\nEstimated Volume: ${form.volume}\n\n${form.message}`
  )}`;

  if (submitted) {
    return (
      <div className="rounded-2xl border border-[#a7f3d0] bg-[#ecfdf5]/70 p-8 space-y-4">
        <CheckCircle2 className="w-7 h-7 text-[#047857]" strokeWidth={1.6} />
        <h2 className="title-card text-[#065f46]">
          Inquiry recorded for review
        </h2>
        <p className="text-[14.5px] text-[#065f46]/85 leading-relaxed">
          Thank you, {form.name}. You can also dispatch this exact message
          directly via your email client so our team receives it immediately at{" "}
          <strong>kabirnile@gmail.com</strong>.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <a
            href={mailtoFallback}
            className="inline-flex items-center gap-2 h-10 px-5 rounded-full bg-[#065f46] text-white text-[13.5px]"
          >
            <Mail className="w-4 h-4" strokeWidth={1.6} />
            Send via Email Client
          </a>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="h-10 px-5 rounded-full border border-[#065f46]/25 text-[#065f46] text-[13.5px] cursor-pointer"
          >
            Edit Inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl surface-editorial-card p-7 sm:p-9 space-y-5"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="c-name" className="block eyebrow-mono mb-1.5">
            Full Name *
          </label>
          <input
            id="c-name"
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Alex Rivera"
            className="w-full h-10 rounded-lg border border-[#e5e5e5] bg-[#faf9f8] px-3.5 text-[14px] focus:outline-none focus:border-[#0c0a09]"
          />
        </div>
        <div>
          <label htmlFor="c-email" className="block eyebrow-mono mb-1.5">
            Work Email *
          </label>
          <input
            id="c-email"
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="alex@company.com"
            className="w-full h-10 rounded-lg border border-[#e5e5e5] bg-[#faf9f8] px-3.5 text-[14px] focus:outline-none focus:border-[#0c0a09]"
          />
        </div>
      </div>

      <div>
        <label htmlFor="c-company" className="block eyebrow-mono mb-1.5">
          Company / Organization
        </label>
        <input
          id="c-company"
          type="text"
          value={form.company}
          onChange={(e) => setForm({ ...form, company: e.target.value })}
          placeholder="Acme Systems"
          className="w-full h-10 rounded-lg border border-[#e5e5e5] bg-[#faf9f8] px-3.5 text-[14px] focus:outline-none focus:border-[#0c0a09]"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="c-use" className="block eyebrow-mono mb-1.5">
            Primary Use Case
          </label>
          <select
            id="c-use"
            value={form.useCase}
            onChange={(e) => setForm({ ...form, useCase: e.target.value })}
            className="w-full h-10 rounded-lg border border-[#e5e5e5] bg-white px-3 text-[13.5px] focus:outline-none focus:border-[#0c0a09]"
          >
            <option>Autonomous Support Agents</option>
            <option>Real-Time Speech Synthesis API</option>
            <option>SIP / Telephony Integration</option>
            <option>Enterprise Sovereign Deployment</option>
            <option>Partnership or Press</option>
          </select>
        </div>
        <div>
          <label htmlFor="c-vol" className="block eyebrow-mono mb-1.5">
            Estimated Monthly Volume
          </label>
          <select
            id="c-vol"
            value={form.volume}
            onChange={(e) => setForm({ ...form, volume: e.target.value })}
            className="w-full h-10 rounded-lg border border-[#e5e5e5] bg-white px-3 text-[13.5px] focus:outline-none focus:border-[#0c0a09]"
          >
            <option>&lt; 10k minutes / mo</option>
            <option>10k – 100k minutes / mo</option>
            <option>100k – 1M minutes / mo</option>
            <option>1M+ minutes / mo (Custom SLA)</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="c-msg" className="block eyebrow-mono mb-1.5">
          Project Details
        </label>
        <textarea
          id="c-msg"
          rows={4}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Tell us about your target regions, telephony setup, or latency requirements..."
          className="w-full rounded-lg border border-[#e5e5e5] bg-[#faf9f8] p-3.5 text-[14px] focus:outline-none focus:border-[#0c0a09]"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <a
          href={mailtoFallback}
          className="text-[13px] text-[#777169] hover:text-[#0c0a09] underline underline-offset-4"
        >
          Or email kabirnile@gmail.com directly
        </a>
        <button
          type="submit"
          className="h-11 px-6 rounded-full bg-[#000000] text-white text-[14.5px] hover:bg-[#292524] transition-colors cursor-pointer"
        >
          Submit Inquiry
        </button>
      </div>
    </form>
  );
}
