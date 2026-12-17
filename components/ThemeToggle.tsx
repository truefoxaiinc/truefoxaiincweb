"use client";

import { useSyncExternalStore } from "react";
import { normalizeTheme, THEME_EVENT, THEME_KEY, type PublicTheme } from "@/lib/public-theme";

function snapshot(): PublicTheme {
  return normalizeTheme(document.documentElement.dataset.publicTheme);
}
function serverSnapshot(): PublicTheme { return "dark"; }

function applyTheme(theme: PublicTheme, persist: boolean) {
  document.documentElement.dataset.publicTheme = theme;
  if (persist) {
    try { localStorage.setItem(THEME_KEY, theme); } catch { /* session-only when storage is unavailable */ }
  }
  window.dispatchEvent(new Event(THEME_EVENT));
}
function subscribe(notify: () => void) {
  const storage = (event: StorageEvent) => {
    if (event.key === THEME_KEY || event.key === null) applyTheme(normalizeTheme(event.newValue), false);
  };
  window.addEventListener(THEME_EVENT, notify);
  window.addEventListener("storage", storage);
  return () => {
    window.removeEventListener(THEME_EVENT, notify);
    window.removeEventListener("storage", storage);
  };
}
export default function ThemeToggle({ mobile = false }: { mobile?: boolean }) {
  const theme = useSyncExternalStore(subscribe, snapshot, serverSnapshot);
  const next = theme === "dark" ? "light" : "dark";
  return <button type="button" className={"theme-toggle" + (mobile ? " theme-toggle-mobile" : "")}
    aria-label={"Switch to " + next + " theme"} title={"Switch to " + next + " theme"}
    onClick={() => applyTheme(snapshot() === "dark" ? "light" : "dark", true)}>
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {next === "light" ? <><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4m0-14.2-1.4 1.4M6.3 17.7l-1.4 1.4"/></> : <path d="M20.8 14.4A9 9 0 0 1 9.6 3.2 9 9 0 1 0 20.8 14.4Z"/>}
    </svg>
    <span>{next === "light" ? "Light" : "Dark"}</span>
  </button>;
}
