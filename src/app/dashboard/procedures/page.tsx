"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { StatusBadge } from "@/components/StatusBadge";
import { useApp } from "@/components/AppProvider";
import { Procedure } from "@/lib/types";

function DashboardProceduresContent() {
  const { lang, t } = useApp();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") || "");
  const [procedures, setProcedures] = useState<Procedure[]>([]);
  const [loading, setLoading] = useState(true);

  const load = (q: string) => {
    setLoading(true);
    fetch(`/api/procedures${q ? `?q=${encodeURIComponent(q)}` : ""}`)
      .then((r) => r.json())
      .then((d) => setProcedures(d.procedures || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load(searchParams.get("q") || "");
  }, [searchParams]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-[#102C4C] dark:text-white">
          {t.dashboard.procedures}
        </h1>
        <p className="text-sm text-[var(--muted)] mt-1">{t.procedures.subtitle}</p>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          load(query);
        }}
        className="flex gap-2"
      >
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[var(--muted)] absolute top-1/2 -translate-y-1/2 start-3.5" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.procedures.searchPlaceholder}
            className="qareeb-input w-full h-11 ps-10 pe-4 text-sm"
          />
        </div>
        <button type="submit" className="qareeb-btn-primary h-11 px-5 text-sm">
          {t.hero.searchButton}
        </button>
      </form>

      {loading ? (
        <div className="text-sm text-[var(--muted)]">{t.common.loading}</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {procedures.map((proc) => (
            <Link
              key={proc.id}
              href={`/procedures/${proc.slug}`}
              className="qareeb-card qareeb-card-hover p-5 space-y-2.5"
            >
              <div className="flex items-start justify-between gap-2">
                <h2 className="font-bold text-base">{proc.title[lang]}</h2>
                <StatusBadge status={proc.verificationStatus} />
              </div>
              <p className="text-sm text-[var(--muted)] line-clamp-2">{proc.description[lang]}</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default function DashboardProceduresPage() {
  return (
    <Suspense fallback={<div className="text-sm">Loading...</div>}>
      <DashboardProceduresContent />
    </Suspense>
  );
}
