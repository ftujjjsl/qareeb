"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Bell,
  Bookmark,
  Globe,
  LayoutDashboard,
  ListChecks,
  LogOut,
  Menu,
  Moon,
  Search,
  Settings,
  Shield,
  Sparkles,
  Sun,
  User,
  X,
} from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { useApp } from "./AppProvider";
import { Language } from "@/lib/types";

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const { lang, setLang, theme, toggleTheme, t, user, authLoading, logout } = useApp();
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (!authLoading && !user) {
      router.replace(`/login?next=${encodeURIComponent(pathname)}`);
    }
  }, [authLoading, pathname, router, user]);

  if (authLoading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--background)]">
        <div className="text-sm font-medium text-[var(--muted)]">{t.common.loading}</div>
      </div>
    );
  }

  const navItems = [
    { href: "/dashboard", label: t.dashboard.overview, icon: LayoutDashboard },
    { href: "/dashboard/procedures", label: t.dashboard.procedures, icon: Search },
    { href: "/dashboard/saved", label: t.dashboard.saved, icon: Bookmark },
    { href: "/dashboard/checklist", label: t.dashboard.checklists, icon: ListChecks },
    { href: "/dashboard/reminders", label: t.dashboard.reminders, icon: Bell },
    { href: "/dashboard/assistant", label: t.dashboard.assistant, icon: Sparkles },
    { href: "/dashboard/profile", label: t.dashboard.profile, icon: User },
    { href: "/dashboard/settings", label: t.dashboard.settings, icon: Settings },
  ];

  const handleLogout = async () => {
    await logout();
    router.push("/");
  };

  return (
    <div className="min-h-screen flex bg-[var(--background)]">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 border-e border-[var(--border)] bg-[var(--surface)] shrink-0">
        <div className="h-16 px-5 flex items-center border-b border-[var(--border)]">
          <Link href="/">
            <BrandLogo />
          </Link>
        </div>

        <nav className="flex-1 p-3 space-y-1 overflow-y-auto" aria-label="Dashboard navigation">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active =
              item.href === "/dashboard"
                ? pathname === "/dashboard"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  active
                    ? "bg-[#102C4C] text-white dark:bg-[#2878C8]"
                    : "text-[var(--muted)] hover:bg-[var(--surface-alt)] hover:text-[var(--foreground)]"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}

          {user.role === "admin" && (
            <Link
              href="/admin"
              className="mt-4 flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold text-[#18B6A4] bg-[#18B6A4]/10 hover:bg-[#18B6A4]/20 transition-colors"
            >
              <Shield className="w-4 h-4 shrink-0" />
              <span>{t.nav.admin}</span>
            </Link>
          )}
        </nav>

        <div className="p-3 border-t border-[var(--border)] space-y-2">
          <div className="px-3 py-2">
            <p className="text-xs font-bold text-[var(--foreground)] truncate">
              {user.fullName}
            </p>
            <p className="text-[11px] text-[var(--muted)] truncate">{user.email}</p>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-2.5 px-3.5 py-2 rounded-xl text-sm font-medium text-[#DC2626] hover:bg-[#DC2626]/10 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>{t.nav.logout}</span>
          </button>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/40"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative z-10 w-64 max-w-[85vw] bg-[var(--surface)] border-e border-[var(--border)] flex flex-col">
            <div className="h-16 px-4 flex items-center justify-between border-b border-[var(--border)]">
              <Link href="/" onClick={() => setSidebarOpen(false)}>
                <BrandLogo />
              </Link>
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setSidebarOpen(false)}
                className="p-1.5 rounded-lg text-[var(--muted)]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active =
                  item.href === "/dashboard"
                    ? pathname === "/dashboard"
                    : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setSidebarOpen(false)}
                    className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium ${
                      active
                        ? "bg-[#102C4C] text-white dark:bg-[#2878C8]"
                        : "text-[var(--muted)] hover:bg-[var(--surface-alt)]"
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
              {user.role === "admin" && (
                <Link
                  href="/admin"
                  onClick={() => setSidebarOpen(false)}
                  className="mt-3 flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold text-[#18B6A4] bg-[#18B6A4]/10"
                >
                  <Shield className="w-4 h-4 shrink-0" />
                  <span>{t.nav.admin}</span>
                </Link>
              )}
            </nav>
            <div className="p-3 border-t border-[var(--border)]">
              <button
                type="button"
                onClick={handleLogout}
                className="w-full flex items-center gap-2.5 px-3.5 py-2 rounded-xl text-sm font-medium text-[#DC2626]"
              >
                <LogOut className="w-4 h-4" />
                <span>{t.nav.logout}</span>
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 px-4 sm:px-6 border-b border-[var(--border)] bg-[var(--surface)] flex items-center justify-between gap-3 sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open sidebar"
              className="lg:hidden p-2 rounded-lg border border-[var(--border)] bg-[var(--surface-alt)]"
            >
              <Menu className="w-5 h-5" />
            </button>
            <Link href="/" className="lg:hidden">
              <BrandLogo iconOnly size="sm" />
            </Link>
          </div>

          <div className="flex items-center gap-2.5 ms-auto">
            <div className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] px-2.5 py-1.5">
              <Globe className="w-4 h-4 text-[var(--muted)]" />
              <select
                aria-label="Language"
                value={lang}
                onChange={(e) => setLang(e.target.value as Language)}
                className="bg-transparent text-xs font-semibold focus:outline-none cursor-pointer"
              >
                <option value="ar">العربية</option>
                <option value="fr">Français</option>
                <option value="en">English</option>
              </select>
            </div>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="p-2 rounded-lg border border-[var(--border)] bg-[var(--surface-alt)]"
            >
              {theme === "dark" ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
