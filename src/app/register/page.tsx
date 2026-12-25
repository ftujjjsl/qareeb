"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertTriangle, UserPlus } from "lucide-react";
import { PublicHeader } from "@/components/PublicHeader";
import { PublicFooter } from "@/components/PublicFooter";
import { useApp } from "@/components/AppProvider";
import { Language } from "@/lib/types";

export default function RegisterPage() {
  const { lang, setLang, t, setUser, notify, authMode } = useApp();
  const router = useRouter();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [preferredLanguage, setPreferredLanguage] = useState<Language>(lang);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (password !== confirmPassword) {
      setError(
        lang === "ar"
          ? "كلمتا المرور غير متطابقتين"
          : lang === "fr"
          ? "Les mots de passe ne correspondent pas"
          : "Passwords do not match"
      );
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          password,
          confirmPassword,
          preferredLanguage,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        const firstDetail = data.details
          ? Object.values(data.details).flat()[0]
          : null;
        setError(String(firstDetail || data.error || t.common.error));
        return;
      }
      setUser(data.user);
      setLang(preferredLanguage);
      notify(t.auth.registerTitle, "success");
      router.push("/dashboard");
    } catch {
      setError(t.common.error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <PublicHeader />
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
                {t.auth.registerTitle}
              </h1>
              <p className="text-sm text-[var(--muted)]">{t.auth.registerSubtitle}</p>
            </div>

            {error && (
              <div className="rounded-lg bg-[#DC2626]/10 border border-[#DC2626]/25 px-3.5 py-2.5 text-sm text-[#DC2626]">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="reg-name" className="block text-sm font-semibold mb-1.5">
                  {t.auth.fullName}
                </label>
                <input
                  id="reg-name"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="qareeb-input w-full h-11 px-3.5 text-sm"
                />
              </div>

              <div>
                <label htmlFor="reg-email" className="block text-sm font-semibold mb-1.5">
                  {t.auth.email}
                </label>
                <input
                  id="reg-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="qareeb-input w-full h-11 px-3.5 text-sm"
                />
              </div>

              <div>
                <label htmlFor="reg-password" className="block text-sm font-semibold mb-1.5">
                  {t.auth.password}
                </label>
                <input
                  id="reg-password"
                  type="password"
                  required
                  minLength={8}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="qareeb-input w-full h-11 px-3.5 text-sm"
                />
                <p className="text-[11px] text-[var(--muted)] mt-1">
                  {lang === "ar"
                    ? "8 أحرف على الأقل وتتضمن حروفاً وأرقاماً."
                    : lang === "fr"
                    ? "8 caractères minimum avec lettres et chiffres."
                    : "At least 8 characters including letters and numbers."}
                </p>
              </div>

              <div>
                <label htmlFor="reg-confirm" className="block text-sm font-semibold mb-1.5">
                  {t.auth.confirmPassword}
                </label>
                <input
                  id="reg-confirm"
                  type="password"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="qareeb-input w-full h-11 px-3.5 text-sm"
                />
              </div>

              <div>
                <label htmlFor="reg-lang" className="block text-sm font-semibold mb-1.5">
                  {t.auth.preferredLang}
                </label>
                <select
                  id="reg-lang"
                  value={preferredLanguage}
                  onChange={(e) => setPreferredLanguage(e.target.value as Language)}
                  className="qareeb-input w-full h-11 px-3.5 text-sm"
                >
                  <option value="ar">العربية</option>
                  <option value="fr">Français</option>
                  <option value="en">English</option>
                </select>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="qareeb-btn-primary w-full h-11 text-sm inline-flex items-center justify-center gap-2 disabled:opacity-60"
              >
                <UserPlus className="w-4 h-4" />
                {loading ? t.common.loading : t.auth.signUp}
              </button>
            </form>

            <p className="text-center text-sm text-[var(--muted)]">
              {t.auth.hasAccount}{" "}
              <Link href="/login" className="font-semibold text-[#2878C8] hover:underline">
                {t.auth.signIn}
              </Link>
            </p>
          </div>
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}
