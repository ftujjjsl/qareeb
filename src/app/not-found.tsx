"use client";

import React from "react";
import Link from "next/link";
import { Compass, Home } from "lucide-react";
import { PublicHeader } from "@/components/PublicHeader";
import { PublicFooter } from "@/components/PublicFooter";
import { useApp } from "@/components/AppProvider";

export default function NotFound() {
  const { lang } = useApp();
  return (
    <div className="min-h-screen flex flex-col">
      <PublicHeader />
      <main className="flex-1 flex items-center justify-center px-4 py-20">
        <div className="max-w-md w-full text-center qareeb-card p-8 space-y-5">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-[#2878C8]/10 text-[#2878C8] flex items-center justify-center">
            <Compass className="w-7 h-7" />
          </div>
          <p className="text-sm font-bold text-[#18B6A4]">404</p>
          <h1 className="text-2xl font-extrabold text-[var(--foreground)]">
            {lang === "ar"
              ? "الصفحة غير موجودة"
              : lang === "fr"
              ? "Page introuvable"
              : "Page not found"}
          </h1>
          <p className="text-sm text-[var(--muted)] leading-relaxed">
            {lang === "ar"
              ? "الرابط الذي تبحث عنه غير متاح أو ربما تم نقله."
              : lang === "fr"
              ? "La page que vous recherchez n'existe pas ou a été déplacée."
              : "The page you are looking for doesn't exist or has been moved."}
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link href="/" className="qareeb-btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-sm">
              <Home className="w-4 h-4" />
              {lang === "ar" ? "الرئيسية" : lang === "fr" ? "Accueil" : "Home"}
            </Link>
            <Link href="/procedures" className="qareeb-btn-secondary px-5 py-2.5 text-sm">
              {lang === "ar" ? "دليل الإجراءات" : lang === "fr" ? "Procédures" : "Procedures"}
            </Link>
          </div>
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}
