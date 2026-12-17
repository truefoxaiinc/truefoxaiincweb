export type PublicTheme = "light" | "dark";
export const THEME_KEY = "truefox-public-theme";
export const THEME_EVENT = "truefox:public-theme";

export function normalizeTheme(value: unknown): PublicTheme {
  return value === "light" ? "light" : "dark";
}

// Constant, local-only script executed before public page paint. No user data is interpolated.
export const themeBootScript = "(function(){var t='dark';try{t=localStorage.getItem(" + JSON.stringify(THEME_KEY) + ")==='light'?'light':'dark'}catch(e){}document.documentElement.dataset.publicTheme=t})()";
