"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { AlertTriangle, LogIn } from "lucide-react";
import { PublicHeader } from "@/components/PublicHeader";
import { PublicFooter } from "@/components/PublicFooter";
import { useApp } from "@/components/AppProvider";

function LoginForm() {
  const { t, setUser, notify, authMode } = useApp();
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextUrl = searchParams.get("next") || "/dashboard";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const performLogin = async (loginEmail: string, loginPassword: string) => {
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: loginEmail, password: loginPassword }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || t.common.error);
        return;
      }
      setUser(data.user);
      notify(t.auth.loginTitle, "success");
      router.push(data.user?.role === "admin" && !searchParams.get("next") ? "/admin" : nextUrl);
    } catch {
      setError(t.common.error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex-1 flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full space-y-5">
        {authMode !== "supabase" && (
          <div className="rounded-xl border border-[#F59E0B]/30 bg-[#F59E0B]/10 p-4 flex items-start gap-3 text-xs leading-relaxed text-[var(--foreground)]">
            <AlertTriangle className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
            <span>{t.auth.demoBanner}</span>
          </div>
        )}

        <div className="qareeb-card p-6 sm:p-8 space-y-6">
          <div className="space-y-1.5 text-center">
            <h1 className="text-2xl font-extrabold text-[#102C4C] dark:text-white">
              {t.auth.loginTitle}
            </h1>
            <p className="text-sm text-[var(--muted)]">{t.auth.loginSubtitle}</p>
          </div>

          {error && (
            <div className="rounded-lg bg-[#DC2626]/10 border border-[#DC2626]/25 px-3.5 py-2.5 text-sm text-[#DC2626]">
              {error}
            </div>
          )}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              performLogin(email, password);
            }}
            className="space-y-4"
          >
            <div>
              <label htmlFor="login-email" className="block text-sm font-semibold mb-1.5">
                {t.auth.email}
              </label>
              <input
                id="login-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="qareeb-input w-full h-11 px-3.5 text-sm"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="login-password" className="text-sm font-semibold">
                  {t.auth.password}
                </label>
                <Link href="/forgot-password" className="text-xs font-medium text-[#2878C8] hover:underline">
                  {t.auth.forgotLink}
                </Link>
              </div>
              <input
                id="login-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="qareeb-input w-full h-11 px-3.5 text-sm"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="qareeb-btn-primary w-full h-11 text-sm inline-flex items-center justify-center gap-2 disabled:opacity-60"
            >
              <LogIn className="w-4 h-4" />
              {loading ? t.common.loading : t.auth.signIn}
            </button>
          </form>

          {authMode !== "supabase" && (
            <div className="pt-4 border-t border-[var(--border)] space-y-2.5">
              <p className="text-xs font-semibold text-[var(--muted)] text-center">
                {t.auth.demoAccountsTitle}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <button
                  type="button"
                  disabled={loading}
                  onClick={() => performLogin("demo@qareeb.ma", "DemoQareeb2026!")}
                  className="qareeb-btn-secondary py-2 px-3 text-xs"
                >
                  {t.auth.useDemoUser}
                </button>
                <button
                  type="button"
                  disabled={loading}
                  onClick={() => performLogin("admin@qareeb.ma", "AdminQareeb2026!")}
                  className="qareeb-btn-secondary py-2 px-3 text-xs border-[#18B6A4]/50 text-[#0F766E] dark:text-[#2AD0BD]"
                >
                  {t.auth.useDemoAdmin}
                </button>
              </div>
            </div>
          )}

          <p className="text-center text-sm text-[var(--muted)]">
            {t.auth.noAccount}{" "}
            <Link href="/register" className="font-semibold text-[#2878C8] hover:underline">
              {t.auth.signUp}
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}

export default function LoginPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <PublicHeader />
      <Suspense fallback={<div className="flex-1 p-12 text-center text-sm">Loading...</div>}>
        <LoginForm />
      </Suspense>
      <PublicFooter />
    </div>
  );
}
