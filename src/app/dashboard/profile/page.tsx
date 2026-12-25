"use client";

import React, { useState } from "react";
import { User } from "lucide-react";
import { useApp } from "@/components/AppProvider";

export default function ProfilePage() {
  const { lang, t, user, setUser, notify } = useApp();
  const [fullName, setFullName] = useState(user?.fullName || "");
  const [saving, setSaving] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/auth/me", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName }),
      });
      if (res.ok) {
        const data = await res.json();
        setUser(data.user);
        notify(t.common.save, "success");
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-2xl space-y-6">
      <h1 className="text-2xl font-extrabold text-[#102C4C] dark:text-white">
        {t.dashboard.profile}
      </h1>

      <div className="qareeb-card p-6 space-y-6">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-[#102C4C] text-white flex items-center justify-center">
            <User className="w-6 h-6" />
          </div>
          <div>
            <p className="font-bold text-lg">{user?.fullName}</p>
            <p className="text-sm text-[var(--muted)]">{user?.email}</p>
          </div>
        </div>

        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label htmlFor="profile-name" className="block text-sm font-semibold mb-1.5">
              {t.auth.fullName}
            </label>
            <input
              id="profile-name"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="qareeb-input w-full h-11 px-3.5 text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-1.5">{t.auth.email}</label>
            <input
              disabled
              value={user?.email || ""}
              className="qareeb-input w-full h-11 px-3.5 text-sm opacity-70"
            />
          </div>

          <div className="grid grid-cols-2 gap-4 text-xs text-[var(--muted)] pt-2">
            <div className="p-3 rounded-xl bg-[var(--surface-alt)] border border-[var(--border)]">
              <p className="font-semibold text-[var(--foreground)]">{t.auth.preferredLang}</p>
              <p className="mt-1 uppercase">{user?.preferredLanguage}</p>
            </div>
            <div className="p-3 rounded-xl bg-[var(--surface-alt)] border border-[var(--border)]">
              <p className="font-semibold text-[var(--foreground)]">
                {lang === "ar" ? "تاريخ الإنشاء" : lang === "fr" ? "Créé le" : "Created"}
              </p>
              <p className="mt-1">
                {user?.createdAt
                  ? new Date(user.createdAt).toLocaleDateString(
                      lang === "ar" ? "ar-MA" : lang === "fr" ? "fr-MA" : "en-US"
                    )
                  : "—"}
              </p>
            </div>
          </div>

          <button type="submit" disabled={saving} className="qareeb-btn-primary px-6 py-2.5 text-sm">
            {saving ? t.common.loading : t.common.save}
          </button>
        </form>
      </div>
    </div>
  );
}
