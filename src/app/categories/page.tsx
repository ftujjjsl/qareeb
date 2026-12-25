"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PublicHeader } from "@/components/PublicHeader";
import { PublicFooter } from "@/components/PublicFooter";
import { CategoryIcon } from "@/components/CategoryIcon";
import { useApp } from "@/components/AppProvider";
import { Category } from "@/lib/types";

interface CategoryWithCount extends Category {
  procedureCount: number;
}

export default function CategoriesPage() {
  const { lang, dir, t } = useApp();
  const ArrowIcon = dir === "rtl" ? ArrowLeft : ArrowRight;
  const [categories, setCategories] = useState<CategoryWithCount[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/categories")
      .then((r) => r.json())
      .then((d) => setCategories(d.categories || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <PublicHeader />
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-10 space-y-2">
          <h1 className="text-3xl font-extrabold text-[#102C4C] dark:text-white">
            {t.home.categoriesTitle}
          </h1>
          <p className="text-base text-[var(--muted)]">
            {t.home.categoriesSubtitle}
          </p>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="qareeb-card p-6 h-40 animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/procedures?category=${encodeURIComponent(cat.slug)}`}
                className="qareeb-card qareeb-card-hover p-6 flex flex-col gap-4 group"
              >
                <div className="w-12 h-12 rounded-xl bg-[#2878C8]/10 text-[#2878C8] group-hover:bg-[#102C4C] group-hover:text-white transition-colors flex items-center justify-center">
                  <CategoryIcon name={cat.icon} className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="font-bold text-lg text-[var(--foreground)]">
                    {cat.name[lang]}
                  </h2>
                  <p className="text-sm text-[var(--muted)] mt-1.5 leading-relaxed">
                    {cat.description[lang]}
                  </p>
                </div>
                <div className="mt-auto pt-3 border-t border-[var(--border)] flex items-center justify-between text-xs font-semibold text-[#18B6A4]">
                  <span>
                    {cat.procedureCount}{" "}
                    {lang === "ar"
                      ? "إجراء"
                      : lang === "fr"
                      ? "procédure(s)"
                      : "procedure(s)"}
                  </span>
                  <ArrowIcon className="w-4 h-4" />
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
      <PublicFooter />
    </div>
  );
}
