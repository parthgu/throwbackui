import { expect, test } from "../test";

test("is flat in every variant, and none of them reacts to the pointer", async ({ page }) => {
  await page.goto("/preview/badge/variants");
  const badges = page.locator("[data-slot=badge]");
  await expect(badges).toHaveCount(6);
  for (const badge of await badges.all()) {
    await expect(badge).toHaveCSS("background-image", "none");
    await expect(badge).toHaveCSS("box-shadow", "none");
    const color = () => badge.evaluate((el) => getComputedStyle(el).backgroundColor);
    const before = await color();
    await badge.hover();
    await page.waitForTimeout(150);
    expect(await color()).toBe(before);
  }
});

test("a single digit is as wide as it is high", async ({ page }) => {
  await page.goto("/preview/badge/counts");
  const { width, height } = (await page.locator("[data-slot=badge]").nth(1).boundingBox())!;
  expect(width).toBeCloseTo(height, 0);
});

test("a link is large enough to tap and changes on hover", async ({ page }) => {
  await page.goto("/preview/badge/as-link");
  const link = page.getByRole("link", { name: "Version 2.4" });
  expect((await link.boundingBox())!.height).toBeGreaterThanOrEqual(24);
  const color = () => link.evaluate((el) => getComputedStyle(el).backgroundColor);
  const before = await color();
  await link.hover();
  await expect.poll(color).not.toBe(before);
});

test("has an edge in high contrast mode", async ({ page }) => {
  await page.emulateMedia({ forcedColors: "active" });
  await page.goto("/preview/badge/basic");
  const badge = page.locator("[data-slot=badge]");
  await expect(badge).toHaveCSS("border-top-width", "1px");
  expect(await badge.evaluate((el) => getComputedStyle(el).borderTopStyle)).toBe("solid");
});
