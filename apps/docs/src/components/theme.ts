export type Theme = "light" | "dark";

const key = "throwbackui-theme";
const system = "(prefers-color-scheme: dark)";

/**
 * Puts the theme on <html> before the page is drawn, so it never flashes. It follows the system
 * until someone picks a theme, and keeps up with changes to either in every open tab.
 */
export const themeScript = `(()=>{const dark=matchMedia("${system}");const apply=()=>{let choice;try{choice=localStorage.getItem("${key}")}catch{}document.documentElement.classList.toggle("dark",choice?choice==="dark":dark.matches);dispatchEvent(new Event("${key}"))};apply();dark.addEventListener("change",apply);addEventListener("storage",apply)})()`;

export const isDark = () => document.documentElement.classList.contains("dark");

export function onThemeChange(listener: () => void) {
  window.addEventListener(key, listener);
  return () => window.removeEventListener(key, listener);
}

export function chooseTheme(theme: Theme) {
  document.documentElement.classList.toggle("dark", theme === "dark");
  try {
    // Picking what the system already uses means following the system again.
    if ((theme === "dark") === matchMedia(system).matches) localStorage.removeItem(key);
    else localStorage.setItem(key, theme);
  } catch {
    // Private windows can refuse. The choice still holds for this page.
  }
  window.dispatchEvent(new Event(key));
}
