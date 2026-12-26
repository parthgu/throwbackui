import type { Page } from "@playwright/test";

/** Opens a page whose scripts are held back, as on a slow phone. Call the result to let them through. */
export async function openEarly(page: Page, url: string) {
  let release = () => {};
  const held = new Promise<void>((resolve) => (release = resolve));
  await page.route(/\.js(\?|$)/, async (route) => {
    await held;
    await route.continue();
  });
  await page.goto(url, { waitUntil: "commit" });
  return async () => {
    release();
    await page.waitForLoadState("networkidle");
  };
}
