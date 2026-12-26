import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "../test";
import { lowTextContrast } from "../contrast";
import { expectFocusRing } from "../focus-ring";

test.use({ viewport: { width: 390, height: 844 } });

// Safari only tabs to links with Option held, unless a system setting is on.
const tabKey = (browser: string) => (browser === "webkit" ? "Alt+Tab" : "Tab");
const focusIsInMenu = (page: Page) =>
  page.evaluate(() => Boolean(document.activeElement?.closest("[role=dialog]")));
const settled = (page: Page) =>
  expect(page.locator("[data-slot=mobile-menu-row]").last()).toHaveCSS("opacity", "1");

test("works by keyboard, keeps focus inside and gives it back", async ({ page, browserName }) => {
  await page.goto("/preview/mobile-menu/basic");
  const open = page.getByRole("button", { name: "Open menu" });
  const menu = page.getByRole("dialog", { name: "Juniper Bakery" });
  await open.focus();
  await page.keyboard.press("Enter");
  await expect(menu).toBeVisible();
  await expect.poll(() => focusIsInMenu(page)).toBe(true);

  // Once around, and a little further. There are nine things to reach.
  const reached = new Set<string>();
  for (let i = 0; i < 12; i++) {
    await page.keyboard.press(tabKey(browserName));
    await expect.poll(() => focusIsInMenu(page)).toBe(true);
    reached.add(
      await page.evaluate(() => {
        const el = document.activeElement!;
        return el.getAttribute("aria-label") ?? el.textContent;
      }),
    );
  }
  expect(reached.size).toBeGreaterThanOrEqual(9);

  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
  await expect(open).toBeFocused();

  await page.keyboard.press("Space");
  await expect(menu).toBeVisible();
  await menu.getByRole("button", { name: "Close menu" }).click();
  await expect(menu).toBeHidden();
  await expect(open).toBeFocused();
});

test("has no automated accessibility problems when open, and readable text", async ({ page }) => {
  await page.goto("/preview/mobile-menu/basic");
  await page.getByRole("button", { name: "Open menu" }).press("Enter");
  await settled(page);
  expect((await new AxeBuilder({ page }).include("[role=dialog]").analyze()).violations).toEqual([]);
  expect(await lowTextContrast(page)).toEqual([]);
  await expectFocusRing(page.getByRole("link", { name: "Hours" }));
  await expectFocusRing(page.getByRole("button", { name: "Close menu" }));
});

test("buttons keep their icons when the menu is written in a server component", async ({ page }) => {
  await page.goto("/preview/mobile-menu/basic");
  const open = page.getByRole("button", { name: "Open menu" });
  await expect(open.locator("svg")).toBeVisible();
  await open.click();
  await expect(page.getByRole("button", { name: "Close menu" }).locator("svg")).toBeVisible();
});

test("a tile closes the menu and goes to its page", async ({ page }) => {
  await page.goto("/preview/mobile-menu/current-page");
  // Something to go to, far down the page
  await page.evaluate(() => {
    const target = document.body.appendChild(document.createElement("section"));
    target.id = "invoices";
    target.style.cssText = "margin: 200vh 0; height: 40px";
  });
  const open = page.getByRole("button", { name: "Go to another page" });
  await open.click();
  const menu = page.getByRole("dialog", { name: "Pages" });
  await expect(menu.getByRole("link", { name: "Today" })).toHaveAttribute("aria-current", "page");
  await menu.getByRole("link", { name: "Invoices" }).click();
  await expect(menu).toBeHidden();
  await expect(page).toHaveURL(/#invoices$/);
  await expect(open).toBeFocused();
  await expect(page.locator("#invoices")).toBeInViewport();
  await expect(page.getByText("Invoices")).toBeVisible();
  await open.click();
  await expect(menu.getByRole("link", { name: "Invoices" })).toHaveAttribute("aria-current", "page");
});

test("a plain tile keeps the menu open", async ({ page }) => {
  await page.goto("/preview/mobile-menu/stay-open");
  await page.getByRole("button", { name: "Reading options" }).click();
  const menu = page.getByRole("dialog");
  const larger = menu.getByRole("button", { name: "Larger" });
  await larger.click();
  await larger.click();
  await expect(menu.getByRole("status")).toHaveText("Text is 18 pixels");
  await menu.getByRole("button", { name: "Back to the article" }).click();
  await expect(menu).toBeHidden();
});

test("the page behind it doesn't scroll sideways, and long menus scroll", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 300 });
  await page.goto("/preview/mobile-menu/basic");
  await page.getByRole("button", { name: "Open menu" }).click();
  await settled(page);
  const menu = page.getByRole("dialog");
  expect(await menu.evaluate((el) => el.scrollWidth - el.clientWidth)).toBe(0);
  const last = menu.getByRole("link", { name: "Order for pickup" });
  await last.scrollIntoViewIfNeeded();
  await expect(last).toBeInViewport({ ratio: 1 });
});

test("reduced motion turns movement off", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/preview/mobile-menu/basic");
  await page.getByRole("button", { name: "Open menu" }).click();
  const menu = page.getByRole("dialog");
  await expect(menu).toHaveCSS("transition-property", "none");
  for (const slot of ["mobile-menu-row", "tile"]) {
    await expect(menu.locator(`[data-slot=${slot}]`).first()).toHaveCSS("transition-property", "none");
  }
});
