"use client";

import React, { useEffect, useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { Category } from "@/lib/types";

interface AdminCategory extends Category {
  procedureCount: number;
}

export default function AdminCategoriesPage() {
  const { lang, t, notify } = useApp();
  const [categories, setCategories] = useState<AdminCategory[]>([]);

  const load = () => {
    fetch("/api/admin/categories", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => setCategories(d.categories || []))
      .catch(() => {});
  };

  useEffect(load, []);

  const toggleVisible = async (cat: AdminCategory) => {
    const res = await fetch(`/api/admin/categories/${encodeURIComponent(cat.id)}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ visible: !cat.visible }),
    });
    if (res.ok) {
      load();
      notify(t.common.save, "success");
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold text-[#102C4C] dark:text-white">
        {t.nav.categories}
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {categories.map((cat) => (
          <div key={cat.id} className="qareeb-card p-5 flex items-center justify-between gap-4">
            <div>
              <p className="font-bold text-sm">{cat.name[lang]}</p>
              <p className="text-xs text-[var(--muted)] mt-0.5">
                {cat.slug} • {cat.procedureCount} procedure(s)
              </p>
            </div>
            <button
              type="button"
              onClick={() => toggleVisible(cat)}
              className="qareeb-btn-secondary px-3 py-1.5 text-xs inline-flex items-center gap-1.5"
            >
              {cat.visible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
              {cat.visible ? "Visible" : "Hidden"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
