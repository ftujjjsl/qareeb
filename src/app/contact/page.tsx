"use client";

import React, { useState } from "react";
import { CheckCircle2, Mail, Send } from "lucide-react";
import { PublicHeader } from "@/components/PublicHeader";
import { PublicFooter } from "@/components/PublicFooter";
import { useApp } from "@/components/AppProvider";

export default function ContactPage() {
  const { lang, t, notify } = useApp();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || t.common.error);
        return;
      }
      setSent(true);
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
      notify(
        lang === "ar"
          ? "تم إرسال رسالتك بنجاح"
          : lang === "fr"
          ? "Votre message a été envoyé"
          : "Your message was sent successfully",
        "success"
      );
    } catch {
      setError(t.common.error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <PublicHeader />
      <main className="flex-1 max-w-2xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6">
        <div className="space-y-2">
          <div className="w-11 h-11 rounded-xl bg-[#2878C8]/10 text-[#2878C8] flex items-center justify-center">
            <Mail className="w-5 h-5" />
          </div>
          <h1 className="text-3xl font-extrabold text-[#102C4C] dark:text-white">
            {t.nav.contact}
          </h1>
          <p className="text-sm sm:text-base text-[var(--muted)]">
            {lang === "ar"
              ? "شاركنا ملاحظاتك أو اقترح إجراءً إدارياً لإضافته إلى الدليل."
              : lang === "fr"
              ? "Partagez vos suggestions ou proposez une démarche à ajouter."
              : "Share your feedback or suggest a procedure to add to the directory."}
          </p>
        </div>

        {sent ? (
          <div className="qareeb-card p-8 text-center space-y-3">
            <CheckCircle2 className="w-12 h-12 text-[#16A34A] mx-auto" />
            <h2 className="text-xl font-bold text-[var(--foreground)]">
              {lang === "ar" ? "شكراً لتواصلك!" : lang === "fr" ? "Merci !" : "Thank you!"}
            </h2>
            <p className="text-sm text-[var(--muted)]">
              {lang === "ar"
                ? "تم حفظ رسالتك في النظام بنجاح."
                : lang === "fr"
                ? "Votre message a bien été enregistré."
                : "Your message has been saved successfully."}
            </p>
            <button
              type="button"
              onClick={() => setSent(false)}
              className="qareeb-btn-secondary px-5 py-2 text-sm"
            >
              {lang === "ar" ? "إرسال رسالة أخرى" : lang === "fr" ? "Nouveau message" : "Send another"}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="qareeb-card p-6 space-y-4">
            {error && (
              <div className="rounded-lg bg-[#DC2626]/10 border border-[#DC2626]/25 px-4 py-2.5 text-sm text-[#DC2626]">
                {error}
              </div>
            )}
            <div>
              <label htmlFor="contact-name" className="block text-sm font-semibold mb-1.5">
                {t.auth.fullName}
              </label>
              <input
                id="contact-name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="qareeb-input w-full h-11 px-3.5 text-sm"
              />
            </div>
            <div>
              <label htmlFor="contact-email" className="block text-sm font-semibold mb-1.5">
                {t.auth.email}
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="qareeb-input w-full h-11 px-3.5 text-sm"
              />
            </div>
            <div>
              <label htmlFor="contact-subject" className="block text-sm font-semibold mb-1.5">
                {lang === "ar" ? "الموضوع" : lang === "fr" ? "Sujet" : "Subject"}
              </label>
              <input
                id="contact-subject"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="qareeb-input w-full h-11 px-3.5 text-sm"
              />
            </div>
            <div>
              <label htmlFor="contact-message" className="block text-sm font-semibold mb-1.5">
                {lang === "ar" ? "الرسالة" : lang === "fr" ? "Message" : "Message"}
              </label>
              <textarea
                id="contact-message"
                required
                minLength={10}
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="qareeb-input w-full p-3.5 text-sm"
              />
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="qareeb-btn-primary inline-flex items-center gap-2 px-6 py-2.5 text-sm disabled:opacity-60"
            >
              <Send className="w-4 h-4" />
              {submitting ? t.common.loading : t.assistant.send}
            </button>
          </form>
        )}
      </main>
      <PublicFooter />
    </div>
  );
}
