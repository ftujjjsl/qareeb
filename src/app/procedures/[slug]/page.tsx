"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  Building2,
  Calendar,
  Clock,
  ExternalLink,
  FileText,
  ListChecks,
  MapPin,
  Share2,
  Users,
} from "lucide-react";
import { PublicHeader } from "@/components/PublicHeader";
import { PublicFooter } from "@/components/PublicFooter";
import { StatusBadge } from "@/components/StatusBadge";
import { useApp } from "@/components/AppProvider";
import { Category, Procedure } from "@/lib/types";

export default function ProcedureDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { lang, dir, t, user, notify } = useApp();
  const router = useRouter();
  const ArrowBackIcon = dir === "rtl" ? ArrowRight : ArrowLeft;

  const [procedure, setProcedure] = useState<Procedure | null>(null);
  const [category, setCategory] = useState<Category | null>(null);
  const [related, setRelated] = useState<Procedure[]>([]);
  const [isSaved, setIsSaved] = useState(false);
  const [loading, setLoading] = useState(true);
  const [notFoundState, setNotFoundState] = useState(false);

  useEffect(() => {
    setLoading(true);
    fetch(`/api/procedures/${encodeURIComponent(slug)}`)
      .then(async (r) => {
        if (r.status === 404) {
          setNotFoundState(true);
          return;
        }
        const d = await r.json();
        setProcedure(d.procedure || null);
        setCategory(d.category || null);
        setRelated(d.related || []);
        setIsSaved(Boolean(d.isSaved));
      })
      .catch(() => setNotFoundState(true))
      .finally(() => setLoading(false));
  }, [slug]);

  const handleToggleSave = async () => {
    if (!procedure) return;
    if (!user) {
      router.push(`/login?next=/procedures/${procedure.slug}`);
      return;
    }
    try {
      if (isSaved) {
        const res = await fetch(`/api/saved?procedureId=${encodeURIComponent(procedure.id)}`, {
          method: "DELETE",
        });
        if (res.ok) {
          setIsSaved(false);
          notify(
            lang === "ar"
              ? "تمت إزالة الإجراء من المحفوظات"
              : lang === "fr"
              ? "Retiré des favoris"
              : "Removed from saved",
            "info"
          );
        }
      } else {
        const res = await fetch("/api/saved", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ procedureId: procedure.id }),
        });
        if (res.ok) {
          setIsSaved(true);
          notify(t.procedures.saved, "success");
        }
      }
    } catch {
      notify(t.common.error, "error");
    }
  };

  const handleCreateChecklist = async () => {
    if (!procedure) return;
    if (!user) {
      router.push(`/login?next=/procedures/${procedure.slug}`);
      return;
    }
    try {
      const res = await fetch("/api/checklists", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: procedure.title[lang],
          procedureId: procedure.id,
          items: procedure.requiredDocuments[lang],
        }),
      });
      if (res.ok) {
        notify(
          lang === "ar"
            ? "تم إنشاء قائمة الوثائق بنجاح!"
            : lang === "fr"
            ? "Checklist créée avec succès !"
            : "Checklist created successfully!",
          "success"
        );
        router.push("/dashboard/checklist");
      }
    } catch {
      notify(t.common.error, "error");
    }
  };

  const handleShare = async () => {
    const url = window.location.href;
    try {
      await navigator.clipboard.writeText(url);
      notify(t.procedures.copied, "success");
    } catch {
      notify(url, "info");
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <PublicHeader />
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Link
          href="/procedures"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--muted)] hover:text-[#2878C8] mb-6"
        >
          <ArrowBackIcon className="w-4 h-4" />
          {t.common.back}
        </Link>

        {loading ? (
          <div className="qareeb-card p-8 animate-pulse space-y-4">
            <div className="h-8 w-2/3 bg-[var(--surface-alt)] rounded" />
            <div className="h-4 w-full bg-[var(--surface-alt)] rounded" />
            <div className="h-4 w-5/6 bg-[var(--surface-alt)] rounded" />
          </div>
        ) : notFoundState || !procedure ? (
          <div className="qareeb-card p-12 text-center space-y-4">
            <h1 className="text-2xl font-bold text-[var(--foreground)]">
              {t.procedures.noResults}
            </h1>
            <Link href="/procedures" className="qareeb-btn-primary inline-block px-5 py-2.5 text-sm">
              {t.procedures.title}
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Header Card */}
            <div className="qareeb-card p-6 sm:p-8 space-y-5">
              <div className="flex flex-wrap items-center gap-2.5">
                {category && (
                  <Link
                    href={`/procedures?category=${encodeURIComponent(category.slug)}`}
                    className="text-xs font-semibold px-3 py-1 rounded-full bg-[#2878C8]/10 text-[#2878C8]"
                  >
                    {category.name[lang]}
                  </Link>
                )}
                <StatusBadge status={procedure.verificationStatus} />
              </div>

              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#102C4C] dark:text-white leading-tight">
                {procedure.title[lang]}
              </h1>

              <p className="text-base text-[var(--muted)] leading-relaxed">
                {procedure.description[lang]}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleToggleSave}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border transition-colors ${
                    isSaved
                      ? "bg-[#18B6A4]/12 border-[#18B6A4] text-[#0F766E] dark:text-[#2AD0BD]"
                      : "qareeb-btn-secondary"
                  }`}
                >
                  {isSaved ? (
                    <BookmarkCheck className="w-4 h-4" />
                  ) : (
                    <Bookmark className="w-4 h-4" />
                  )}
                  {isSaved ? t.procedures.saved : t.procedures.save}
                </button>

                <button
                  type="button"
                  onClick={handleCreateChecklist}
                  className="qareeb-btn-primary inline-flex items-center gap-2 px-4 py-2.5 text-sm"
                >
                  <ListChecks className="w-4 h-4" />
                  {t.procedures.createChecklist}
                </button>

                <button
                  type="button"
                  onClick={handleShare}
                  className="qareeb-btn-secondary inline-flex items-center gap-2 px-4 py-2.5 text-sm"
                >
                  <Share2 className="w-4 h-4" />
                  {t.procedures.share}
                </button>
              </div>
            </div>

            {/* Key Info Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="qareeb-card p-5 space-y-2">
                <h2 className="font-bold text-sm text-[var(--foreground)] flex items-center gap-2">
                  <Users className="w-4 h-4 text-[#2878C8]" />
                  {t.procedures.eligibility}
                </h2>
                <p className="text-sm text-[var(--muted)] leading-relaxed">
                  {procedure.eligibility[lang]}
                </p>
              </div>

              <div className="qareeb-card p-5 space-y-2">
                <h2 className="font-bold text-sm text-[var(--foreground)] flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#18B6A4]" />
                  {t.procedures.whereToApply}
                </h2>
                <p className="text-sm text-[var(--muted)] leading-relaxed">
                  {procedure.whereToApply[lang]}
                </p>
              </div>
            </div>

            {/* Required Documents */}
            <section className="qareeb-card p-6 space-y-4">
              <h2 className="text-lg font-bold text-[#102C4C] dark:text-white flex items-center gap-2">
                <FileText className="w-5 h-5 text-[#2878C8]" />
                {t.procedures.requiredDocs}
              </h2>
              <ul className="space-y-2.5">
                {procedure.requiredDocuments[lang].map((doc, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-[var(--foreground)]">
                    <span className="w-6 h-6 rounded-full bg-[#18B6A4]/15 text-[#0F766E] dark:text-[#2AD0BD] flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span className="leading-relaxed">{doc}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Step-by-step Instructions */}
            <section className="qareeb-card p-6 space-y-4">
              <h2 className="text-lg font-bold text-[#102C4C] dark:text-white flex items-center gap-2">
                <ListChecks className="w-5 h-5 text-[#18B6A4]" />
                {t.procedures.stepsTitle}
              </h2>
              <ol className="space-y-3">
                {procedure.instructions[lang].map((step, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-sm text-[var(--foreground)] p-3 rounded-xl bg-[var(--surface-alt)] border border-[var(--border)]"
                  >
                    <span className="w-6 h-6 rounded-lg bg-[#102C4C] text-white dark:bg-[#2878C8] flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span className="leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
            </section>

            {/* Fees & Processing Time (honest) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="qareeb-card p-5 space-y-1.5">
                <h3 className="text-sm font-bold text-[var(--foreground)] flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#F59E0B]" />
                  {t.procedures.feesLabel}
                </h3>
                <p className="text-sm text-[var(--muted)]">
                  {procedure.fees ? procedure.fees[lang] : t.procedures.checkAuthority}
                </p>
              </div>
              <div className="qareeb-card p-5 space-y-1.5">
                <h3 className="text-sm font-bold text-[var(--foreground)] flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#2878C8]" />
                  {t.procedures.timeLabel}
                </h3>
                <p className="text-sm text-[var(--muted)]">
                  {procedure.processingTime
                    ? procedure.processingTime[lang]
                    : t.procedures.checkAuthority}
                </p>
              </div>
            </div>

            {/* Official Source & Notes */}
            <section className="qareeb-card p-6 space-y-4">
              <h2 className="text-lg font-bold text-[#102C4C] dark:text-white flex items-center gap-2">
                <Building2 className="w-5 h-5 text-[#2878C8]" />
                {t.procedures.officialLinks}
              </h2>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-[var(--surface-alt)] border border-[var(--border)]">
                <div className="space-y-1">
                  <p className="text-sm font-bold text-[var(--foreground)]">
                    {procedure.sourceOrganization[lang]}
                  </p>
                  <p className="text-xs text-[var(--muted)]">
                    {t.procedures.lastVerified}:{" "}
                    {procedure.lastVerifiedAt
                      ? new Date(procedure.lastVerifiedAt).toLocaleDateString(
                          lang === "ar" ? "ar-MA" : lang === "fr" ? "fr-MA" : "en-US"
                        )
                      : t.procedures.notVerifiedYet}
                  </p>
                </div>
                <a
                  href={procedure.officialSourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="qareeb-btn-primary inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm shrink-0"
                >
                  {t.procedures.openOfficial}
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>

              {procedure.notes[lang].length > 0 && (
                <div className="rounded-xl border border-[#F59E0B]/25 bg-[#F59E0B]/5 p-4 space-y-2">
                  <h3 className="text-sm font-bold text-[#B45309] dark:text-[#FBBF24] flex items-center gap-2">
                    <AlertCircle className="w-4 h-4" />
                    {t.procedures.notesTitle}
                  </h3>
                  <ul className="list-disc list-inside space-y-1 text-xs sm:text-sm text-[var(--foreground)]/85">
                    {procedure.notes[lang].map((note, idx) => (
                      <li key={idx}>{note}</li>
                    ))}
                  </ul>
                </div>
              )}
            </section>

            {/* Related */}
            {related.length > 0 && (
              <section className="pt-4">
                <h2 className="text-xl font-bold text-[#102C4C] dark:text-white mb-4">
                  {t.procedures.related}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {related.map((r) => (
                    <Link
                      key={r.id}
                      href={`/procedures/${r.slug}`}
                      className="qareeb-card qareeb-card-hover p-4 space-y-2"
                    >
                      <StatusBadge status={r.verificationStatus} />
                      <h3 className="font-bold text-sm text-[var(--foreground)]">
                        {r.title[lang]}
                      </h3>
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </div>
        )}
      </main>
      <PublicFooter />
    </div>
  );
}
