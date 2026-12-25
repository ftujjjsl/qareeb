"use client";

import React, { useEffect, useState } from "react";
import { Bell, Check, Clock, Plus, Trash2 } from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { Reminder } from "@/lib/types";

export default function RemindersPage() {
  const { lang, t, notify } = useApp();
  const [reminders, setReminders] = useState<Reminder[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [reminderDate, setReminderDate] = useState("");
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    fetch("/api/reminders", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => setReminders(d.reminders || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !reminderDate) return;
    const res = await fetch("/api/reminders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: title.trim(), description, reminderDate }),
    });
    if (res.ok) {
      const data = await res.json();
      setReminders((prev) => [...prev, data.reminder]);
      setTitle("");
      setDescription("");
      setReminderDate("");
      notify(t.common.save, "success");
    }
  };

  const handleToggle = async (r: Reminder) => {
    const res = await fetch(`/api/reminders/${encodeURIComponent(r.id)}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: !r.completed }),
    });
    if (res.ok) {
      const data = await res.json();
      setReminders((prev) => prev.map((x) => (x.id === r.id ? data.reminder : x)));
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm(t.common.confirmDelete)) return;
    const res = await fetch(`/api/reminders/${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setReminders((prev) => prev.filter((x) => x.id !== id));
      notify(t.common.delete, "info");
    }
  };

  const now = new Date();
  now.setHours(0, 0, 0, 0);

  const upcoming = reminders.filter(
    (r) => !r.completed && new Date(r.reminderDate) >= now
  );
  const overdue = reminders.filter(
    (r) => !r.completed && new Date(r.reminderDate) < now
  );
  const completed = reminders.filter((r) => r.completed);

  const renderGroup = (
    heading: string,
    items: Reminder[],
    badgeClass: string
  ) => (
    <section className="space-y-3">
      <h2 className="text-sm font-bold flex items-center gap-2">
        <span className={`px-2.5 py-0.5 rounded-full text-xs ${badgeClass}`}>
          {items.length}
        </span>
        {heading}
      </h2>
      {items.length === 0 ? (
        <p className="text-xs text-[var(--muted)] px-1">—</p>
      ) : (
        <div className="space-y-2.5">
          {items.map((r) => (
            <div key={r.id} className="qareeb-card p-4 flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <button
                  type="button"
                  onClick={() => handleToggle(r)}
                  className={`mt-0.5 w-5 h-5 rounded-md flex items-center justify-center border shrink-0 ${
                    r.completed
                      ? "bg-[#16A34A] border-[#16A34A] text-white"
                      : "border-[var(--muted)]"
                  }`}
                >
                  {r.completed && <Check className="w-3.5 h-3.5" />}
                </button>
                <div>
                  <p className={`text-sm font-bold ${r.completed ? "line-through text-[var(--muted)]" : ""}`}>
                    {r.title}
                  </p>
                  {r.description && (
                    <p className="text-xs text-[var(--muted)] mt-0.5">{r.description}</p>
                  )}
                  <p className="text-xs text-[#2878C8] flex items-center gap-1 mt-1">
                    <Clock className="w-3 h-3" />
                    {new Date(r.reminderDate).toLocaleDateString(
                      lang === "ar" ? "ar-MA" : lang === "fr" ? "fr-MA" : "en-US"
                    )}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleDelete(r.id)}
                className="text-[var(--muted)] hover:text-[#DC2626]"
                aria-label="Delete reminder"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-2xl font-extrabold text-[#102C4C] dark:text-white">
          {t.dashboard.reminders}
        </h1>
      </div>

      <form onSubmit={handleAdd} className="qareeb-card p-5 space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder={
              lang === "ar" ? "عنوان التذكير" : lang === "fr" ? "Titre du rappel" : "Reminder title"
            }
            className="qareeb-input h-11 px-3.5 text-sm"
          />
          <input
            required
            type="date"
            value={reminderDate}
            onChange={(e) => setReminderDate(e.target.value)}
            className="qareeb-input h-11 px-3.5 text-sm"
          />
        </div>
        <input
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder={
            lang === "ar"
              ? "وصف مختصر (اختياري)"
              : lang === "fr"
              ? "Description courte (optionnel)"
              : "Short description (optional)"
          }
          className="qareeb-input w-full h-10 px-3.5 text-sm"
        />
        <button type="submit" className="qareeb-btn-primary h-10 px-5 text-sm inline-flex items-center gap-2">
          <Plus className="w-4 h-4" />
          {t.common.add}
        </button>
      </form>

      {loading ? (
        <p className="text-sm text-[var(--muted)]">{t.common.loading}</p>
      ) : reminders.length === 0 ? (
        <div className="qareeb-card p-12 text-center space-y-2">
          <Bell className="w-10 h-10 text-[var(--muted)] mx-auto" />
          <p className="text-sm text-[var(--muted)]">{t.dashboard.emptyReminders}</p>
        </div>
      ) : (
        <div className="space-y-6">
          {overdue.length > 0 &&
            renderGroup(
              lang === "ar" ? "متأخرة" : lang === "fr" ? "En retard" : "Overdue",
              overdue,
              "bg-[#DC2626]/10 text-[#DC2626]"
            )}
          {renderGroup(
            lang === "ar" ? "قادمة" : lang === "fr" ? "À venir" : "Upcoming",
            upcoming,
            "bg-[#2878C8]/10 text-[#2878C8]"
          )}
          {renderGroup(
            lang === "ar" ? "مكتملة" : lang === "fr" ? "Terminés" : "Completed",
            completed,
            "bg-[#16A34A]/10 text-[#16A34A]"
          )}
        </div>
      )}
    </div>
  );
}
