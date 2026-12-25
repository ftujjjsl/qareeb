"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AlertTriangle, ExternalLink, Send, Sparkles, Trash2 } from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { AssistantMessage } from "@/lib/types";

export default function AssistantPage() {
  const { lang, t, notify } = useApp();
  const [messages, setMessages] = useState<AssistantMessage[]>([]);
  const [aiConfigured, setAiConfigured] = useState(false);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [loading, setLoading] = useState(true);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    fetch("/api/assistant", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => {
        setAiConfigured(Boolean(d.aiConfigured));
        setMessages(d.messages || []);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, sending]);

  const sendMessage = async (textToSend?: string) => {
    const text = (textToSend ?? input).trim();
    if (!text || sending) return;
    setSending(true);
    setInput("");
    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, language: lang }),
      });
      const data = await res.json();
      if (!res.ok) {
        notify(data.error || t.common.error, "error");
        return;
      }
      setAiConfigured(Boolean(data.aiConfigured));
      setMessages((prev) => [...prev, data.userMessage, data.assistantMessage]);
    } catch {
      notify(t.common.error, "error");
    } finally {
      setSending(false);
    }
  };

  const handleClear = async () => {
    if (!window.confirm(t.common.confirmDelete)) return;
    const res = await fetch("/api/assistant", { method: "DELETE" });
    if (res.ok) {
      setMessages([]);
      notify(t.assistant.clear, "info");
    }
  };

  return (
    <div className="space-y-4 h-[calc(100vh-8rem)] flex flex-col">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-[#102C4C] dark:text-white flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-[#18B6A4]" />
            {t.assistant.title}
          </h1>
          <p className="text-sm text-[var(--muted)]">{t.assistant.subtitle}</p>
        </div>
        {messages.length > 0 && (
          <button
            type="button"
            onClick={handleClear}
            className="qareeb-btn-secondary px-3 py-2 text-xs inline-flex items-center gap-1.5 text-[#DC2626]"
          >
            <Trash2 className="w-3.5 h-3.5" />
            {t.assistant.clear}
          </button>
        )}
      </div>

      {/* Honest AI Configuration Banner */}
      <div
        className={`rounded-xl border p-3.5 text-xs flex items-start gap-2.5 leading-relaxed ${
          aiConfigured
            ? "border-[#16A34A]/30 bg-[#16A34A]/10 text-[#15803D] dark:text-[#4ADE80]"
            : "border-[#F59E0B]/30 bg-[#F59E0B]/10 text-[var(--foreground)]"
        }`}
      >
        <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-[#F59E0B]" />
        <span>
          {aiConfigured ? t.assistant.aiActiveBanner : t.assistant.fallbackBanner}
        </span>
      </div>

      {/* Chat Area */}
      <div className="qareeb-card flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
        {loading ? (
          <p className="text-sm text-[var(--muted)]">{t.common.loading}</p>
        ) : messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center space-y-5 py-8">
            <div className="w-12 h-12 rounded-2xl bg-[#18B6A4]/15 text-[#18B6A4] flex items-center justify-center">
              <Sparkles className="w-6 h-6" />
            </div>
            <div className="space-y-2 max-w-md">
              <p className="text-sm font-bold text-[var(--foreground)]">
                {t.assistant.suggestionsTitle}
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                {t.assistant.suggestions.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => sendMessage(s)}
                    className="text-xs px-3 py-1.5 rounded-full border border-[var(--border)] bg-[var(--surface-alt)] hover:border-[#2878C8] hover:text-[#2878C8] transition-colors"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed space-y-2 ${
                  msg.role === "user"
                    ? "bg-[#102C4C] text-white dark:bg-[#2878C8]"
                    : "bg-[var(--surface-alt)] border border-[var(--border)] text-[var(--foreground)]"
                }`}
              >
                <p className="whitespace-pre-line">{msg.content}</p>
                {msg.sources && msg.sources.length > 0 && (
                  <div className="pt-2 border-t border-[var(--border)] space-y-1.5">
                    <p className="text-[11px] font-bold text-[var(--muted)]">
                      {t.assistant.sourcesLabel}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {msg.sources.map((src, idx) => (
                        <div key={idx} className="flex items-center gap-1.5">
                          {src.slug && (
                            <Link
                              href={`/procedures/${src.slug}`}
                              className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[var(--surface)] border border-[var(--border)] text-[#2878C8] hover:underline"
                            >
                              {src.title}
                            </Link>
                          )}
                          <a
                            href={src.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[11px] inline-flex items-center gap-1 px-2 py-1 rounded-full bg-[#18B6A4]/10 text-[#0F766E] dark:text-[#2AD0BD]"
                          >
                            <ExternalLink className="w-3 h-3" />
                            {src.organization.slice(0, 26)}
                          </a>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))
        )}
        {sending && (
          <div className="flex justify-start">
            <div className="rounded-2xl px-4 py-3 bg-[var(--surface-alt)] border border-[var(--border)] text-xs text-[var(--muted)]">
              {t.common.loading}
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendMessage();
        }}
        className="flex gap-2"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={t.assistant.inputPlaceholder}
          className="qareeb-input flex-1 h-12 px-4 text-sm"
        />
        <button
          type="submit"
          disabled={sending || !input.trim()}
          className="qareeb-btn-primary h-12 px-5 text-sm inline-flex items-center gap-2 disabled:opacity-60"
        >
          <Send className="w-4 h-4" />
          <span className="hidden sm:inline">{t.assistant.send}</span>
        </button>
      </form>
    </div>
  );
}
