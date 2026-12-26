import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "../test";
import { textContrast } from "../contrast";

const tabKey = (browser: string) => (browser === "webkit" ? "Alt+Tab" : "Tab");
const tooltip = (page: Page) => page.locator("[data-slot=tooltip-content]");

test("waits a moment, and the pointer can move onto it", async ({ page }) => {
  await page.goto("/preview/tooltip/basic");
  await page.getByRole("button", { name: "Archive" }).hover();
  await page.waitForTimeout(150);
  await expect(tooltip(page)).toHaveCount(0);
  await expect(tooltip(page)).toHaveText("Archive");
  await expect(tooltip(page)).toHaveCSS("opacity", "1");
  expect((await new AxeBuilder({ page }).include("[data-slot=tooltip-content]").analyze()).violations).toEqual([]);
  expect(await textContrast(tooltip(page))).toBeGreaterThanOrEqual(4.5);

  const [from, to] = [await page.getByRole("button").boundingBox(), await tooltip(page).boundingBox()];
  await page.mouse.move(from!.x + 20, from!.y + 4);
  await page.mouse.move(to!.x + to!.width / 2, to!.y + to!.height / 2, { steps: 8 });
  await page.waitForTimeout(400);
  await expect(tooltip(page)).toBeVisible();
  await page.mouse.move(5, 5, { steps: 4 });
  await expect(tooltip(page)).toHaveCount(0);
});

test("shows on keyboard focus, and Escape hides it", async ({ page, browserName }) => {
  await page.goto("/preview/tooltip/basic");
  await page.keyboard.press(tabKey(browserName));
  await expect(page.getByRole("button", { name: "Archive" })).toBeFocused();
  await expect(tooltip(page)).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(tooltip(page)).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Archive" })).toBeFocused();
});

test("neighbors in a toolbar follow right away", async ({ page }) => {
  await page.goto("/preview/tooltip/toolbar");
  await page.getByRole("button", { name: "Bold" }).hover();
  await expect(tooltip(page)).toHaveText("BoldCtrl B");
  await page.getByRole("button", { name: "Italic" }).hover();
  // Well under the first delay of 400 ms
  await expect(tooltip(page).filter({ hasText: "Italic" })).toBeVisible({ timeout: 250 });
  await expect(tooltip(page)).toHaveCount(1);
});

test("stays closed on a touch screen, where the button still works", async ({ browser }) => {
  const page = await browser.newPage({ hasTouch: true });
  await page.goto("/preview/tooltip/with-menu", { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "Add something" }).tap();
  await expect(page.getByRole("menu")).toBeVisible();
  await page.waitForTimeout(500);
  await expect(tooltip(page)).toHaveCount(0);
  await page.close();
});

test("works on a button that opens a menu", async ({ page }) => {
  await page.goto("/preview/tooltip/with-menu");
  const add = page.getByRole("button", { name: "Add something" });
  await add.hover();
  await expect(tooltip(page)).toBeVisible();
  await add.click();
  await expect(page.getByRole("menu")).toBeVisible();
  await expect(tooltip(page)).toHaveCount(0);
  await page.getByRole("menuitem", { name: "New folder" }).click();
  await expect(page.getByRole("menu")).toHaveCount(0);
  await expect(add).toBeFocused();
  await expect(add).toHaveAttribute("aria-expanded", "false");
});
