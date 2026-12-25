"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  FileCheck2,
  Globe2,
  Layers,
  ListChecks,
  Search,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { PublicHeader } from "@/components/PublicHeader";
import { PublicFooter } from "@/components/PublicFooter";
import { CategoryIcon } from "@/components/CategoryIcon";
import { StatusBadge } from "@/components/StatusBadge";
import { useApp } from "@/components/AppProvider";
import { Category, Procedure } from "@/lib/types";

interface CategoryWithCount extends Category {
  procedureCount: number;
}

const faqItems = {
  ar: [
    {
      q: "هل منصة قريب (QAREEB) موقع حكومي رسمي؟",
      a: "لا. قريب منصة معلوماتية مستقلة تساعدك على فهم المساطر الإدارية وتنظيم وثائقك، وتحيلك دائماً إلى البوابات الرسمية مثل service-public.ma و cnie.ma و passeport.ma.",
    },
    {
      q: "هل أحتاج إلى إدخال رقم بطاقتي الوطنية؟",
      a: "أبداً. قريب لا يطلب رقم البطاقة الوطنية أو كلمات المرور الخاصة بالبوابات الحكومية.",
    },
    {
      q: "هل المعلومات حول الرسوم والوثائق مضمونة 100%؟",
      a: "المساطر الإدارية قد تتغير. نعرض حالة تحقق واضحة لكل إجراء، ونوصي دائماً بالتأكد من التفاصيل المحدثة عبر الرابط الرسمي قبل التوجه للإدارة.",
    },
    {
      q: "هل يعمل قريب بالعربية والفرنسية والإنجليزية؟",
      a: "نعم، الواجهة بالكامل تدعم اللغات الثلاث مع اتجاه RTL للعربية وLTR للفرنسية والإنجليزية.",
    },
  ],
  fr: [
    {
      q: "QAREEB est-il un site gouvernemental officiel ?",
      a: "Non. QAREEB est une plateforme d'information indépendante qui simplifie la compréhension des démarches et renvoie vers les portails officiels (service-public.ma, cnie.ma, passeport.ma, etc.).",
    },
    {
      q: "Dois-je saisir mon numéro de CNIE ?",
      a: "Jamais. QAREEB ne demande pas votre numéro d'identité nationale ni vos mots de passe administratifs.",
    },
    {
      q: "Les informations affichées sont-elles définitives ?",
      a: "Les procédures peuvent évoluer. Chaque fiche affiche un statut de vérification explicite et un lien direct vers la source officielle.",
    },
    {
      q: "Quelles langues sont prises en charge ?",
      a: "L'arabe (RTL), le français et l'anglais sont intégralement pris en charge dans toute l'application.",
    },
  ],
  en: [
    {
      q: "Is QAREEB an official Moroccan government website?",
      a: "No. QAREEB is an independent informational platform that helps explain administrative procedures and directs users to official portals like service-public.ma, cnie.ma, and passeport.ma.",
    },
    {
      q: "Do I need to enter my national ID number?",
      a: "Never. QAREEB does not ask for national ID numbers or government portal passwords.",
    },
    {
      q: "Are fees and requirements guaranteed to be up to date?",
      a: "Administrative procedures can change. Every guide displays a clear verification status and links directly to the official portal so you can confirm current details.",
    },
    {
      q: "Which languages does QAREEB support?",
      a: "Full Arabic (RTL), French (LTR), and English (LTR) support across the entire platform.",
    },
  ],
};

