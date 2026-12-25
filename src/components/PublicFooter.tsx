"use client";

import React from "react";
import Link from "next/link";
import { ShieldAlert } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { useApp } from "./AppProvider";

export function PublicFooter() {
  const { t } = useApp();

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--surface)] mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1 space-y-3">
            <Link href="/" className="inline-block">
              <BrandLogo />
            </Link>
            <p className="text-sm text-[var(--muted)] leading-relaxed">
              {t.tagline}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold text-[var(--foreground)] mb-3">
              {t.footer.product}
            </h3>
            <ul className="space-y-2 text-sm text-[var(--muted)]">
              <li>
                <Link href="/procedures" className="hover:text-[#2878C8] transition-colors">
                  {t.nav.explore}
                </Link>
              </li>
              <li>
                <Link href="/categories" className="hover:text-[#2878C8] transition-colors">
                  {t.nav.categories}
                </Link>
              </li>
              <li>
                <Link href="/features" className="hover:text-[#2878C8] transition-colors">
                  {t.nav.features}
                </Link>
              </li>
              <li>
                <Link href="/dashboard/assistant" className="hover:text-[#2878C8] transition-colors">
                  {t.assistant.title}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-[var(--foreground)] mb-3">
              {t.footer.resources}
            </h3>
            <ul className="space-y-2 text-sm text-[var(--muted)]">
              <li>
                <Link href="/about" className="hover:text-[#2878C8] transition-colors">
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-[#2878C8] transition-colors">
                  {t.nav.faq}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#2878C8] transition-colors">
                  {t.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-[var(--foreground)] mb-3">
              {t.footer.legal}
            </h3>
            <ul className="space-y-2 text-sm text-[var(--muted)]">
              <li>
                <Link href="/privacy" className="hover:text-[#2878C8] transition-colors">
                  {t.footer.privacy}
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-[#2878C8] transition-colors">
                  {t.footer.terms}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 rounded-xl border border-[#F59E0B]/25 bg-[#F59E0B]/5 p-4 flex items-start gap-3">
          <ShieldAlert className="w-5 h-5 text-[#F59E0B] shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm text-[var(--foreground)]/85 leading-relaxed">
            {t.disclaimer}
          </p>
        </div>

        <div className="mt-8 pt-6 border-t border-[var(--border)] flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[var(--muted)]">
          <p>
            © {new Date().getFullYear()} QAREEB (قريب). {t.footer.rights}
          </p>
          <p className="flex items-center gap-3">
            <a
              href="https://www.service-public.ma"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#2878C8] transition-colors"
            >
              service-public.ma
            </a>
            <a
              href="https://www.maroc.ma"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#2878C8] transition-colors"
            >
              maroc.ma
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
