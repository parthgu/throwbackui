import { expect, test } from "../test";
import { edgeContrast } from "../contrast";

test("Enter and Space press it and release it", async ({ page }) => {
  await page.goto("/preview/toggle/controlled");
  const toggle = page.getByRole("button", { name: "Mute" });
  await toggle.focus();
  await page.keyboard.press("Enter");
  await expect(toggle).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("status")).toHaveText("Sound is off");
  await page.keyboard.press("Space");
  await expect(toggle).toHaveAttribute("aria-pressed", "false");
  await expect(page.getByRole("status")).toHaveText("Sound is on");
});

test("a pressed one has an edge of 3:1, and is filled in high contrast mode", async ({ page, browserName }) => {
  await page.goto("/preview/toggle/outline");
  const [off, on] = [page.getByRole("button", { name: "Favorite" }), page.getByRole("button", { name: "Notify me" })];
  expect(await edgeContrast(on)).toBeGreaterThanOrEqual(3);
  if (browserName !== "chromium") return;
  await page.emulateMedia({ forcedColors: "active" });
  const fill = await on.evaluate((el) => getComputedStyle(el).backgroundColor);
  await expect(off).not.toHaveCSS("background-color", fill);
});

test("one with only an icon is square in every size", async ({ page }) => {
  await page.goto("/preview/toggle/sizes");
  const sizes = await page
    .locator("[aria-label^=Pin]")
    .evaluateAll((items) => items.map((item) => [item.clientWidth + 2, item.clientHeight + 2]));
  expect(sizes).toEqual([32, 40, 48].map((size) => [size, size]));
});
