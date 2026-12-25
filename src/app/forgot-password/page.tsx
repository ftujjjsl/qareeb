"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Info } from "lucide-react";
import { PublicHeader } from "@/components/PublicHeader";
import { PublicFooter } from "@/components/PublicFooter";
import { useApp } from "@/components/AppProvider";

export default function ForgotPasswordPage() {
  const { t } = useApp();
  const [email, setEmail] = useState("");
  const [responseMsg, setResponseMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResponseMsg("");
    try {
      const res = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      setResponseMsg(data.message || data.error || t.common.error);
    } catch {
      setResponseMsg(t.common.error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <PublicHeader />
      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="max-w-md w-full qareeb-card p-6 sm:p-8 space-y-5">
          <div className="text-center space-y-1.5">
            <h1 className="text-2xl font-extrabold text-[#102C4C] dark:text-white">
              {t.auth.forgotTitle}
            </h1>
            <p className="text-sm text-[var(--muted)]">{t.auth.forgotSubtitle}</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="forgot-email" className="block text-sm font-semibold mb-1.5">
                {t.auth.email}
              </label>
              <input
                id="forgot-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="qareeb-input w-full h-11 px-3.5 text-sm"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="qareeb-btn-primary w-full h-11 text-sm disabled:opacity-60"
            >
              {loading ? t.common.loading : t.auth.sendReset}
            </button>
          </form>

          {responseMsg && (
            <div className="rounded-xl border border-[#2878C8]/25 bg-[#2878C8]/5 p-4 flex items-start gap-2.5 text-xs leading-relaxed text-[var(--foreground)]">
              <Info className="w-4 h-4 text-[#2878C8] shrink-0 mt-0.5" />
              <span>{responseMsg}</span>
            </div>
          )}

          <p className="text-center text-sm text-[var(--muted)]">
            <Link href="/login" className="font-semibold text-[#2878C8] hover:underline">
              {t.auth.signIn}
            </Link>
          </p>
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}
