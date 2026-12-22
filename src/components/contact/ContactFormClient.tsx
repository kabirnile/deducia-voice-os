"use client";

import React, { useState } from "react";
import { CheckCircle2, Mail } from "lucide-react";

export function ContactFormClient() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    useCase: "Enterprise Software & SaaS",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const mailtoFallback = `mailto:kabirnile@gmail.com?subject=${encodeURIComponent(
    `Deducia Inquiry — ${form.useCase} (${form.company || form.name})`
  )}&body=${encodeURIComponent(
    `Name: ${form.name}\nEmail: ${form.email}\nCompany: ${form.company}\nUse Case: ${form.useCase}\n\n${form.message}`
  )}`;

  if (submitted) {
    return (
      <div className="rounded-[26px] glass-surface p-8 space-y-4">
        <CheckCircle2 className="w-7 h-7 text-[#34d399]" />
        <h2 className="font-script text-[2.4rem] text-white leading-tight">
          Inquiry Received.
        </h2>
        <p className="body-base">
          Thank you, {form.name}. You can also open your email client to send
          directly to <strong className="text-white">kabirnile@gmail.com</strong>.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <a
            href={mailtoFallback}
            className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-white text-black font-semibold text-[1.1rem]"
          >
            <Mail className="w-4 h-4" />
            Dispatch Email
          </a>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="glass-pill h-11 px-5 rounded-full text-[1.1rem] cursor-pointer"
          >
            Edit Inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (!form.name.trim() || !form.email.includes("@")) return;
        setSubmitted(true);
      }}
      className="rounded-[26px] glass-surface p-7 sm:p-9 space-y-5"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="c-name" className="block eyebrow-mono mb-1.5">Full Name *</label>
          <input
            id="c-name"
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Alex Rivera"
            className="w-full h-11 rounded-xl bg-white/[0.06] border border-white/18 px-4 text-[1.16rem] text-white placeholder:text-white/40 focus:outline-none focus:border-white/50"
          />
        </div>
        <div>
          <label htmlFor="c-email" className="block eyebrow-mono mb-1.5">Work Email *</label>
          <input
            id="c-email"
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="alex@company.com"
            className="w-full h-11 rounded-xl bg-white/[0.06] border border-white/18 px-4 text-[1.16rem] text-white placeholder:text-white/40 focus:outline-none focus:border-white/50"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="c-company" className="block eyebrow-mono mb-1.5">Company</label>
          <input
            id="c-company"
            type="text"
            value={form.company}
            onChange={(e) => setForm({ ...form, company: e.target.value })}
            placeholder="Acme Corp"
            className="w-full h-11 rounded-xl bg-white/[0.06] border border-white/18 px-4 text-[1.16rem] text-white placeholder:text-white/40 focus:outline-none focus:border-white/50"
          />
        </div>
        <div>
          <label htmlFor="c-use" className="block eyebrow-mono mb-1.5">Inquiry Type</label>
          <select
            id="c-use"
            value={form.useCase}
            onChange={(e) => setForm({ ...form, useCase: e.target.value })}
            className="w-full h-11 rounded-xl bg-[#0c0c10] border border-white/18 px-3 text-[1.12rem] text-white focus:outline-none focus:border-white/50"
          >
            <option>Enterprise Software &amp; SaaS</option>
            <option>AI Agents &amp; Automation</option>
            <option>DED Studio Licensing</option>
            <option>Partnership or Press</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="c-msg" className="block eyebrow-mono mb-1.5">Message</label>
        <textarea
          id="c-msg"
          rows={4}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Share your goals, architecture requirements, or timeline…"
          className="w-full rounded-xl bg-white/[0.06] border border-white/18 p-4 text-[1.16rem] text-white placeholder:text-white/40 focus:outline-none focus:border-white/50"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <a href={mailtoFallback} className="text-[1.08rem] text-white/70 hover:text-white underline underline-offset-4">
          Or email kabirnile@gmail.com
        </a>
        <button type="submit" className="h-11 px-7 rounded-full bg-white text-black font-semibold text-[1.12rem] cursor-pointer">
          Submit Inquiry
        </button>
      </div>
    </form>
  );
}
