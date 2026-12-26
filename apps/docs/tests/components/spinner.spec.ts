import { expect, test, type Locator } from "../test";

const width = async (target: Locator) =>
  target.evaluate((el) => parseFloat(getComputedStyle(el).width));
const animation = (target: Locator) => target.evaluate((el) => getComputedStyle(el).animationName);

test("takes the icon size of the button or badge around it", async ({ page }) => {
  await page.goto("/preview/spinner/in-components");
  expect(await width(page.getByRole("button", { name: "Saving" }).locator("svg"))).toBe(16);
  expect(await width(page.getByRole("button", { name: "Uploading" }).locator("svg"))).toBe(14);
  expect(await width(page.locator("[data-slot=badge] svg"))).toBe(14);
});

test("is 16 px, and a class changes that", async ({ page }) => {
  await page.goto("/preview/spinner/sizes");
  const spinners = page.getByRole("status");
  const sizes = await Promise.all((await spinners.all()).map(width));
  expect(sizes).toEqual([12, 16, 24, 40]);
});

test("spins, or fades in place with reduced motion, alone and in a button", async ({ page }) => {
  await page.goto("/preview/spinner/in-components");
  const alone = page.locator("[data-slot=badge] svg");
  const inButton = page.getByRole("button", { name: "Saving" }).locator("svg");
  for (const spinner of [alone, inButton]) expect(await animation(spinner)).toBe("spin");
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const spinner of [alone, inButton]) expect(await animation(spinner)).toBe("pulse");
});

test("only the words are read when there are words", async ({ page }) => {
  await page.goto("/preview/spinner/announced");
  await page.getByRole("button", { name: "Load invoices" }).click();
  await expect(page.getByRole("status")).toHaveCount(1);
  await expect(page.getByRole("status")).toHaveText("Loading your invoices");
  await expect(page.getByRole("status")).toHaveText("24 invoices loaded.");
});
