"use client";

import React, { createContext, useContext, useState, useEffect, useCallback, useMemo, useRef } from "react";
import type { Lang } from "@/lib/i18n";

interface LangContextValue {
  lang: Lang;
  toggle: () => void;
  t: (obj: { vi: string; en: string }) => string;
  contentVisible: boolean;
}

const LangContext = createContext<LangContextValue>({
  lang: "en",
  toggle: () => {},
  t: (obj) => obj.en,
  contentVisible: true,
});

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");
  const [contentVisible, setContentVisible] = useState(true);
  const fadeOutTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const fadeInTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("stic_lang_v2") as Lang;
      if (saved === "vi" || saved === "en") {
        setLang(saved);
      } else {
        setLang("en");
        localStorage.setItem("stic_lang_v2", "en");
      }
    } catch {
      // Ignore localStorage errors in SSR / private mode
    }
  }, []);

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = lang;
    }
  }, [lang]);

  useEffect(() => {
    return () => {
      if (fadeOutTimerRef.current) clearTimeout(fadeOutTimerRef.current);
      if (fadeInTimerRef.current) clearTimeout(fadeInTimerRef.current);
    };
  }, []);

  const toggle = useCallback(() => {
    if (fadeOutTimerRef.current) clearTimeout(fadeOutTimerRef.current);
    if (fadeInTimerRef.current) clearTimeout(fadeInTimerRef.current);

    setContentVisible(false);

    fadeOutTimerRef.current = setTimeout(() => {
      setLang((prev) => {
        const next: Lang = prev === "vi" ? "en" : "vi";
        try {
          localStorage.setItem("stic_lang_v2", next);
        } catch {
          // Ignore
        }
        return next;
      });

      fadeInTimerRef.current = setTimeout(() => {
        setContentVisible(true);
      }, 50);
    }, 280);
  }, []);

  const t = useCallback(
    (obj: { vi: string; en: string }) => obj[lang] || obj.en,
    [lang]
  );

  const value = useMemo(
    () => ({ lang, toggle, t, contentVisible }),
    [lang, toggle, t, contentVisible]
  );

  return (
    <LangContext.Provider value={value}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}
