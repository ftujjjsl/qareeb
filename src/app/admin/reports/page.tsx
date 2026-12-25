"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { StatusBadge } from "@/components/StatusBadge";
import { useApp } from "@/components/AppProvider";
import { Procedure } from "@/lib/types";

export default function AdminReportsPage() {
  const { lang } = useApp();
  const [needsReview, setNeedsReview] = useState<Procedure[]>([]);
  const [unverified, setUnverified] = useState<Procedure[]>([]);

  useEffect(() => {
    fetch("/api/admin/overview", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => {
        setNeedsReview(d.quality?.needsReview || []);
        setUnverified(d.quality?.unverified || []);
      })
      .catch(() => {});
  }, []);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold text-[#102C4C] dark:text-white">
        {lang === "ar" ? "تقارير جودة المحتوى" : lang === "fr" ? "Qualité du contenu" : "Content Quality Reports"}
      </h1>

      <section className="qareeb-card p-5 space-y-3">
        <h2 className="font-bold text-base">
          {lang === "ar" ? "تحتاج إلى مراجعة" : "Needs Review"} ({needsReview.length})
        </h2>
        <div className="space-y-2">
          {needsReview.map((p) => (
            <div key={p.id} className="flex items-center justify-between gap-2 p-3 rounded-lg bg-[var(--surface-alt)] border border-[var(--border)]">
              <Link href={`/procedures/${p.slug}`} className="text-sm font-semibold hover:text-[#2878C8]">
                {p.title[lang]}
              </Link>
              <StatusBadge status={p.verificationStatus} />
            </div>
          ))}
        </div>
      </section>

      <section className="qareeb-card p-5 space-y-3">
        <h2 className="font-bold text-base">
          {lang === "ar" ? "غير متحققة بعد" : "Unverified"} ({unverified.length})
        </h2>
        <div className="space-y-2">
          {unverified.map((p) => (
            <div key={p.id} className="flex items-center justify-between gap-2 p-3 rounded-lg bg-[var(--surface-alt)] border border-[var(--border)]">
              <Link href={`/procedures/${p.slug}`} className="text-sm font-semibold hover:text-[#2878C8]">
                {p.title[lang]}
              </Link>
              <StatusBadge status={p.verificationStatus} />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
