"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { dictionaries, Dictionary, getDirection } from "@/lib/i18n";
import { Language, SafeUser, Theme } from "@/lib/types";

interface ToastMessage {
  id: string;
  text: string;
  type: "success" | "error" | "info";
}

interface AppContextValue {
  lang: Language;
  dir: "rtl" | "ltr";
  t: Dictionary;
  setLang: (lang: Language) => void;
  theme: Theme;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
  user: SafeUser | null;
  authLoading: boolean;
  aiConfigured: boolean;
  authMode: string;
  refreshUser: () => Promise<void>;
  setUser: (user: SafeUser | null) => void;
  logout: () => Promise<void>;
  notify: (text: string, type?: "success" | "error" | "info") => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>("ar");
  const [theme, setThemeState] = useState<Theme>("light");
  const [user, setUser] = useState<SafeUser | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [aiConfigured, setAiConfigured] = useState(false);
  const [authMode, setAuthMode] = useState("demo-local");
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const applyDocumentSettings = useCallback((l: Language, th: Theme) => {
    if (typeof document === "undefined") return;
    document.documentElement.lang = l;
    document.documentElement.dir = getDirection(l);
    document.title = `QAREEB | ${dictionaries[l].tagline}`;
    if (th === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, []);

  const notify = useCallback(
    (text: string, type: "success" | "error" | "info" = "info") => {
      const id = `${Date.now()}-${Math.random()}`;
      setToasts((prev) => [...prev, { id, text, type }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((item) => item.id !== id));
      }, 3600);
    },
    []
  );

  const refreshUser = useCallback(async () => {
    try {
      const res = await fetch("/api/auth/me", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        setUser(data.user || null);
        if (data.config) {
          setAiConfigured(Boolean(data.config.aiConfigured));
          setAuthMode(data.config.authMode || "demo-local");
        }
      }
    } catch {
      // Keep current state safely
    } finally {
      setAuthLoading(false);
    }
  }, []);

  useEffect(() => {
    const savedLang = (localStorage.getItem("qareeb_lang") as Language) || "ar";
    const validLang: Language = ["ar", "fr", "en"].includes(savedLang)
      ? savedLang
      : "ar";
    const savedTheme = (localStorage.getItem("qareeb_theme") as Theme) || "light";
    const validTheme: Theme = savedTheme === "dark" ? "dark" : "light";

    setLangState(validLang);
    setThemeState(validTheme);
    applyDocumentSettings(validLang, validTheme);
    refreshUser();
  }, [applyDocumentSettings, refreshUser]);

  const setLang = useCallback(
    (next: Language) => {
      setLangState(next);
      localStorage.setItem("qareeb_lang", next);
      applyDocumentSettings(next, theme);
      if (user) {
        fetch("/api/auth/me", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ preferredLanguage: next }),
        }).catch(() => {});
      }
    },
    [applyDocumentSettings, theme, user]
  );

  const setTheme = useCallback(
    (next: Theme) => {
      setThemeState(next);
      localStorage.setItem("qareeb_theme", next);
      applyDocumentSettings(lang, next);
      if (user) {
        fetch("/api/auth/me", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ theme: next }),
        }).catch(() => {});
      }
    },
    [applyDocumentSettings, lang, user]
  );

  const toggleTheme = useCallback(() => {
    setTheme(theme === "dark" ? "light" : "dark");
  }, [setTheme, theme]);

  const logout = useCallback(async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      setUser(null);
      notify(
        lang === "ar"
          ? "تم تسجيل الخروج بنجاح"
          : lang === "fr"
          ? "Déconnexion réussie"
          : "Signed out successfully",
        "success"
      );
    } catch {
      notify(dictionaries[lang].common.error, "error");
    }
  }, [lang, notify]);

  const value: AppContextValue = {
    lang,
    dir: getDirection(lang),
    t: dictionaries[lang],
    setLang,
    theme,
    toggleTheme,
    setTheme,
    user,
    authLoading,
    aiConfigured,
    authMode,
    refreshUser,
    setUser,
    logout,
    notify,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
      {toasts.length > 0 && (
        <div
          aria-live="polite"
          className="fixed bottom-4 end-4 z-[100] flex flex-col gap-2 max-w-sm w-full pointer-events-none px-4 sm:px-0"
        >
          {toasts.map((toast) => (
            <div
              key={toast.id}
              className={`pointer-events-auto rounded-xl px-4 py-3 text-sm font-medium shadow-lg border transition-all ${
                toast.type === "success"
                  ? "bg-[#16A34A] text-white border-[#15803D]"
                  : toast.type === "error"
                  ? "bg-[#DC2626] text-white border-[#B91C1C]"
                  : "bg-[#102C4C] text-white border-[#193f6b]"
              }`}
            >
              {toast.text}
            </div>
          ))}
        </div>
      )}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
