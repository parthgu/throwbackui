import { expect, test } from "../test";

test("a vertical one is as tall as its row, and says that it is vertical", async ({ page }) => {
  await page.goto("/preview/separator/vertical");
  const line = page.getByRole("separator").first();
  await expect(line).toHaveAttribute("aria-orientation", "vertical");
  const { width, height } = (await line.boundingBox())!;
  expect(width).toBe(1);
  expect(height).toBeGreaterThan(30);
});

test("stays visible in high contrast mode", async ({ page, browserName }) => {
  test.skip(browserName !== "chromium", "Only Chromium can turn it on in a test.");
  await page.emulateMedia({ forcedColors: "active" });
  await page.goto("/preview/separator/basic");
  const line = page.getByRole("separator").first();
  await expect(line).toHaveCSS("border-top-width", "1px");
  await expect(line).toHaveCSS("border-top-style", "solid");
});
