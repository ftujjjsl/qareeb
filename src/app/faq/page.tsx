"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { PublicHeader } from "@/components/PublicHeader";
import { PublicFooter } from "@/components/PublicFooter";
import { useApp } from "@/components/AppProvider";

const faqs = {
  ar: [
    { q: "هل قريب تطبيق حكومي رسمي؟", a: "لا، قريب منصة معلوماتية مستقلة لتسهيل فهم المساطر الإدارية وتنظيم الوثائق فقط." },
    { q: "كيف أستخدم قوائم الوثائق الشخصية؟", a: "افتح أي إجراء واضغط على (إنشاء قائمة وثائق) لتتحول الوثائق تلقائياً إلى قائمة تفاعلية في حسابك." },
    { q: "هل يتم حفظ بياناتي بأمان؟", a: "يتم تشفير كلمات المرور باستخدام scrypt وحماية الجلسات عبر ملفات HttpOnly موقعة. في الوضع التجريبي المحلي تُحفظ البيانات على الخادم المحلي." },
    { q: "ماذا يحدث إذا لم يكن مفتاح الذكاء الاصطناعي مهيأ؟", a: "يعرض المساعد إشعاراً واضحاً ويعمل بوضع البحث المحلي داخل دليل قريب دون اختلاق إجابات." },
    { q: "كيف أغيّر لغة المنصة أو المظهر؟", a: "يمكنك تبديل اللغة (العربية / الفرنسية / الإنجليزية) والمظهر (فاتح / داكن) من الشريط العلوي أو من صفحة الإعدادات." },
  ],
  fr: [
    { q: "QAREEB est-il une plateforme gouvernementale ?", a: "Non, QAREEB est un outil indépendant d'information et d'organisation." },
    { q: "Comment créer une checklist ?", a: "Ouvrez une procédure et cliquez sur « Créer une checklist » pour générer votre liste interactive." },
    { q: "Comment mes données sont-elles protégées ?", a: "Les mots de passe sont hachés via scrypt et les sessions utilisent des cookies HttpOnly signés." },
    { q: "Comment fonctionne l'assistant sans clé API ?", a: "Il affiche clairement le mode recherche locale dans le répertoire QAREEB sans simuler de fausse IA." },
    { q: "Puis-je changer la langue et le thème ?", a: "Oui, depuis la barre de navigation ou dans les paramètres de votre compte." },
  ],
  en: [
    { q: "Is QAREEB an official government portal?", a: "No, QAREEB is an independent informational and organization companion." },
    { q: "How do personal document checklists work?", a: "Open any procedure and click 'Create checklist' to generate an interactive checklist in your dashboard." },
    { q: "How is my account data secured?", a: "Passwords are hashed with scrypt and sessions use signed HttpOnly cookies. Local demo mode persists data locally." },
    { q: "What happens if AI_API_KEY is not configured?", a: "The assistant shows a clear setup notice and runs an honest local directory search fallback." },
    { q: "Can I switch languages and themes?", a: "Yes, from the top navigation bar or inside your dashboard settings." },
  ],
};

export default function FaqPage() {
  const { lang, t } = useApp();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="min-h-screen flex flex-col">
      <PublicHeader />
      <main className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-extrabold text-[#102C4C] dark:text-white">
            {t.nav.faq}
          </h1>
          <p className="text-sm sm:text-base text-[var(--muted)]">
            {lang === "ar"
              ? "إجابات واضحة حول استخدام منصة قريب."
              : lang === "fr"
              ? "Réponses claires sur l'utilisation de QAREEB."
              : "Clear answers about using QAREEB."}
          </p>
        </div>

        <div className="space-y-3">
          {faqs[lang].map((item, idx) => (
            <div key={idx} className="qareeb-card overflow-hidden">
              <button
                type="button"
                onClick={() => setOpen(open === idx ? null : idx)}
                className="w-full px-5 py-4 text-start flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-[var(--foreground)]"
                aria-expanded={open === idx}
              >
                <span>{item.q}</span>
                <ChevronDown
                  className={`w-5 h-5 text-[var(--muted)] shrink-0 transition-transform ${
                    open === idx ? "rotate-180" : ""
                  }`}
                />
              </button>
              {open === idx && (
                <div className="px-5 pb-4 pt-3 text-sm text-[var(--muted)] leading-relaxed border-t border-[var(--border)]">
                  {item.a}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="text-center pt-4">
          <Link href="/contact" className="qareeb-btn-secondary inline-block px-6 py-2.5 text-sm">
            {t.nav.contact}
          </Link>
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}
