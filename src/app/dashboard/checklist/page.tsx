"use client";

import React, { useEffect, useState } from "react";
import { Check, ListChecks, Plus, Trash2 } from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { ChecklistWithItems } from "@/lib/types";

export default function ChecklistPage() {
  const { lang, t, notify } = useApp();
  const [checklists, setChecklists] = useState<ChecklistWithItems[]>([]);
  const [newTitle, setNewTitle] = useState("");
  const [newItemTexts, setNewItemTexts] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    fetch("/api/checklists", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => setChecklists(d.checklists || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const handleCreateChecklist = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    const res = await fetch("/api/checklists", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: newTitle.trim(), items: [] }),
    });
    if (res.ok) {
      const data = await res.json();
      setChecklists((prev) => [data.checklist, ...prev]);
      setNewTitle("");
      notify(t.common.save, "success");
    }
  };

  const handleDeleteChecklist = async (id: string) => {
    if (!window.confirm(t.common.confirmDelete)) return;
    const res = await fetch(`/api/checklists/${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setChecklists((prev) => prev.filter((c) => c.id !== id));
      notify(t.common.delete, "info");
    }
  };

  const handleAddItem = async (checklistId: string) => {
    const text = (newItemTexts[checklistId] || "").trim();
    if (!text) return;
    const res = await fetch(`/api/checklists/${encodeURIComponent(checklistId)}/items`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: text }),
    });
    if (res.ok) {
      const data = await res.json();
      setChecklists((prev) =>
        prev.map((c) =>
          c.id === checklistId ? { ...c, items: [...c.items, data.item] } : c
        )
      );
      setNewItemTexts((prev) => ({ ...prev, [checklistId]: "" }));
    }
  };

  const handleToggleItem = async (checklistId: string, itemId: string, completed: boolean) => {
    const res = await fetch(
      `/api/checklists/${encodeURIComponent(checklistId)}/items/${encodeURIComponent(itemId)}`,
      {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ completed: !completed }),
      }
    );
    if (res.ok) {
      const data = await res.json();
      setChecklists((prev) =>
        prev.map((c) =>
          c.id === checklistId
            ? {
                ...c,
                items: c.items.map((i) => (i.id === itemId ? data.item : i)),
              }
            : c
        )
      );
    }
  };

  const handleUpdateNotes = async (checklistId: string, itemId: string, notes: string) => {
    await fetch(
      `/api/checklists/${encodeURIComponent(checklistId)}/items/${encodeURIComponent(itemId)}`,
      {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ notes }),
      }
    );
  };

  const handleDeleteItem = async (checklistId: string, itemId: string) => {
    const res = await fetch(
      `/api/checklists/${encodeURIComponent(checklistId)}/items/${encodeURIComponent(itemId)}`,
      { method: "DELETE" }
    );
    if (res.ok) {
      setChecklists((prev) =>
        prev.map((c) =>
          c.id === checklistId
            ? { ...c, items: c.items.filter((i) => i.id !== itemId) }
            : c
        )
      );
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-[#102C4C] dark:text-white">
          {t.dashboard.checklists}
        </h1>
        <p className="text-xs text-[var(--muted)] mt-1">
          {lang === "ar"
            ? "هذه القوائم شخصية للتنظيم فقط وليست إيداعاً رسمياً لدى أي إدارة."
            : lang === "fr"
            ? "Ces listes sont personnelles et ne constituent pas un dépôt officiel."
            : "Checklists are personal organizational tools and are not official submissions."}
        </p>
      </div>

      {/* Create New Checklist */}
      <form onSubmit={handleCreateChecklist} className="qareeb-card p-4 flex flex-col sm:flex-row gap-2.5">
        <input
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder={
            lang === "ar"
              ? "عنوان قائمة جديدة (مثال: ملف جواز السفر)"
              : lang === "fr"
              ? "Titre d'une nouvelle checklist (ex: Dossier passeport)"
              : "New checklist title (e.g., Passport file)"
          }
          className="qareeb-input flex-1 h-11 px-3.5 text-sm"
        />
        <button type="submit" className="qareeb-btn-primary h-11 px-5 text-sm inline-flex items-center justify-center gap-2 shrink-0">
          <Plus className="w-4 h-4" />
          {t.common.add}
        </button>
      </form>

      {loading ? (
        <p className="text-sm text-[var(--muted)]">{t.common.loading}</p>
      ) : checklists.length === 0 ? (
        <div className="qareeb-card p-12 text-center space-y-2">
          <ListChecks className="w-10 h-10 text-[var(--muted)] mx-auto" />
          <p className="text-sm text-[var(--muted)]">{t.dashboard.emptyChecklists}</p>
        </div>
      ) : (
        <div className="space-y-5">
          {checklists.map((chk) => {
            const done = chk.items.filter((i) => i.completed).length;
            const total = chk.items.length;
            const pct = total ? Math.round((done / total) * 100) : 0;

            return (
              <section key={chk.id} className="qareeb-card p-5 space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-bold text-[var(--foreground)]">{chk.title}</h2>
                    <p className="text-xs text-[var(--muted)] mt-0.5">
                      {done} / {total} ({pct}%)
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteChecklist(chk.id)}
                    aria-label="Delete checklist"
                    className="p-2 rounded-lg text-[#DC2626] hover:bg-[#DC2626]/10"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="h-2.5 rounded-full bg-[var(--surface-alt)] overflow-hidden">
                  <div
                    className="h-full bg-[#18B6A4] transition-all duration-300"
                    style={{ width: `${pct}%` }}
                  />
                </div>

                <div className="space-y-2">
                  {chk.items.map((item) => (
                    <div
                      key={item.id}
                      className="p-3 rounded-xl bg-[var(--surface-alt)] border border-[var(--border)] space-y-2"
                    >
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => handleToggleItem(chk.id, item.id, item.completed)}
                          aria-label={item.completed ? "Mark pending" : "Mark completed"}
                          className={`w-5 h-5 rounded-md flex items-center justify-center border shrink-0 transition-colors ${
                            item.completed
                              ? "bg-[#16A34A] border-[#16A34A] text-white"
                              : "border-[var(--muted)] bg-[var(--surface)]"
                          }`}
                        >
                          {item.completed && <Check className="w-3.5 h-3.5" />}
                        </button>
                        <span
                          className={`flex-1 text-sm ${
                            item.completed
                              ? "line-through text-[var(--muted)]"
                              : "text-[var(--foreground)] font-medium"
                          }`}
                        >
                          {item.title}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleDeleteItem(chk.id, item.id)}
                          aria-label="Delete item"
                          className="text-[var(--muted)] hover:text-[#DC2626]"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <input
                        defaultValue={item.notes}
                        onBlur={(e) => handleUpdateNotes(chk.id, item.id, e.target.value)}
                        placeholder={
                          lang === "ar"
                            ? "ملاحظة شخصية..."
                            : lang === "fr"
                            ? "Note personnelle..."
                            : "Personal note..."
                        }
                        className="w-full bg-transparent border-t border-[var(--border)] pt-1.5 text-xs text-[var(--muted)] focus:outline-none focus:text-[var(--foreground)]"
                      />
                    </div>
                  ))}
                </div>

                <div className="flex gap-2 pt-1">
                  <input
                    value={newItemTexts[chk.id] || ""}
                    onChange={(e) =>
                      setNewItemTexts((prev) => ({ ...prev, [chk.id]: e.target.value }))
                    }
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        handleAddItem(chk.id);
                      }
                    }}
                    placeholder={
                      lang === "ar"
                        ? "أضف وثيقة أو مهمة جديدة..."
                        : lang === "fr"
                        ? "Ajouter une pièce ou tâche..."
                        : "Add a custom document or item..."
                    }
                    className="qareeb-input flex-1 h-10 px-3 text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => handleAddItem(chk.id)}
                    className="qareeb-btn-secondary h-10 px-4 text-sm inline-flex items-center gap-1.5"
                  >
                    <Plus className="w-4 h-4" />
                    {t.common.add}
                  </button>
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
