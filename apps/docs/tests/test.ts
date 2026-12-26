import { test as base } from "@playwright/test";

export * from "@playwright/test";

/**
 * Playwright's own, except that opening a page also waits until it has settled. A press before
 * React has taken the page over does nothing, and on a slow computer that takes a moment.
 */
export const test = base.extend({
  page: async ({ page }, use) => {
    const { goto, reload } = page;
    page.goto = (url, options) => goto.call(page, url, { waitUntil: "networkidle", ...options });
    page.reload = (options) => reload.call(page, { waitUntil: "networkidle", ...options });
    await use(page);
  },
});
