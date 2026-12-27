"use client";

import { useSyncExternalStore } from "react";
import { useLang } from "@/context/LangContext";
import { themeKey } from "@/lib/theme";
import Icon from "./Icon";

function isDark() {
  return document.documentElement.classList.contains("dark");
}

function subscribe(onChange: () => void) {
  const root = document.documentElement;
  const observer = new MutationObserver(onChange);
  observer.observe(root, { attributes: true, attributeFilter: ["class"] });

  function syncTabs(event: StorageEvent) {
    if (event.key === themeKey || event.key === null) {
      root.classList.toggle("dark", event.newValue !== "light");
    }
  }
  window.addEventListener("storage", syncTabs);
  return () => {
    observer.disconnect();
    window.removeEventListener("storage", syncTabs);
  };
}

export default function ThemeToggle({ onToggle }: { onToggle: () => void }) {
  const dark = useSyncExternalStore(subscribe, isDark, () => true);
  const zh = useLang().lang === "zh";
  const title = dark
    ? (zh ? "切换到浅色主题" : "Switch to light theme")
    : (zh ? "切换到深色主题" : "Switch to dark theme");

  function toggle() {
    onToggle();
    const enabled = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem(themeKey, enabled ? "dark" : "light");
    } catch { /* Stay usable when browser storage is disabled. */ }
  }

  return (
    <button type="button" className="theme-toggle" role="switch"
      aria-label={zh ? "深色模式" : "Dark mode"} aria-checked={dark} title={title} onClick={toggle}>
      <span aria-hidden="true">
        <Icon name="sun" size={16} />
        <Icon name="moon" size={16} />
      </span>
    </button>
  );
}
