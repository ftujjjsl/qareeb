"use client";

import React from "react";
import Link from "next/link";
import { Compass, ShieldAlert, ShieldCheck, Users } from "lucide-react";
import { PublicHeader } from "@/components/PublicHeader";
import { PublicFooter } from "@/components/PublicFooter";
import { useApp } from "@/components/AppProvider";

export default function AboutPage() {
  const { lang, t } = useApp();

  const content = {
    ar: {
      title: "عن منصة قريب (QAREEB)",
      subtitle:
        "مبادرة رقمية مستقلة تهدف إلى تبسيط فهم الإجراءات الإدارية اليومية في المغرب.",
      missionTitle: "رؤيتنا ورسالتنا",
      mission:
        "نسعى في قريب إلى جعل المعلومات الإدارية أوضح وأقرب لكل مواطن وطالب وأسرة وباحث عن عمل. بدلاً من التشتت بين عدة مصادر، يجمع قريب الإرشادات الأساسية، قوائم الوثائق، والروابط المباشرة نحو البوابات الرسمية في تجربة واحدة بسيطة ومتعددة اللغات.",
      audienceTitle: "لمن صُممت المنصة؟",
      audience:
        "الطلبة والتلاميذ، الشباب، الآباء والأسر، الموظفون، الباحثون عن عمل، ورواد الأعمال وكل من يرغب في تجهيز ملفاته الإدارية بطريقة منظمة.",
      trustTitle: "استقلالية وشفافية",
      trust:
        "نؤكد دائماً أن قريب ليست مؤسسة حكومية ولا تمثل أي وزارة. نُميّز بوضوح بين المعلومات المتحقق منها وما يحتاج إلى مراجعة، ولا نختلق أبداً رسوماً أو مواعيد أو روابط رسمية.",
    },
    fr: {
      title: "À propos de QAREEB",
      subtitle:
        "Une initiative numérique indépendante pour rendre les démarches administratives au Maroc plus claires et accessibles.",
      missionTitle: "Notre mission",
      mission:
        "QAREEB aide les citoyens, étudiants, familles et chercheurs d'emploi à comprendre les démarches essentielles, organiser leurs pièces justificatives et accéder directement aux portails officiels marocains dans une interface simple et multilingue.",
      audienceTitle: "Pour qui ?",
      audience:
        "Étudiants, jeunes, parents, salariés, demandeurs d'emploi, entrepreneurs et toute personne souhaitant préparer ses dossiers sans stress.",
      trustTitle: "Indépendance et transparence",
      trust:
        "QAREEB n'est pas une plateforme gouvernementale. Nous distinguons explicitement le statut de vérification de chaque fiche et n'inventons jamais de frais, délais ou liens officiels.",
    },
    en: {
      title: "About QAREEB",
      subtitle:
        "An independent digital initiative designed to make Moroccan administrative procedures clearer and easier to organize.",
      missionTitle: "Our Mission",
      mission:
        "QAREEB helps citizens, students, families, and job seekers understand essential administrative procedures, organize required documents, and reach official Moroccan public portals through one clean, multilingual platform.",
      audienceTitle: "Who It's For",
      audience:
        "Students, young adults, parents, employees, job seekers, entrepreneurs, and anyone unfamiliar with online administrative processes.",
      trustTitle: "Independence & Transparency",
      trust:
        "QAREEB is not a government entity. We clearly distinguish verified information from guides needing review, and we never fabricate fees, processing times, or official URLs.",
    },
  }[lang];

  return (
    <div className="min-h-screen flex flex-col">
      <PublicHeader />
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <div className="space-y-3">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#102C4C] dark:text-white">
            {content.title}
          </h1>
          <p className="text-base sm:text-lg text-[var(--muted)] leading-relaxed">
            {content.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="qareeb-card p-6 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#2878C8]/10 text-[#2878C8] flex items-center justify-center">
              <Compass className="w-5 h-5" />
            </div>
            <h2 className="font-bold text-lg text-[var(--foreground)]">{content.missionTitle}</h2>
            <p className="text-sm text-[var(--muted)] leading-relaxed">{content.mission}</p>
          </div>
          <div className="qareeb-card p-6 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#18B6A4]/12 text-[#18B6A4] flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
            <h2 className="font-bold text-lg text-[var(--foreground)]">{content.audienceTitle}</h2>
            <p className="text-sm text-[var(--muted)] leading-relaxed">{content.audience}</p>
          </div>
          <div className="qareeb-card p-6 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#16A34A]/10 text-[#16A34A] flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h2 className="font-bold text-lg text-[var(--foreground)]">{content.trustTitle}</h2>
            <p className="text-sm text-[var(--muted)] leading-relaxed">{content.trust}</p>
          </div>
        </div>

        <div className="rounded-xl border border-[#F59E0B]/30 bg-[#F59E0B]/5 p-5 flex items-start gap-3">
          <ShieldAlert className="w-5 h-5 text-[#F59E0B] shrink-0 mt-0.5" />
          <p className="text-sm text-[var(--foreground)]/90 leading-relaxed">{t.disclaimer}</p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link href="/procedures" className="qareeb-btn-primary px-6 py-2.5 text-sm">
            {t.hero.ctaPrimary}
          </Link>
          <Link href="/contact" className="qareeb-btn-secondary px-6 py-2.5 text-sm">
            {t.nav.contact}
          </Link>
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}
