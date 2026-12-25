"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Filter,
  Search,
  X,
} from "lucide-react";
import { PublicHeader } from "@/components/PublicHeader";
import { PublicFooter } from "@/components/PublicFooter";
import { StatusBadge } from "@/components/StatusBadge";
import { useApp } from "@/components/AppProvider";
import { Category, Procedure } from "@/lib/types";

interface EnrichedProcedure extends Procedure {
  category: Category | null;
}

function ProceduresContent() {
  const { lang, dir, t } = useApp();
  const router = useRouter();
  const searchParams = useSearchParams();
  const ArrowIcon = dir === "rtl" ? ArrowLeft : ArrowRight;

  const [query, setQuery] = useState(searchParams.get("q") || "");
  const [category, setCategory] = useState(searchParams.get("category") || "all");
  const [status, setStatus] = useState(searchParams.get("status") || "all");
  const [sort, setSort] = useState(searchParams.get("sort") || "recent");
  const [categories, setCategories] = useState<Category[]>([]);
  const [procedures, setProcedures] = useState<EnrichedProcedure[]>([]);
  const [loading, setLoading] = useState(true);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("qareeb_recent_searches") || "[]");
      if (Array.isArray(saved)) setRecentSearches(saved.slice(0, 5));
    } catch {
      // ignore
    }
    fetch("/api/categories")
      .then((r) => r.json())
      .then((d) => setCategories(d.categories || []))
      .catch(() => {});
  }, []);

  useEffect(() => {
    const q = searchParams.get("q") || "";
    const c = searchParams.get("category") || "all";
    const s = searchParams.get("status") || "all";
    const so = searchParams.get("sort") || "recent";
    setQuery(q);
    setCategory(c);
    setStatus(s);
    setSort(so);

    setLoading(true);
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (c && c !== "all") params.set("category", c);
    if (s && s !== "all") params.set("status", s);
    if (so) params.set("sort", so);

    fetch(`/api/procedures?${params.toString()}`)
      .then((r) => r.json())
      .then((d) => setProcedures(d.procedures || []))
      .catch(() => setProcedures([]))
      .finally(() => setLoading(false));
  }, [searchParams]);

  const applyFilters = (next: {
    q?: string;
    category?: string;
    status?: string;
    sort?: string;
  }) => {
    const finalQ = next.q !== undefined ? next.q : query;
    const finalCat = next.category !== undefined ? next.category : category;
    const finalStatus = next.status !== undefined ? next.status : status;
    const finalSort = next.sort !== undefined ? next.sort : sort;

    if (finalQ.trim()) {
      const updated = [
        finalQ.trim(),
        ...recentSearches.filter((x) => x !== finalQ.trim()),
      ].slice(0, 5);
      setRecentSearches(updated);
      localStorage.setItem("qareeb_recent_searches", JSON.stringify(updated));
    }

    const params = new URLSearchParams();
    if (finalQ.trim()) params.set("q", finalQ.trim());
    if (finalCat && finalCat !== "all") params.set("category", finalCat);
    if (finalStatus && finalStatus !== "all") params.set("status", finalStatus);
    if (finalSort && finalSort !== "recent") params.set("sort", finalSort);
    router.push(`/procedures${params.toString() ? `?${params.toString()}` : ""}`);
  };

  const clearAll = () => {
    setQuery("");
    setCategory("all");
    setStatus("all");
    setSort("recent");
    router.push("/procedures");
  };

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8 space-y-2">
        <h1 className="text-3xl font-extrabold text-[#102C4C] dark:text-white">
          {t.procedures.title}
        </h1>
        <p className="text-sm sm:text-base text-[var(--muted)]">
          {t.procedures.subtitle}
        </p>
      </div>

      {/* Search & Filters Card */}
      <div className="qareeb-card p-5 mb-8 space-y-4">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            applyFilters({ q: query });
          }}
          className="flex flex-col sm:flex-row gap-2.5"
        >
          <div className="relative flex-1">
            <Search className="w-5 h-5 text-[var(--muted)] absolute top-1/2 -translate-y-1/2 start-3.5" />
            <input
              id="directory-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.procedures.searchPlaceholder}
              className="qareeb-input w-full h-11 ps-11 pe-10 text-sm"
            />
            {query && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => {
                  setQuery("");
                  applyFilters({ q: "" });
                }}
                className="absolute top-1/2 -translate-y-1/2 end-3 text-[var(--muted)] hover:text-[var(--foreground)]"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          <button type="submit" className="qareeb-btn-primary h-11 px-6 text-sm shrink-0">
            {t.hero.searchButton}
          </button>
        </form>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-[var(--muted)] shrink-0" />
            <select
              aria-label={t.procedures.allCategories}
              value={category}
              onChange={(e) => applyFilters({ category: e.target.value })}
              className="qareeb-input w-full h-10 px-3 text-sm"
            >
              <option value="all">{t.procedures.allCategories}</option>
              {categories.map((c) => (
                <option key={c.id} value={c.slug}>
                  {c.name[lang]}
                </option>
              ))}
            </select>
          </div>

          <select
            aria-label={t.procedures.allStatuses}
            value={status}
            onChange={(e) => applyFilters({ status: e.target.value })}
            className="qareeb-input w-full h-10 px-3 text-sm"
          >
            <option value="all">{t.procedures.allStatuses}</option>
            <option value="verified">{t.status.verified}</option>
            <option value="needs_review">{t.status.needs_review}</option>
            <option value="unverified">{t.status.unverified}</option>
          </select>

          <select
            aria-label="Sort procedures"
            value={sort}
            onChange={(e) => applyFilters({ sort: e.target.value })}
            className="qareeb-input w-full h-10 px-3 text-sm"
          >
            <option value="recent">{t.procedures.sortRecent}</option>
            <option value="popular">{t.procedures.sortPopular}</option>
          </select>
        </div>

        {(query || category !== "all" || status !== "all" || recentSearches.length > 0) && (
          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[var(--border)]">
            <div className="flex flex-wrap items-center gap-2">
              {recentSearches.length > 0 && (
                <>
                  <Clock className="w-3.5 h-3.5 text-[var(--muted)]" />
                  {recentSearches.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => applyFilters({ q: item })}
                      className="text-xs px-2.5 py-1 rounded-full bg-[var(--surface-alt)] text-[var(--foreground)] hover:text-[#2878C8] border border-[var(--border)]"
                    >
                      {item}
                    </button>
                  ))}
                </>
              )}
            </div>
            {(query || category !== "all" || status !== "all") && (
              <button
                type="button"
                onClick={clearAll}
                className="text-xs font-semibold text-[#DC2626] hover:underline"
              >
                {t.procedures.clearFilters}
              </button>
            )}
          </div>
        )}
      </div>

      {/* Results */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="qareeb-card p-6 animate-pulse space-y-3">
              <div className="h-5 w-2/3 bg-[var(--surface-alt)] rounded" />
              <div className="h-4 w-full bg-[var(--surface-alt)] rounded" />
              <div className="h-4 w-4/5 bg-[var(--surface-alt)] rounded" />
            </div>
          ))}
        </div>
      ) : procedures.length === 0 ? (
        <div className="qareeb-card p-12 text-center space-y-3">
          <Search className="w-10 h-10 text-[var(--muted)] mx-auto" />
          <h2 className="text-lg font-bold text-[var(--foreground)]">
            {t.procedures.noResults}
          </h2>
          <p className="text-sm text-[var(--muted)]">{t.procedures.noResultsHint}</p>
          <button
            type="button"
            onClick={clearAll}
            className="qareeb-btn-secondary px-5 py-2 text-sm mt-2"
          >
            {t.procedures.clearFilters}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {procedures.map((proc) => (
            <Link
              key={proc.id}
              href={`/procedures/${proc.slug}`}
              className="qareeb-card qareeb-card-hover p-5 flex flex-col gap-3"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  {proc.category && (
                    <span className="text-xs font-semibold text-[#2878C8]">
                      {proc.category.name[lang]}
                    </span>
                  )}
                  <h2 className="font-bold text-base sm:text-lg text-[var(--foreground)] leading-snug">
                    {proc.title[lang]}
                  </h2>
                </div>
                <StatusBadge status={proc.verificationStatus} />
              </div>
              <p className="text-sm text-[var(--muted)] line-clamp-2 leading-relaxed">
                {proc.description[lang]}
              </p>
              <div className="mt-auto pt-3 border-t border-[var(--border)] flex items-center justify-between text-xs text-[var(--muted)]">
                <span className="truncate">{proc.sourceOrganization[lang]}</span>
                <span className="text-[#2878C8] font-semibold inline-flex items-center gap-1 shrink-0">
                  {lang === "ar" ? "عرض التفاصيل" : lang === "fr" ? "Voir la fiche" : "View guide"}
                  <ArrowIcon className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}

export default function ProceduresPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <PublicHeader />
      <Suspense fallback={<div className="flex-1 p-12 text-center text-sm">Loading...</div>}>
        <ProceduresContent />
      </Suspense>
      <PublicFooter />
    </div>
  );
}
