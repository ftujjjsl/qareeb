"use client";

import React from "react";
import { PublicHeader } from "@/components/PublicHeader";
import { PublicFooter } from "@/components/PublicFooter";
import { useApp } from "@/components/AppProvider";

export default function TermsPage() {
  const { lang, t } = useApp();

  return (
    <div className="min-h-screen flex flex-col">
      <PublicHeader />
      <main className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6">
        <h1 className="text-3xl font-extrabold text-[#102C4C] dark:text-white">
          {t.footer.terms}
        </h1>
        <div className="qareeb-card p-6 sm:p-8 space-y-4 text-sm text-[var(--muted)] leading-relaxed">
          <p className="font-semibold text-[var(--foreground)]">{t.disclaimer}</p>
          {lang === "ar" ? (
            <>
              <p>المعلومات المعروضة في قريب مخصصة للإرشاد العام فقط ولا تُعد استشارة قانونية أو بديلاً عن المراسلات الرسمية مع الإدارات المغربية.</p>
              <p>قوائم الوثائق والتذكيرات داخل لوحة التحكم أدوات تنظيمية شخصية ولا تُعتبر إيداعاً رسمياً لأي طلب إداري.</p>
            </>
          ) : lang === "fr" ? (
            <>
              <p>Les informations présentées sur QAREEB ont un caractère purement indicatif et ne constituent ni un conseil juridique ni une démarche officielle.</p>
              <p>Les checklists et rappels personnels sont des outils d&apos;organisation et ne valent pas dépôt officiel auprès d&apos;une administration.</p>
            </>
          ) : (
            <>
              <p>Information provided by QAREEB is for general guidance only and does not constitute legal advice or an official administrative submission.</p>
              <p>Personal checklists and reminders are organizational tools and are not official government applications.</p>
            </>
          )}
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}
