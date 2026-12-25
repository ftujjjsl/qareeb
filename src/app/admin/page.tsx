"use client";

import React, { useEffect, useState } from "react";
import { Bookmark, FileText, FolderOpen, Users } from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { AuditLog, ContactMessage } from "@/lib/types";

interface AdminOverviewData {
  stats: {
    totalUsers: number;
    totalProcedures: number;
    totalCategories: number;
    totalSaved: number;
    needsReviewCount: number;
    unverifiedCount: number;
  };
  recentAuditLogs: AuditLog[];
  recentMessages: ContactMessage[];
}

export default function AdminOverviewPage() {
  const { lang, t } = useApp();
  const [data, setData] = useState<AdminOverviewData | null>(null);

  useEffect(() => {
    fetch("/api/admin/overview", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => setData(d))
      .catch(() => {});
  }, []);

  const cards = [
    { label: lang === "ar" ? "إجمالي المستخدمين" : "Total Users", value: data?.stats.totalUsers ?? 0, icon: Users },
    { label: lang === "ar" ? "إجمالي الإجراءات" : "Total Procedures", value: data?.stats.totalProcedures ?? 0, icon: FileText },
    { label: lang === "ar" ? "التصنيفات" : "Categories", value: data?.stats.totalCategories ?? 0, icon: FolderOpen },
    { label: lang === "ar" ? "المحفوظات" : "Saved Items", value: data?.stats.totalSaved ?? 0, icon: Bookmark },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold text-[#102C4C] dark:text-white">
        {t.nav.admin} — {lang === "ar" ? "نظرة عامة" : lang === "fr" ? "Aperçu" : "Overview"}
      </h1>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((c) => {
          const Icon = c.icon;
          return (
            <div key={c.label} className="qareeb-card p-5 space-y-2">
              <Icon className="w-5 h-5 text-[#2878C8]" />
              <p className="text-2xl font-extrabold">{c.value}</p>
              <p className="text-xs text-[var(--muted)]">{c.label}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="qareeb-card p-5 space-y-3">
          <h2 className="font-bold text-base">
            {lang === "ar" ? "سجل التحديثات" : "Recent Audit Logs"}
          </h2>
          <div className="space-y-2">
            {(data?.recentAuditLogs || []).map((log) => (
              <div key={log.id} className="text-xs p-3 rounded-lg bg-[var(--surface-alt)] border border-[var(--border)] flex justify-between gap-2">
                <span className="font-semibold">{log.action}</span>
                <span className="text-[var(--muted)] truncate">{log.actorEmail}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="qareeb-card p-5 space-y-3">
          <h2 className="font-bold text-base">
            {lang === "ar" ? "رسائل التواصل" : "Contact Messages"}
          </h2>
          {!data || data.recentMessages.length === 0 ? (
            <p className="text-xs text-[var(--muted)]">—</p>
          ) : (
            <div className="space-y-2">
              {data.recentMessages.map((m) => (
                <div key={m.id} className="text-xs p-3 rounded-lg bg-[var(--surface-alt)] border border-[var(--border)] space-y-1">
                  <p className="font-bold">{m.subject}</p>
                  <p className="text-[var(--muted)]">{m.name} — {m.email}</p>
                  <p className="line-clamp-2">{m.message}</p>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
