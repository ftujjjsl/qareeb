"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Globe, Menu, Moon, Shield, Sun, User, X } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { useApp } from "./AppProvider";
import { Language } from "@/lib/types";

export function PublicHeader() {
  const { lang, setLang, theme, toggleTheme, t, user, logout } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  const links = [
    { href: "/", label: t.nav.home },
    { href: "/procedures", label: t.nav.explore },
    { href: "/categories", label: t.nav.categories },
    { href: "/about", label: t.nav.about },
    { href: "/faq", label: t.nav.faq },
  ];

  const handleLangChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setLang(e.target.value as Language);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--surface)]/95 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="shrink-0 focus-visible:rounded-lg"
          aria-label="QAREEB Home"
        >
          <BrandLogo />
        </Link>

        <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
          {links.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                  active
                    ? "bg-[#2878C8]/10 text-[#2878C8] dark:text-[#62A6EA]"
                    : "text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-[var(--surface-alt)]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-2.5">
          <div className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] px-2.5 py-1.5">
            <Globe className="w-4 h-4 text-[var(--muted)]" />
            <select
              aria-label="Language selector"
              value={lang}
              onChange={handleLangChange}
              className="bg-transparent text-xs font-semibold text-[var(--foreground)] focus:outline-none cursor-pointer"
            >
              <option value="ar">العربية</option>
              <option value="fr">Français</option>
              <option value="en">English</option>
            </select>
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? t.common.lightMode : t.common.darkMode}
            className="p-2 rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] text-[var(--foreground)] hover:border-[#2878C8] transition-colors"
          >
            {theme === "dark" ? (
              <Sun className="w-4 h-4" />
            ) : (
              <Moon className="w-4 h-4" />
            )}
          </button>

          {user ? (
            <>
              {user.role === "admin" && (
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-[#18B6A4] hover:bg-[#18B6A4]/10 transition-colors"
                >
                  <Shield className="w-4 h-4" />
                  {t.nav.admin}
                </Link>
              )}
              <Link
                href="/dashboard"
                className="qareeb-btn-primary inline-flex items-center gap-2 px-4 py-2 text-sm"
              >
                <User className="w-4 h-4" />
                {t.nav.dashboard}
              </Link>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="px-3.5 py-2 rounded-lg text-sm font-semibold text-[var(--foreground)] hover:bg-[var(--surface-alt)] transition-colors"
              >
                {t.nav.login}
              </Link>
              <Link
                href="/register"
                className="qareeb-btn-primary px-4 py-2 text-sm"
              >
                {t.nav.getStarted}
              </Link>
            </>
          )}
        </div>

        <div className="flex lg:hidden items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="p-2 rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] text-[var(--foreground)]"
          >
            {theme === "dark" ? (
              <Sun className="w-4 h-4" />
            ) : (
              <Moon className="w-4 h-4" />
            )}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="p-2 rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] text-[var(--foreground)]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-[var(--border)] bg-[var(--surface)] px-4 py-4 space-y-3">
          <nav className="flex flex-col gap-1">
            {links.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="px-3.5 py-2.5 rounded-lg text-sm font-medium text-[var(--foreground)] hover:bg-[var(--surface-alt)]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="pt-3 border-t border-[var(--border)] flex items-center justify-between gap-3">
            <span className="text-xs font-medium text-[var(--muted)]">
              <Globe className="w-4 h-4 inline me-1.5" />
              Language
            </span>
            <select
              aria-label="Mobile language selector"
              value={lang}
              onChange={handleLangChange}
              className="qareeb-input px-3 py-1.5 text-sm font-medium"
            >
              <option value="ar">العربية</option>
              <option value="fr">Français</option>
              <option value="en">English</option>
            </select>
          </div>

          <div className="pt-2 flex flex-col gap-2">
            {user ? (
              <>
                <Link
                  href="/dashboard"
                  onClick={() => setMobileOpen(false)}
                  className="qareeb-btn-primary text-center py-2.5 text-sm"
                >
                  {t.nav.dashboard}
                </Link>
                {user.role === "admin" && (
                  <Link
                    href="/admin"
                    onClick={() => setMobileOpen(false)}
                    className="qareeb-btn-secondary text-center py-2.5 text-sm"
                  >
                    {t.nav.admin}
                  </Link>
                )}
                <button
                  type="button"
                  onClick={() => {
                    logout();
                    setMobileOpen(false);
                  }}
                  className="text-center py-2 text-sm font-medium text-[#DC2626]"
                >
                  {t.nav.logout}
                </button>
              </>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <Link
                  href="/login"
                  onClick={() => setMobileOpen(false)}
                  className="qareeb-btn-secondary text-center py-2.5 text-sm"
                >
                  {t.nav.login}
                </Link>
                <Link
                  href="/register"
                  onClick={() => setMobileOpen(false)}
                  className="qareeb-btn-primary text-center py-2.5 text-sm"
                >
                  {t.nav.getStarted}
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
