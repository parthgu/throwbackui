export type Install = "shadcn" | "npm";

const key = "throwbackui-install";

/**
 * The choice lives on <html>, so CSS can show the right import path without a flash. This runs
 * before the page is drawn.
 */
export const installScript = `try{document.documentElement.dataset.install=localStorage.getItem("${key}")==="npm"?"npm":"shadcn"}catch{}`;

export const currentInstall = (): Install =>
  document.documentElement.dataset.install === "npm" ? "npm" : "shadcn";

export function chooseInstall(choice: Install) {
  document.documentElement.dataset.install = choice;
  try {
    localStorage.setItem(key, choice);
  } catch {
    // Private windows can refuse. The choice still holds for this page.
  }
  window.dispatchEvent(new Event(key));
}

export function onInstallChange(listener: () => void) {
  window.addEventListener(key, listener);
  return () => window.removeEventListener(key, listener);
}
