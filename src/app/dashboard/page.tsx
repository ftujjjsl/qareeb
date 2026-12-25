"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Bell,
  Bookmark,
  CheckCircle2,
  Clock,
  ListChecks,
  Search,
  Sparkles,
} from "lucide-react";
import { StatusBadge } from "@/components/StatusBadge";
import { useApp } from "@/components/AppProvider";
import { ChecklistWithItems, Procedure, Reminder } from "@/lib/types";

interface DashboardData {
  stats: {
    savedCount: number;
    completedItems: number;
    pendingItems: number;
    upcomingRemindersCount: number;
  };
  upcomingReminders: Reminder[];
  recentViews: Procedure[];
  popularProcedures: Procedure[];
  savedProcedures: Procedure[];
  activeChecklists: ChecklistWithItems[];
}

export default function DashboardOverviewPage() {
  const { lang, t, user } = useApp();
  const router = useRouter();
  const [data, setData] = useState<DashboardData | null>(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/dashboard", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => setData(d))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const statCards = [
    {
      label: t.dashboard.statsSaved,
      value: data?.stats.savedCount ?? 0,
      icon: Bookmark,
      href: "/dashboard/saved",
      color: "text-[#2878C8] bg-[#2878C8]/10",
    },
    {
      label: t.dashboard.statsCompleted,
      value: data?.stats.completedItems ?? 0,
      icon: CheckCircle2,
      href: "/dashboard/checklist",
      color: "text-[#16A34A] bg-[#16A34A]/10",
    },
    {
      label: t.dashboard.statsPending,
      value: data?.stats.pendingItems ?? 0,
      icon: ListChecks,
      href: "/dashboard/checklist",
      color: "text-[#F59E0B] bg-[#F59E0B]/10",
    },
    {
      label: t.dashboard.statsReminders,
      value: data?.stats.upcomingRemindersCount ?? 0,
      icon: Bell,
      href: "/dashboard/reminders",
      color: "text-[#18B6A4] bg-[#18B6A4]/12",
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#102C4C] dark:text-white">
            {t.dashboard.welcome}
            {user?.fullName ? ` — ${user.fullName.split(" ")[0]}` : ""}
          </h1>
          <p className="text-sm text-[var(--muted)] mt-1">{t.dashboard.subtitle}</p>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            router.push(
              search.trim()
                ? `/dashboard/procedures?q=${encodeURIComponent(search.trim())}`
                : "/dashboard/procedures"
            );
          }}
          className="flex gap-2 w-full md:w-80"
        >
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[var(--muted)] absolute top-1/2 -translate-y-1/2 start-3" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t.hero.searchPlaceholder}
              className="qareeb-input w-full h-10 ps-9 pe-3 text-sm"
            />
          </div>
          <button type="submit" className="qareeb-btn-primary h-10 px-4 text-sm shrink-0">
            {t.hero.searchButton}
          </button>
        </form>
      </div>

      {/* Real Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((s) => {
          const Icon = s.icon;
          return (
            <Link
              key={s.label}
              href={s.href}
              className="qareeb-card qareeb-card-hover p-5 flex items-center gap-4"
            >
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${s.color}`}>
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-2xl font-extrabold text-[var(--foreground)]">
                  {loading ? "—" : s.value}
                </p>
                <p className="text-xs font-medium text-[var(--muted)]">{s.label}</p>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Quick Actions */}
      <section className="space-y-3">
        <h2 className="text-base font-bold text-[var(--foreground)]">
          {t.dashboard.quickActions}
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          <Link href="/dashboard/procedures" className="qareeb-card qareeb-card-hover p-4 text-center space-y-2">
            <Search className="w-5 h-5 mx-auto text-[#2878C8]" />
            <p className="text-xs font-semibold">{t.dashboard.procedures}</p>
          </Link>
          <Link href="/dashboard/assistant" className="qareeb-card qareeb-card-hover p-4 text-center space-y-2">
            <Sparkles className="w-5 h-5 mx-auto text-[#18B6A4]" />
            <p className="text-xs font-semibold">{t.dashboard.assistant}</p>
          </Link>
          <Link href="/dashboard/checklist" className="qareeb-card qareeb-card-hover p-4 text-center space-y-2">
            <ListChecks className="w-5 h-5 mx-auto text-[#102C4C] dark:text-[#62A6EA]" />
            <p className="text-xs font-semibold">{t.procedures.createChecklist}</p>
          </Link>
          <Link href="/dashboard/saved" className="qareeb-card qareeb-card-hover p-4 text-center space-y-2">
            <Bookmark className="w-5 h-5 mx-auto text-[#2878C8]" />
            <p className="text-xs font-semibold">{t.dashboard.saved}</p>
          </Link>
          <Link href="/dashboard/reminders" className="qareeb-card qareeb-card-hover p-4 text-center space-y-2">
            <Bell className="w-5 h-5 mx-auto text-[#F59E0B]" />
            <p className="text-xs font-semibold">{t.dashboard.reminders}</p>
          </Link>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Active Checklists */}
        <section className="qareeb-card p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-base text-[var(--foreground)]">
              {t.dashboard.activeChecklists}
            </h2>
            <Link href="/dashboard/checklist" className="text-xs font-semibold text-[#2878C8] hover:underline">
              {t.common.add}
            </Link>
          </div>
          {!data || data.activeChecklists.length === 0 ? (
            <p className="text-sm text-[var(--muted)] py-4">{t.dashboard.emptyChecklists}</p>
          ) : (
            <div className="space-y-3">
              {data.activeChecklists.map((chk) => {
                const done = chk.items.filter((i) => i.completed).length;
                const total = chk.items.length;
                const pct = total ? Math.round((done / total) * 100) : 0;
                return (
                  <Link
                    key={chk.id}
                    href="/dashboard/checklist"
                    className="block p-3.5 rounded-xl bg-[var(--surface-alt)] border border-[var(--border)] hover:border-[#2878C8] transition-colors space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2 text-sm font-semibold">
                      <span className="truncate">{chk.title}</span>
                      <span className="text-xs text-[#18B6A4] shrink-0">
                        {done}/{total} ({pct}%)
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-[var(--border)] overflow-hidden">
                      <div className="h-full bg-[#18B6A4]" style={{ width: `${pct}%` }} />
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </section>

        {/* Upcoming Reminders */}
        <section className="qareeb-card p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-base text-[var(--foreground)]">
              {t.dashboard.upcomingReminders}
            </h2>
            <Link href="/dashboard/reminders" className="text-xs font-semibold text-[#2878C8] hover:underline">
              {t.common.add}
            </Link>
          </div>
          {!data || data.upcomingReminders.length === 0 ? (
            <p className="text-sm text-[var(--muted)] py-4">{t.dashboard.emptyReminders}</p>
          ) : (
            <div className="space-y-2.5">
              {data.upcomingReminders.map((rem) => (
                <Link
                  key={rem.id}
                  href="/dashboard/reminders"
                  className="flex items-center justify-between gap-3 p-3 rounded-xl bg-[var(--surface-alt)] border border-[var(--border)]"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold truncate">{rem.title}</p>
                    <p className="text-xs text-[var(--muted)] flex items-center gap-1 mt-0.5">
                      <Clock className="w-3 h-3" />
                      {new Date(rem.reminderDate).toLocaleDateString(
                        lang === "ar" ? "ar-MA" : lang === "fr" ? "fr-MA" : "en-US"
                      )}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Popular Procedures */}
      <section className="space-y-4">
        <h2 className="font-bold text-base text-[var(--foreground)]">
          {t.home.popularTitle}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {(data?.popularProcedures || []).map((proc) => (
            <Link
              key={proc.id}
              href={`/procedures/${proc.slug}`}
              className="qareeb-card qareeb-card-hover p-4 flex flex-col gap-2"
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-bold text-sm">{proc.title[lang]}</h3>
                <StatusBadge status={proc.verificationStatus} />
              </div>
              <p className="text-xs text-[var(--muted)] line-clamp-2">{proc.description[lang]}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
