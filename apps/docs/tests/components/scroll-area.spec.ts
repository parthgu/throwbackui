import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "../test";
import { expectFocusRing } from "../focus-ring";

const viewport = "[data-slot=scroll-area-viewport]";

test("scrolls with the keyboard, and the thumb follows", async ({ page }) => {
  await page.goto("/preview/scroll-area/basic");
  await expectFocusRing(page.locator(viewport));
  const thumb = page.locator("[data-slot=scroll-area-thumb]");
  const before = (await thumb.boundingBox())!.y;
  await page.keyboard.press("End");
  await expect.poll(() => page.locator(viewport).evaluate((el) => el.scrollHeight - el.clientHeight - el.scrollTop)).toBeLessThan(2);
  await expect.poll(async () => (await thumb.boundingBox())!.y).toBeGreaterThan(before + 50);
  await expect(page.getByText("Version 2.1", { exact: true })).toBeInViewport();
});

test("the thumb can be dragged", async ({ page }) => {
  await page.goto("/preview/scroll-area/horizontal");
  const { x, y, width, height } = (await page.locator("[data-slot=scroll-area-thumb]").boundingBox())!;
  await page.mouse.move(x + width / 2, y + height / 2);
  await page.mouse.down();
  await page.mouse.move(x + width / 2 + 60, y + height / 2, { steps: 5 });
  await page.mouse.up();
  expect(await page.locator(viewport).evaluate((el) => el.scrollLeft)).toBeGreaterThan(50);
});

test("only shows the bars that are needed", async ({ page }) => {
  for (const [example, bars] of [["basic", ["vertical"]], ["horizontal", ["horizontal"]], ["in-window", ["horizontal", "vertical"]]] as const) {
    await page.goto(`/preview/scroll-area/${example}`);
    await expect(page.locator("[data-slot=scroll-area-scrollbar]")).toHaveCount(bars.length);
    for (const bar of bars) await expect(page.locator(`[data-slot=scroll-area-scrollbar][data-orientation=${bar}]`)).toBeVisible();
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  }
});
