"use client";

import React, { useState } from "react";
import { Plus, Copy, Check, Trash2, Shield } from "lucide-react";

interface ApiKeyItem {
  id: string;
  label: string;
  prefix: string;
  fullSecret?: string;
  scope: "full" | "voice-only" | "agents-only";
  created: string;
  lastUsed: string;
}

const INITIAL_KEYS: ApiKeyItem[] = [
  {
    id: "key_prod_1",
    label: "Production Voice Edge",
    prefix: "ddc_live_9f2a••••••88c1",
    scope: "full",
    created: "Dec 12, 2026",
    lastUsed: "2 min ago",
  },
  {
    id: "key_stg_2",
    label: "Staging Agent Worker",
    prefix: "ddc_live_3b18••••••41e9",
    scope: "agents-only",
    created: "Nov 28, 2026",
    lastUsed: "14 min ago",
  },
];

function generateRandomHex(len: number): string {
  const chars = "abcdef0123456789";
  let out = "";
  for (let i = 0; i < len; i++) {
    out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out;
}

export function ApiKeysManager() {
  const [keys, setKeys] = useState<ApiKeyItem[]>(INITIAL_KEYS);
  const [newLabel, setNewLabel] = useState("");
  const [newScope, setNewScope] = useState<ApiKeyItem["scope"]>("full");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [justCreated, setJustCreated] = useState<string | null>(null);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const label = newLabel.trim() || "Untitled API Key";
    const secret = `ddc_live_${generateRandomHex(24)}`;
    const prefix = `${secret.slice(0, 13)}••••••${secret.slice(-4)}`;
    const item: ApiKeyItem = {
      id: `key_${Date.now()}`,
      label,
      prefix,
      fullSecret: secret,
      scope: newScope,
      created: "Just now",
      lastUsed: "Never",
    };
    setKeys((prev) => [item, ...prev]);
    setJustCreated(secret);
    setNewLabel("");
  };

  const handleCopy = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Create Key Bar */}
      <div className="rounded-2xl border border-[#e5e5e5] bg-white p-6">
        <h2 className="text-[16px] font-medium text-[#0c0a09]">
          Create Scoped API Key
        </h2>
        <p className="text-[13px] text-[#777169] mt-1">
          Sandbox key generation stays strictly in your browser session. Keys
          are shown once upon creation.
        </p>
        <form
          onSubmit={handleCreate}
          className="mt-4 flex flex-col sm:flex-row gap-3"
        >
          <input
            type="text"
            value={newLabel}
            onChange={(e) => setNewLabel(e.target.value)}
            placeholder="Key label (e.g., Next.js Backend)"
            className="flex-1 h-10 rounded-lg border border-[#e5e5e5] px-3.5 text-[13.5px]"
          />
          <select
            aria-label="Key permission scope"
            value={newScope}
            onChange={(e) => setNewScope(e.target.value as ApiKeyItem["scope"])}
            className="h-10 rounded-lg border border-[#e5e5e5] px-3 text-[13px] bg-white"
          >
            <option value="full">Scope: Full Access</option>
            <option value="voice-only">Scope: Voice Synthesis Only</option>
            <option value="agents-only">Scope: Agents &amp; Telephony</option>
          </select>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1.5 h-10 px-5 rounded-full bg-[#000000] text-white text-[13.5px] cursor-pointer shrink-0"
          >
            <Plus className="w-4 h-4" />
            Create Key
          </button>
        </form>

        {justCreated && (
          <div className="mt-4 rounded-xl border border-[#a7f3d0] bg-[#ecfdf5] p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#047857]">
                Copy this key now — it will not be displayed again
              </p>
              <p className="font-mono text-[13px] text-[#065f46] break-all mt-1">
                {justCreated}
              </p>
            </div>
            <button
              type="button"
              onClick={() => handleCopy("new", justCreated)}
              className="inline-flex items-center gap-1.5 h-8 px-3.5 rounded-full bg-[#065f46] text-white text-[12px] cursor-pointer shrink-0"
            >
              {copiedId === "new" ? (
                <>
                  <Check className="w-3.5 h-3.5" /> Copied
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" /> Copy
                </>
              )}
            </button>
          </div>
        )}
      </div>

      {/* Key List */}
      <div className="rounded-2xl border border-[#e5e5e5] bg-white overflow-hidden">
        <div className="px-6 py-4 border-b border-[#e5e5e5] flex items-center justify-between">
          <h3 className="text-[15px] font-medium text-[#0c0a09]">
            Active Keys ({keys.length})
          </h3>
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#777169]">
            <Shield className="w-3.5 h-3.5" strokeWidth={1.6} />
            Rate Limit: 120 req/sec
          </span>
        </div>
        <div className="divide-y divide-[#e5e5e5]">
          {keys.map((k) => (
            <div
              key={k.id}
              className="px-6 py-4 flex flex-wrap items-center justify-between gap-4"
            >
              <div>
                <p className="text-[14px] font-medium text-[#0c0a09]">
                  {k.label}
                </p>
                <p className="font-mono text-[12px] text-[#777169] mt-0.5">
                  {k.prefix}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="px-2.5 py-0.5 rounded-full bg-[#f5f3f1] font-mono text-[11px] text-[#292524]">
                  {k.scope}
                </span>
                <span className="font-mono text-[11.5px] text-[#777169]">
                  Used {k.lastUsed}
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy(k.id, k.fullSecret || k.prefix)}
                  className="p-2 rounded-lg hover:bg-[#f5f3f1] text-[#4e4e4e] cursor-pointer"
                  aria-label="Copy key"
                >
                  {copiedId === k.id ? (
                    <Check className="w-4 h-4 text-[#047857]" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setKeys((prev) => prev.filter((item) => item.id !== k.id))
                  }
                  className="p-2 rounded-lg hover:bg-[#fef2f2] text-[#777169] hover:text-[#dc2626] cursor-pointer"
                  aria-label="Revoke key"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