export default function HomePage() {
  const { lang, dir, t } = useApp();
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [categories, setCategories] = useState<CategoryWithCount[]>([]);
  const [procedures, setProcedures] = useState<Procedure[]>([]);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const ArrowIcon = dir === "rtl" ? ArrowLeft : ArrowRight;

  useEffect(() => {
    fetch("/api/categories")
      .then((r) => r.json())
      .then((d) => setCategories(d.categories || []))
      .catch(() => {});

    fetch("/api/procedures?sort=recent")
      .then((r) => r.json())
      .then((d) => setProcedures(d.procedures || []))
      .catch(() => {});
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    router.push(q ? `/procedures?q=${encodeURIComponent(q)}` : "/procedures");
  };

  const quickTags =
    lang === "ar"
      ? ["البطاقة الوطنية", "جواز السفر", "عقد الازدياد", "شهادة مدرسية"]
      : lang === "fr"
      ? ["Renouvellement CIN", "Passeport", "Acte de naissance", "ANAPEC"]
      : ["CNIE", "Passport", "Birth certificate", "Scholarship"];

  const benefitIcons = [
    Sparkles,
    ShieldCheck,
    ListChecks,
    ExternalLink,
    FileCheck2,
    Globe2,
  ];

  const popularProcedures = [...procedures]
    .sort((a, b) => b.viewsCount - a.viewsCount)
    .slice(0, 4);
  const recentProcedures = procedures.slice(0, 4);

  return (
    <div className="min-h-screen flex flex-col">
      <PublicHeader />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-[var(--border)] bg-[var(--surface)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-7 space-y-6">
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#102C4C] dark:text-white leading-[1.2]">
                  {t.hero.headline}
                </h1>
                <p className="text-base sm:text-lg text-[var(--muted)] leading-relaxed max-w-2xl">
                  {t.hero.subtitle}
                </p>

                <form
                  onSubmit={handleSearch}
                  className="max-w-xl flex flex-col sm:flex-row gap-2.5 pt-1"
                >
                  <div className="relative flex-1">
                    <Search className="w-5 h-5 text-[var(--muted)] absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none" />
                    <input
                      id="hero-search-input"
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder={t.hero.searchPlaceholder}
                      className="qareeb-input w-full h-12 ps-11 pe-4 text-sm sm:text-base"
                    />
                  </div>
                  <button
                    id="hero-search-submit"
                    type="submit"
                    className="qareeb-btn-primary h-12 px-6 text-sm sm:text-base inline-flex items-center justify-center gap-2 shrink-0"
                  >
                    {t.hero.searchButton}
                    <ArrowIcon className="w-4 h-4" />
                  </button>
                </form>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <span className="text-xs font-semibold text-[var(--muted)]">
                    {t.hero.quickTagsLabel}
                  </span>
                  {quickTags.map((tag) => (
                    <Link
                      key={tag}
                      href={`/procedures?q=${encodeURIComponent(tag)}`}
                      className="text-xs font-medium px-3 py-1 rounded-full border border-[var(--border)] bg-[var(--surface-alt)] text-[var(--foreground)] hover:border-[#2878C8] hover:text-[#2878C8] transition-colors"
                    >
                      {tag}
                    </Link>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Link
                    href="/procedures"
                    className="qareeb-btn-primary px-6 py-3 text-sm inline-flex items-center gap-2"
                  >
                    <Layers className="w-4 h-4" />
                    {t.hero.ctaPrimary}
                  </Link>
                  <Link
                    href="/dashboard/assistant"
                    className="qareeb-btn-secondary px-6 py-3 text-sm inline-flex items-center gap-2"
                  >
                    <Sparkles className="w-4 h-4 text-[#18B6A4]" />
                    {t.hero.ctaSecondary}
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-2xl overflow-hidden border border-[var(--border)] bg-[#F5F8FC] shadow-lg shadow-[#102C4C]/5">
                  <img
                    src="/images/hero-graphic.jpg"
                    alt="QAREEB geometric illustration of organized digital services"
                    className="w-full h-auto object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Categories */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#102C4C] dark:text-white">
                {t.home.categoriesTitle}
              </h2>
              <p className="text-sm sm:text-base text-[var(--muted)] mt-1.5">
                {t.home.categoriesSubtitle}
              </p>
            </div>
            <Link
              href="/categories"
              className="text-sm font-semibold text-[#2878C8] hover:underline inline-flex items-center gap-1.5 shrink-0"
            >
              {t.home.viewAllCategories}
              <ArrowIcon className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/procedures?category=${encodeURIComponent(cat.slug)}`}
                className="qareeb-card qareeb-card-hover p-5 flex flex-col gap-3 group"
              >
                <div className="w-11 h-11 rounded-xl bg-[#2878C8]/10 text-[#2878C8] group-hover:bg-[#102C4C] group-hover:text-white transition-colors flex items-center justify-center">
                  <CategoryIcon name={cat.icon} className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-[var(--foreground)] text-base">
                    {cat.name[lang]}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--muted)] mt-1 line-clamp-2 leading-relaxed">
                    {cat.description[lang]}
                  </p>
                </div>
                <div className="mt-auto pt-2 flex items-center justify-between text-xs font-semibold text-[#18B6A4]">
                  <span>
                    {cat.procedureCount}{" "}
                    {lang === "ar"
                      ? "إجراء"
                      : lang === "fr"
                      ? "fiche(s)"
                      : "guide(s)"}
                  </span>
                  <ArrowIcon className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* How It Works */}
        <section className="border-y border-[var(--border)] bg-[var(--surface)] py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#102C4C] dark:text-white">
                {t.home.howTitle}
              </h2>
              <p className="text-sm sm:text-base text-[var(--muted)] mt-2">
                {t.home.howSubtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {t.home.steps.map((step, idx) => (
                <div key={idx} className="qareeb-card p-6 relative">
                  <div className="w-10 h-10 rounded-xl bg-[#102C4C] text-white dark:bg-[#2878C8] flex items-center justify-center font-extrabold text-base mb-4">
                    {idx + 1}
                  </div>
                  <h3 className="text-lg font-bold text-[var(--foreground)] mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[var(--muted)] leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Popular & Recent Procedures */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-14">
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#102C4C] dark:text-white">
                {t.home.popularTitle}
              </h2>
              <Link
                href="/procedures"
                className="text-sm font-semibold text-[#2878C8] hover:underline inline-flex items-center gap-1.5"
              >
                {t.home.viewAllProcedures}
                <ArrowIcon className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {popularProcedures.map((proc) => (
                <Link
                  key={proc.id}
                  href={`/procedures/${proc.slug}`}
                  className="qareeb-card qareeb-card-hover p-5 flex flex-col gap-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-bold text-base text-[var(--foreground)] leading-snug">
                      {proc.title[lang]}
                    </h3>
                    <StatusBadge status={proc.verificationStatus} />
                  </div>
                  <p className="text-sm text-[var(--muted)] line-clamp-2 leading-relaxed">
                    {proc.description[lang]}
                  </p>
                  <div className="mt-auto pt-2 flex items-center justify-between text-xs text-[var(--muted)]">
                    <span className="truncate">{proc.sourceOrganization[lang]}</span>
                    <span className="text-[#2878C8] font-semibold inline-flex items-center gap-1 shrink-0">
                      <ArrowIcon className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-extrabold text-[#102C4C] dark:text-white mb-6">
              {t.home.recentTitle}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {recentProcedures.map((proc) => (
                <Link
                  key={proc.id}
                  href={`/procedures/${proc.slug}`}
                  className="qareeb-card qareeb-card-hover p-4 flex flex-col gap-2.5"
                >
                  <StatusBadge status={proc.verificationStatus} />
                  <h3 className="font-bold text-sm text-[var(--foreground)] line-clamp-2 leading-snug">
                    {proc.title[lang]}
                  </h3>
                  <p className="text-xs text-[var(--muted)] line-clamp-2">
                    {proc.description[lang]}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="border-y border-[var(--border)] bg-[var(--surface)] py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-center text-[#102C4C] dark:text-white mb-10">
              {t.home.benefitsTitle}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {t.home.benefits.map((b, i) => {
                const Icon = benefitIcons[i] || CheckCircle2;
                return (
                  <div key={i} className="qareeb-card p-5 flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-[#18B6A4]/12 text-[#18B6A4] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-[var(--foreground)] text-base">
                        {b.title}
                      </h3>
                      <p className="text-sm text-[var(--muted)] mt-1 leading-relaxed">
                        {b.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* FAQ Accordion */}
        <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-center text-[#102C4C] dark:text-white mb-8">
            {t.home.faqTitle}
          </h2>
          <div className="space-y-3">
            {faqItems[lang].map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} className="qareeb-card overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-5 py-4 text-start flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-[var(--foreground)]"
                    aria-expanded={isOpen}
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-[var(--muted)] shrink-0 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-sm text-[var(--muted)] leading-relaxed border-t border-[var(--border)] pt-3">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Final Call To Action */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <div className="rounded-2xl bg-[#102C4C] text-white px-6 py-12 sm:px-12 text-center space-y-5">
            <h2 className="text-2xl sm:text-3xl font-extrabold">
              {t.home.ctaTitle}
            </h2>
            <p className="text-sm sm:text-base text-white/80 max-w-2xl mx-auto">
              {t.home.ctaSubtitle}
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <Link
                href="/register"
                className="bg-[#18B6A4] hover:bg-[#139687] text-white font-semibold px-6 py-3 rounded-xl text-sm transition-colors inline-flex items-center gap-2"
              >
                {t.nav.getStarted}
                <ArrowIcon className="w-4 h-4" />
              </Link>
              <Link
                href="/procedures"
                className="bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3 rounded-xl text-sm border border-white/20 transition-colors"
              >
                {t.hero.ctaPrimary}
              </Link>
            </div>
          </div>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
}
