// Builds the result, opens it in a browser and takes screenshots.
import { createRequire } from "node:module";
import { join } from "node:path";
import { run, serve } from "../../scripts/lib/apps.mjs";
import { root } from "../../scripts/lib/components.mjs";

const { chromium } = createRequire(join(root, "apps/docs/package.json"))("@playwright/test");

export const openBrowser = () => chromium.launch();

/** Never throws: a page that doesn't build or crashes is a result too. */
export async function look({ app, browser, out }) {
  try {
    await run("npx", ["vite", "build"], app);
  } catch (error) {
    return { builds: false, buildError: error.message.slice(0, 2000) };
  }
  const { address, close } = await serve(join(app, "dist"));
  const seen = { builds: true, renders: false, consoleErrors: [], mainButtons: [] };
  try {
    for (const [name, width, height] of [["desktop", 1280, 900], ["phone", 390, 844]]) {
      const page = await browser.newPage({ viewport: { width, height }, reducedMotion: "reduce" });
      const note = (text) => seen.consoleErrors.includes(text) || seen.consoleErrors.push(text);
      page.on("pageerror", (error) => note(String(error)));
      page.on("console", (message) => message.type() === "error" && note(message.text()));
      await page.goto(address);
      await page.waitForLoadState("networkidle");
      await page.waitForTimeout(300);
      await page.screenshot({ path: join(out, `${name}.png`), fullPage: true, animations: "disabled" });
      const facts = await page.evaluate(() => {
        const main = [...document.querySelectorAll("button, a")].filter(
          ({ classList, role, offsetParent }) =>
            offsetParent && !role && classList.contains("tb-gel") && !classList.contains("tb-gel-silver") && !classList.contains("tb-gel-red"),
        );
        return {
          renders: Boolean(document.querySelector("#root")?.childElementCount),
          mainButtons: main.map((one) => one.innerText.trim() || one.getAttribute("aria-label") || "no name"),
          dark: document.documentElement.classList.contains("dark"),
          tooWide: document.documentElement.scrollWidth > innerWidth,
        };
      });
      seen.renders = facts.renders;
      seen.dark = facts.dark;
      if (name === "desktop") seen.mainButtons = facts.mainButtons;
      else seen.scrollsSidewaysOnPhone = facts.tooWide;
      await page.close();
    }
  } catch (error) {
    seen.consoleErrors.push(String(error));
  } finally {
    close();
  }
  return seen;
}
