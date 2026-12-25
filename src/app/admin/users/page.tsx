"use client";

import React, { useEffect, useState } from "react";
import { useApp } from "@/components/AppProvider";
import { SafeUser } from "@/lib/types";

interface AdminUser extends SafeUser {
  savedCount: number;
  checklistsCount: number;
}

export default function AdminUsersPage() {
  const { lang } = useApp();
  const [users, setUsers] = useState<AdminUser[]>([]);

  useEffect(() => {
    fetch("/api/admin/users", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => setUsers(d.users || []))
      .catch(() => {});
  }, []);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold text-[#102C4C] dark:text-white">
        {lang === "ar" ? "المستخدمون المسجلون" : lang === "fr" ? "Utilisateurs inscrits" : "Registered Users"}
      </h1>
      <div className="qareeb-card overflow-x-auto">
        <table className="w-full text-sm text-start">
          <thead className="border-b border-[var(--border)] bg-[var(--surface-alt)] text-xs text-[var(--muted)]">
            <tr>
              <th className="p-3.5 text-start">Name</th>
              <th className="p-3.5 text-start">Email</th>
              <th className="p-3.5 text-start">Role</th>
              <th className="p-3.5 text-start">Saved</th>
              <th className="p-3.5 text-start">Checklists</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border)]">
            {users.map((u) => (
              <tr key={u.id}>
                <td className="p-3.5 font-semibold">{u.fullName}</td>
                <td className="p-3.5 text-[var(--muted)]">{u.email}</td>
                <td className="p-3.5">
                  <span
                    className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                      u.role === "admin"
                        ? "bg-[#18B6A4]/15 text-[#0F766E] dark:text-[#2AD0BD]"
                        : "bg-[var(--surface-alt)] text-[var(--foreground)]"
                    }`}
                  >
                    {u.role}
                  </span>
                </td>
                <td className="p-3.5">{u.savedCount}</td>
                <td className="p-3.5">{u.checklistsCount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
