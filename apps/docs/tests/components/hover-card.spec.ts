import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "../test";
import { lowTextContrast } from "../contrast";

const card = (page: Page) => page.locator("[data-slot=hover-card-content]");
const tabKey = (browser: string) => (browser === "webkit" ? "Alt+Tab" : "Tab");

test("opens on hover, and stays while the pointer is on the card", async ({ page }) => {
  await page.goto("/preview/hover-card/basic");
  await page.getByRole("link").hover();
  await expect(card(page)).toHaveCSS("opacity", "1");
  const box = (await card(page).boundingBox())!;
  await page.mouse.move(box.x + box.width / 2, box.y + 20, { steps: 8 });
  await page.waitForTimeout(500);
  await expect(card(page)).toBeVisible();
  await page.mouse.move(5, 500, { steps: 5 });
  await expect(card(page)).toHaveCount(0);
});

test("opens on keyboard focus, and Escape hides it", async ({ page, browserName }) => {
  await page.goto("/preview/hover-card/basic");
  await page.keyboard.press(tabKey(browserName));
  await expect(page.getByRole("link")).toBeFocused();
  await expect(card(page)).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(card(page)).toHaveCount(0);
  await expect(page.getByRole("link")).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#ines$/);
});

for (const example of ["basic", "in-text", "sides"]) {
  test(`${example} is readable and stays on a small screen`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 568 });
    await page.goto(`/preview/hover-card/${example}`);
    for (const link of await page.getByRole("link").all()) {
      await link.hover();
      await expect(card(page)).toHaveCount(1);
      await expect(card(page)).toHaveCSS("opacity", "1");
      const box = (await card(page).boundingBox())!;
      expect(box.x).toBeGreaterThanOrEqual(7);
      expect(box.x + box.width).toBeLessThanOrEqual(313);
      expect(await lowTextContrast(page)).toEqual([]);
      expect((await new AxeBuilder({ page }).include("[data-slot=hover-card-content]").analyze()).violations).toEqual([]);
      await page.mouse.move(5, 560);
      await expect(card(page)).toHaveCount(0);
    }
  });
}
