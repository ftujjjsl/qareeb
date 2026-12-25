"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Bookmark, ExternalLink, Search, Trash2 } from "lucide-react";
import { StatusBadge } from "@/components/StatusBadge";
import { useApp } from "@/components/AppProvider";
import { Procedure } from "@/lib/types";

interface SavedRow {
  id: string;
  folder: string;
  procedure: Procedure;
}

export default function SavedProceduresPage() {
  const { lang, t, notify } = useApp();
  const [rows, setRows] = useState<SavedRow[]>([]);
  const [filter, setFilter] = useState("");
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    fetch("/api/saved", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => setRows(d.saved || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const handleRemove = async (id: string) => {
    if (!window.confirm(t.common.confirmDelete)) return;
    const res = await fetch(`/api/saved?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setRows((prev) => prev.filter((r) => r.id !== id));
      notify(
        lang === "ar"
          ? "تمت الإزالة من المحفوظات"
          : lang === "fr"
          ? "Supprimé des favoris"
          : "Removed from saved",
        "success"
      );
    }
  };

  const filtered = rows.filter((r) => {
    const q = filter.trim().toLowerCase();
    if (!q) return true;
    return (
      r.procedure.title.ar.toLowerCase().includes(q) ||
      r.procedure.title.fr.toLowerCase().includes(q) ||
      r.procedure.title.en.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="text-2xl font-extrabold text-[#102C4C] dark:text-white">
          {t.dashboard.saved}
        </h1>
        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-[var(--muted)] absolute top-1/2 -translate-y-1/2 start-3" />
          <input
            type="search"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            placeholder={t.hero.searchButton}
            className="qareeb-input w-full h-10 ps-9 pe-3 text-sm"
          />
        </div>
      </div>

      {loading ? (
        <p className="text-sm text-[var(--muted)]">{t.common.loading}</p>
      ) : filtered.length === 0 ? (
        <div className="qareeb-card p-12 text-center space-y-3">
          <Bookmark className="w-10 h-10 text-[var(--muted)] mx-auto" />
          <p className="text-sm text-[var(--muted)]">{t.dashboard.emptySaved}</p>
          <Link href="/procedures" className="qareeb-btn-primary inline-block px-5 py-2 text-sm">
            {t.hero.ctaPrimary}
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((row) => (
            <div key={row.id} className="qareeb-card p-5 flex flex-col gap-3">
              <div className="flex items-start justify-between gap-2">
                <Link
                  href={`/procedures/${row.procedure.slug}`}
                  className="font-bold text-base hover:text-[#2878C8] transition-colors"
                >
                  {row.procedure.title[lang]}
                </Link>
                <StatusBadge status={row.procedure.verificationStatus} />
              </div>
              <p className="text-sm text-[var(--muted)] line-clamp-2">
                {row.procedure.description[lang]}
              </p>
              <div className="mt-auto pt-3 border-t border-[var(--border)] flex items-center justify-between">
                <a
                  href={row.procedure.officialSourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-[#2878C8] inline-flex items-center gap-1 hover:underline"
                >
                  {t.procedures.openOfficial}
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => handleRemove(row.id)}
                  className="text-xs font-semibold text-[#DC2626] inline-flex items-center gap-1 hover:underline"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  {t.common.delete}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
