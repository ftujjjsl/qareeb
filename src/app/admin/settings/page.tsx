"use client";

import React, { useEffect, useState } from "react";
import { useApp } from "@/components/AppProvider";

export default function AdminSettingsPage() {
  const { lang, t } = useApp();
  const [sys, setSys] = useState<{
    aiConfigured: boolean;
    supabaseConfigured: boolean;
    authMode: string;
  } | null>(null);

  useEffect(() => {
    fetch("/api/admin/overview", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => setSys(d.system || null))
      .catch(() => {});
  }, []);

  return (
    <div className="space-y-6 max-w-2xl">
      <h1 className="text-2xl font-extrabold text-[#102C4C] dark:text-white">
        {t.dashboard.settings}
      </h1>
      <div className="qareeb-card p-6 space-y-4 text-sm">
        <div className="flex items-center justify-between">
          <span className="font-semibold">Authentication Mode</span>
          <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-[#F59E0B]/15 text-[#B45309] dark:text-[#FBBF24]">
            {sys?.authMode || "demo-local"}
          </span>
        </div>
        <div className="flex items-center justify-between pt-3 border-t border-[var(--border)]">
          <span className="font-semibold">Supabase PostgreSQL</span>
          <span className="text-xs font-bold">
            {sys?.supabaseConfigured ? "Configured" : "Not configured (using local JSON store)"}
          </span>
        </div>
        <div className="flex items-center justify-between pt-3 border-t border-[var(--border)]">
          <span className="font-semibold">AI Provider (AI_API_KEY)</span>
          <span className="text-xs font-bold">
            {sys?.aiConfigured ? "Configured" : "Not configured (local fallback active)"}
          </span>
        </div>
        <p className="text-xs text-[var(--muted)] pt-3 border-t border-[var(--border)] leading-relaxed">
          {lang === "ar"
            ? "لربط Supabase أو مزوّد الذكاء الاصطناعي، أضف المتغيرات الموضحة في ملف .env.example وأعد تشغيل الخادم."
            : "To connect Supabase or an AI provider, populate the variables listed in .env.example and restart the server."}
        </p>
      </div>
    </div>
  );
}
