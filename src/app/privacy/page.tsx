"use client";

import React from "react";
import { PublicHeader } from "@/components/PublicHeader";
import { PublicFooter } from "@/components/PublicFooter";
import { useApp } from "@/components/AppProvider";

export default function PrivacyPage() {
  const { lang, t } = useApp();

  return (
    <div className="min-h-screen flex flex-col">
      <PublicHeader />
      <main className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6">
        <h1 className="text-3xl font-extrabold text-[#102C4C] dark:text-white">
          {t.footer.privacy}
        </h1>
        <div className="qareeb-card p-6 sm:p-8 space-y-4 text-sm text-[var(--muted)] leading-relaxed">
          {lang === "ar" ? (
            <>
              <p>نجمع في قريب الحد الأدنى فقط من المعلومات اللازمة لتشغيل حسابك: الاسم الكامل، البريد الإلكتروني، اللغة المفضلة، والإجراءات أو القوائم والتذكيرات التي تختار حفظها.</p>
              <p>لا نطلب أبداً رقم البطاقة الوطنية أو كلمات المرور الخاصة بالبوابات الحكومية، ولا نخزن نسخاً من وثائق الهوية.</p>
              <p>يتم تجزئة كلمات المرور باستخدام خوارزمية scrypt ولا تُخزن بصيغة نص واضح مطلقاً. يمكنك حذف حسابك وجميع بياناتك في أي وقت من صفحة الإعدادات.</p>
            </>
          ) : lang === "fr" ? (
            <>
              <p>QAREEB collecte uniquement le strict nécessaire au fonctionnement de votre compte : nom complet, e-mail, langue préférée, favoris, checklists et rappels.</p>
              <p>Nous ne demandons jamais votre numéro de CNIE ni vos mots de passe de portails publics et ne stockons aucune pièce d&apos;identité.</p>
              <p>Les mots de passe sont chiffrés avec scrypt. Vous pouvez supprimer votre compte et toutes vos données à tout moment depuis les paramètres.</p>
            </>
          ) : (
            <>
              <p>QAREEB collects only the minimum information required to operate your account: full name, email address, preferred language, saved procedures, checklists, and reminders.</p>
              <p>We never ask for national identity numbers or government portal passwords, and we do not store uploaded identity documents by default.</p>
              <p>Passwords are hashed with scrypt and never stored in plain text. You may permanently delete your account and associated records from Settings at any time.</p>
            </>
          )}
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}
