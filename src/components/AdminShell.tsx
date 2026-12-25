"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  AlertTriangle,
  FileText,
  FolderOpen,
  LayoutDashboard,
  LogOut,
  Settings,
  Shield,
  Users,
} from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { useApp } from "./AppProvider";

export function AdminShell({ children }: { children: React.ReactNode }) {
  const { lang, t, user, authLoading, logout } = useApp();
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (!authLoading && !user) {
      router.replace(`/login?next=${encodeURIComponent(pathname)}`);
    }
  }, [authLoading, pathname, router, user]);

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--background)] text-sm text-[var(--muted)]">
        {t.common.loading}
      </div>
    );
  }

  if (!user || user.role !== "admin") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--background)] p-4">
        <div className="max-w-md w-full qareeb-card p-8 text-center space-y-4">
          <Shield className="w-12 h-12 text-[#DC2626] mx-auto" />
          <h1 className="text-xl font-extrabold">403 — Access Denied</h1>
          <p className="text-sm text-[var(--muted)]">
            {lang === "ar"
              ? "هذه الصفحة مخصصة لحسابات المدراء المصرح لهم فقط."
              : lang === "fr"
              ? "Cette section est réservée aux administrateurs autorisés."
              : "This area is restricted to authorized administrator accounts."}
          </p>
          <Link href="/dashboard" className="qareeb-btn-primary inline-block px-5 py-2.5 text-sm">
            {t.nav.dashboard}
          </Link>
        </div>
      </div>
    );
  }

  const navItems = [
    { href: "/admin", label: lang === "ar" ? "نظرة عامة" : lang === "fr" ? "Vue d'ensemble" : "Overview", icon: LayoutDashboard },
    { href: "/admin/procedures", label: lang === "ar" ? "الإجراءات" : lang === "fr" ? "Procédures" : "Procedures", icon: FileText },
    { href: "/admin/categories", label: t.nav.categories, icon: FolderOpen },
    { href: "/admin/users", label: lang === "ar" ? "المستخدمون" : lang === "fr" ? "Utilisateurs" : "Users", icon: Users },
    { href: "/admin/reports", label: lang === "ar" ? "جودة المحتوى" : lang === "fr" ? "Qualité" : "Reports", icon: AlertTriangle },
    { href: "/admin/settings", label: t.dashboard.settings, icon: Settings },
  ];

  return (
    <div className="min-h-screen flex bg-[var(--background)]">
      <aside className="hidden md:flex md:flex-col md:w-60 border-e border-[var(--border)] bg-[var(--surface)] shrink-0">
        <div className="h-16 px-5 flex items-center justify-between border-b border-[var(--border)]">
          <Link href="/">
            <BrandLogo size="sm" />
          </Link>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#18B6A4]/15 text-[#0F766E] dark:text-[#2AD0BD]">
            ADMIN
          </span>
        </div>
        <nav className="flex-1 p-3 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active =
              item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium ${
                  active
                    ? "bg-[#102C4C] text-white dark:bg-[#2878C8]"
                    : "text-[var(--muted)] hover:bg-[var(--surface-alt)] hover:text-[var(--foreground)]"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
        <div className="p-3 border-t border-[var(--border)] space-y-2">
          <Link href="/dashboard" className="block text-xs font-semibold text-[#2878C8] px-3 py-1.5">
            {t.nav.dashboard}
          </Link>
          <button
            type="button"
            onClick={async () => {
              await logout();
              router.push("/");
            }}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold text-[#DC2626] hover:bg-[#DC2626]/10"
          >
            <LogOut className="w-4 h-4" />
            {t.nav.logout}
          </button>
        </div>
      </aside>

      <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl w-full mx-auto overflow-x-auto">
        <div className="md:hidden mb-4 flex flex-wrap gap-2">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-xs font-semibold px-3 py-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)]"
            >
              {item.label}
            </Link>
          ))}
        </div>
        {children}
      </main>
    </div>
  );
}
