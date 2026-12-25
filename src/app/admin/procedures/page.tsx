"use client";

import React, { useEffect, useState } from "react";
import { Trash2 } from "lucide-react";
import { StatusBadge } from "@/components/StatusBadge";
import { useApp } from "@/components/AppProvider";
import { Category, Procedure, VerificationStatus } from "@/lib/types";

interface AdminProc extends Procedure {
  category: Category | null;
}

export default function AdminProceduresPage() {
  const { lang, t, notify } = useApp();
  const [procedures, setProcedures] = useState<AdminProc[]>([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    fetch("/api/admin/procedures", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => setProcedures(d.procedures || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const updateProcedure = async (id: string, patch: Record<string, unknown>) => {
    const res = await fetch(`/api/admin/procedures/${encodeURIComponent(id)}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patch),
    });
    if (res.ok) {
      load();
      notify(t.common.save, "success");
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm(t.common.confirmDelete)) return;
    const res = await fetch(`/api/admin/procedures/${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setProcedures((prev) => prev.filter((p) => p.id !== id));
      notify(t.common.delete, "info");
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold text-[#102C4C] dark:text-white">
        {lang === "ar" ? "إدارة الإجراءات" : lang === "fr" ? "Gestion des procédures" : "Manage Procedures"}
      </h1>

      {loading ? (
        <p className="text-sm text-[var(--muted)]">{t.common.loading}</p>
      ) : (
        <div className="space-y-3">
          {procedures.map((proc) => (
            <div key={proc.id} className="qareeb-card p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="space-y-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-bold text-sm">{proc.title[lang]}</p>
                  <StatusBadge status={proc.verificationStatus} />
                </div>
                <p className="text-xs text-[var(--muted)] truncate">
                  {proc.category?.name[lang]} — {proc.officialSourceUrl}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <select
                  aria-label="Verification status"
                  value={proc.verificationStatus}
                  onChange={(e) =>
                    updateProcedure(proc.id, {
                      verificationStatus: e.target.value as VerificationStatus,
                    })
                  }
                  className="qareeb-input h-9 px-2.5 text-xs"
                >
                  <option value="verified">{t.status.verified}</option>
                  <option value="needs_review">{t.status.needs_review}</option>
                  <option value="unverified">{t.status.unverified}</option>
                </select>

                <button
                  type="button"
                  onClick={() => updateProcedure(proc.id, { published: !proc.published })}
                  className={`h-9 px-3 rounded-lg text-xs font-semibold border ${
                    proc.published
                      ? "bg-[#16A34A]/10 text-[#16A34A] border-[#16A34A]/25"
                      : "bg-[var(--surface-alt)] text-[var(--muted)] border-[var(--border)]"
                  }`}
                >
                  {proc.published ? "Published" : "Draft"}
                </button>

                <button
                  type="button"
                  onClick={() => handleDelete(proc.id)}
                  aria-label="Delete procedure"
                  className="p-2 rounded-lg text-[#DC2626] hover:bg-[#DC2626]/10"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
