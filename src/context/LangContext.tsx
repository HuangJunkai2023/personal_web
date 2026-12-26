"use client";

import { createContext, useContext, useEffect, useSyncExternalStore } from "react";
import { MotionConfig } from "framer-motion";
import type { Lang } from "@/data/translations";

const LangContext = createContext<{ lang: Lang; toggle: () => void }>({
  lang: "en",
  toggle: () => {},
});

let language: Lang = "en";
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function toggle() {
  language = language === "en" ? "zh" : "en";
  try {
    localStorage.setItem("language", language);
  } catch { /* Private browsing may disable storage. */ }
  listeners.forEach(listener => listener());
}

if (typeof window !== "undefined") {
  try {
    if (localStorage.getItem("language") === "zh") language = "zh";
  } catch { /* The in-memory toggle still works. */ }
}

export function LangProvider({ children }: { children: React.ReactNode }) {
  const lang = useSyncExternalStore(subscribe, () => language, (): Lang => "en");
  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  }, [lang]);

  return (
    <LangContext.Provider value={{ lang, toggle }}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}
