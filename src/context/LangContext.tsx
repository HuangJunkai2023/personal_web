"use client";

import { createContext, useContext, useEffect, useSyncExternalStore } from "react";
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
  const url = new URL(window.location.href);
  if (url.searchParams.has("lang")) {
    url.searchParams.set("lang", language);
    window.history.replaceState(null, "", url);
  }
  listeners.forEach(listener => listener());
}

if (typeof window !== "undefined") {
  const requested = new URLSearchParams(window.location.search).get("lang");
  let saved = null;
  try {
    saved = localStorage.getItem("language");
  } catch { /* Storage is optional. */ }
  if (requested === "zh" || requested === "en") language = requested;
  else if (saved === "zh" || saved === "en") language = saved;
  else if (navigator.language.toLowerCase().startsWith("zh")) language = "zh";
}

export function LangProvider({ children }: { children: React.ReactNode }) {
  const lang = useSyncExternalStore(subscribe, () => language, (): Lang => "en");
  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  }, [lang]);

  return (
    <LangContext.Provider value={{ lang, toggle }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}
