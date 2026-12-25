"use client";

import React from "react";
import Link from "next/link";
import {
  Bell,
  Bookmark,
  Globe,
  ListChecks,
  Search,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { PublicHeader } from "@/components/PublicHeader";
import { PublicFooter } from "@/components/PublicFooter";
import { useApp } from "@/components/AppProvider";

export default function FeaturesPage() {
  const { lang, t } = useApp();

  const features = [
    {
      icon: Search,
      ar: { title: "بحث ذكي متعدد اللغات", desc: "ابحث بالعربية أو الفرنسية أو الإنجليزية مع فلاتر التصنيف وحالة التحقق." },
      fr: { title: "Recherche multilingue", desc: "Recherchez en arabe, français ou anglais avec filtres avancés." },
      en: { title: "Multilingual Search", desc: "Search in Arabic, French, or English with category and status filters." },
    },
    {
      icon: ListChecks,
      ar: { title: "قوائم وثائق تفاعلية", desc: "أنشئ قوائم مخصصة، أضف ملاحظات، وتابع نسبة الإنجاز خطوة بخطوة." },
      fr: { title: "Checklists interactives", desc: "Créez des listes de pièces, ajoutez des notes et suivez votre progression." },
      en: { title: "Interactive Checklists", desc: "Build custom document checklists, add notes, and track progress live." },
    },
    {
      icon: Bookmark,
      ar: { title: "حفظ الإجراءات المفضلة", desc: "احتفظ بالمساطر المهمة في حسابك للرجوع إليها في أي وقت." },
      fr: { title: "Favoris personnels", desc: "Sauvegardez vos procédures clés pour y revenir rapidement." },
      en: { title: "Saved Procedures", desc: "Bookmark important guides in your account for instant access." },
    },
    {
      icon: Bell,
      ar: { title: "تذكيرات ومواعيد", desc: "نظّم مواعيدك القادمة والمتأخرة والمكتملة مع ربطها بالإجراءات." },
      fr: { title: "Rappels et échéances", desc: "Planifiez vos tâches à venir, en retard ou terminées." },
      en: { title: "Personal Reminders", desc: "Organize upcoming, overdue, and completed administrative reminders." },
    },
    {
      icon: Sparkles,
      ar: { title: "مساعد QAREEB AI", desc: "بنية ربط آمنة بالخادم مع بحث محلي صادق عند عدم ضبط مفتاح API." },
      fr: { title: "Assistant QAREEB AI", desc: "Intégration serveur sécurisée avec fallback local transparent." },
      en: { title: "QAREEB AI Assistant", desc: "Secure server-side AI integration with honest local search fallback." },
    },
    {
      icon: Globe,
      ar: { title: "RTL / LTR ووضع داكن", desc: "تجربة عربية أصلية مع دعم الفرنسية والإنجليزية والوضع الداكن." },
      fr: { title: "RTL / LTR & thème sombre", desc: "Support natif arabe RTL, français, anglais et mode sombre." },
      en: { title: "RTL/LTR & Dark Mode", desc: "Native Arabic RTL alongside French, English, and light/dark themes." },
    },
    {
      icon: ShieldCheck,
      ar: { title: "خصوصية وأمان", desc: "لا نطلب أرقام البطاقة الوطنية، مع فصل صارم للصلاحيات." },
      fr: { title: "Sécurité et confidentialité", desc: "Aucune collecte de numéro CNIE et contrôle d'accès côté serveur." },
      en: { title: "Privacy & Security", desc: "No national ID collection, strict server-side RBAC, and clean policies." },
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <PublicHeader />
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        <div className="max-w-2xl space-y-2">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#102C4C] dark:text-white">
            {t.nav.features}
          </h1>
          <p className="text-base text-[var(--muted)]">{t.tagline}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, idx) => {
            const Icon = f.icon;
            return (
              <div key={idx} className="qareeb-card p-6 space-y-3">
                <div className="w-11 h-11 rounded-xl bg-[#2878C8]/10 text-[#2878C8] flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <h2 className="font-bold text-lg text-[var(--foreground)]">{f[lang].title}</h2>
                <p className="text-sm text-[var(--muted)] leading-relaxed">{f[lang].desc}</p>
              </div>
            );
          })}
        </div>

        <div className="pt-2">
          <Link href="/register" className="qareeb-btn-primary inline-block px-6 py-3 text-sm">
            {t.nav.getStarted}
          </Link>
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}
