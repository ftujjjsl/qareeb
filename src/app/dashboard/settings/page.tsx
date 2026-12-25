"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { Globe, Moon, Sun, Trash2 } from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { Language } from "@/lib/types";

export default function SettingsPage() {
  const { lang, setLang, theme, setTheme, t, user, setUser, notify } = useApp();
  const router = useRouter();

  const handleToggleNotifications = async () => {
    if (!user) return;
    const res = await fetch("/api/auth/me", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ notificationsEnabled: !user.notificationsEnabled }),
    });
    if (res.ok) {
      const data = await res.json();
      setUser(data.user);
      notify(t.common.save, "success");
    }
  };

  const handleDeleteAccount = async () => {
    if (!window.confirm(t.common.confirmDelete)) return;
    const res = await fetch("/api/auth/me", { method: "DELETE" });
    if (res.ok) {
      setUser(null);
      notify(
        lang === "ar"
          ? "تم حذف الحساب"
          : lang === "fr"
          ? "Compte supprimé"
          : "Account deleted",
        "info"
      );
      router.push("/");
    }
  };

  return (
    <div className="max-w-2xl space-y-6">
      <h1 className="text-2xl font-extrabold text-[#102C4C] dark:text-white">
        {t.dashboard.settings}
      </h1>

      <div className="qareeb-card p-6 space-y-6">
        {/* Language */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Globe className="w-5 h-5 text-[#2878C8]" />
            <div>
              <p className="font-bold text-sm">{t.auth.preferredLang}</p>
            </div>
          </div>
          <select
            value={lang}
            onChange={(e) => setLang(e.target.value as Language)}
            className="qareeb-input h-10 px-3 text-sm"
          >
            <option value="ar">العربية</option>
            <option value="fr">Français</option>
            <option value="en">English</option>
          </select>
        </div>

        {/* Theme */}
        <div className="flex items-center justify-between gap-4 pt-5 border-t border-[var(--border)]">
          <div className="flex items-center gap-3">
            {theme === "dark" ? (
              <Moon className="w-5 h-5 text-[#18B6A4]" />
            ) : (
              <Sun className="w-5 h-5 text-[#F59E0B]" />
            )}
            <p className="font-bold text-sm">
              {theme === "dark" ? t.common.darkMode : t.common.lightMode}
            </p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setTheme("light")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
                theme === "light"
                  ? "bg-[#102C4C] text-white border-[#102C4C]"
                  : "border-[var(--border)]"
              }`}
            >
              {t.common.lightMode}
            </button>
            <button
              type="button"
              onClick={() => setTheme("dark")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
                theme === "dark"
                  ? "bg-[#2878C8] text-white border-[#2878C8]"
                  : "border-[var(--border)]"
              }`}
            >
              {t.common.darkMode}
            </button>
          </div>
        </div>

        {/* Notifications */}
        <div className="flex items-center justify-between gap-4 pt-5 border-t border-[var(--border)]">
          <div>
            <p className="font-bold text-sm">
              {lang === "ar"
                ? "إشعارات التذكيرات داخل المتصفح"
                : lang === "fr"
                ? "Préférences de notifications locales"
                : "Local reminder notifications"}
            </p>
            <p className="text-xs text-[var(--muted)]">
              {lang === "ar"
                ? "لا نرسل رسائل SMS أو بريد إلكتروني خارجي في الوضع التجريبي."
                : lang === "fr"
                ? "Aucun SMS ou e-mail externe n'est envoyé en mode démo."
                : "No external SMS or email delivery is active in demo mode."}
            </p>
          </div>
          <button
            type="button"
            onClick={handleToggleNotifications}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold ${
              user?.notificationsEnabled
                ? "bg-[#16A34A] text-white"
                : "bg-[var(--surface-alt)] border border-[var(--border)]"
            }`}
          >
            {user?.notificationsEnabled ? "ON" : "OFF"}
          </button>
        </div>

        {/* Danger Zone */}
        <div className="pt-5 border-t border-[var(--border)] flex items-center justify-between gap-4">
          <div>
            <p className="font-bold text-sm text-[#DC2626]">
              {lang === "ar"
                ? "حذف الحساب نهائياً"
                : lang === "fr"
                ? "Supprimer mon compte"
                : "Delete account"}
            </p>
            <p className="text-xs text-[var(--muted)]">
              {lang === "ar"
                ? "سيتم حذف جميع بياناتك وقوائمك وتذكيراتك."
                : lang === "fr"
                ? "Toutes vos données seront définitivement supprimées."
                : "Removes all your saved procedures, checklists, and reminders."}
            </p>
          </div>
          <button
            type="button"
            onClick={handleDeleteAccount}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-[#DC2626]/10 text-[#DC2626] hover:bg-[#DC2626] hover:text-white transition-colors shrink-0"
          >
            <Trash2 className="w-3.5 h-3.5" />
            {t.common.delete}
          </button>
        </div>
      </div>
    </div>
  );
}
